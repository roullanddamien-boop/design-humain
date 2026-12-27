// API Design Humain â Cloudflare Pages Functions + D1
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};
const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...CORS, ...extra } });

const hex = (buf) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => new Uint8Array(s.match(/.{2}/g).map(h => parseInt(h, 16)));

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unhex(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}
const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
const newToken = () => hex(crypto.getRandomValues(new Uint8Array(24)));

function cookie(token, maxAge = 60 * 60 * 24 * 30) {
  return `dh_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}
function readCookie(req, name) {
  const c = req.headers.get('Cookie') || '';
  const m = c.match(new RegExp('(?:^|; )' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
async function currentUser(req, env) {
  const token = readCookie(req, 'dh_session');
  if (!token) return null;
  const row = await env.DB.prepare(
    'SELECT u.id, u.email, u.plan, u.trial_ends, u.widget_key FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?'
  ).bind(token, Date.now()).first();
  return row || null;
}
const publicUser = (u) => ({ id: u.id, email: u.email, plan: u.plan, trial_ends: u.trial_ends, widget_key: u.widget_key });

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/, '');
  const method = request.method.toUpperCase();
  if (method === 'OPTIONS') return new Response(null, { headers: CORS });

  try {
    if (path === 'init' && method === 'POST') {
      const stmts = [
        'CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, salt TEXT NOT NULL, pass_hash TEXT NOT NULL, plan TEXT NOT NULL DEFAULT \'trial\', trial_ends INTEGER, widget_key TEXT UNIQUE, created_at INTEGER NOT NULL)',
        'CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)',
        'CREATE TABLE IF NOT EXISTS cards (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT NOT NULL, birth_date TEXT, birth_time TEXT, tz TEXT, place TEXT, data_json TEXT NOT NULL, created_at INTEGER NOT NULL)',
        'CREATE INDEX IF NOT EXISTS idx_cards_user ON cards(user_id)',
        'CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, email TEXT NOT NULL, name TEXT, birth_date TEXT, birth_time TEXT, tz TEXT, place TEXT, card_json TEXT, consent_at INTEGER, created_at INTEGER NOT NULL)',
        'CREATE INDEX IF NOT EXISTS idx_leads_user ON leads(user_id)'
      ];
      for (const s of stmts) await env.DB.prepare(s).run();
      return json({ ok: true, tables: stmts.length });
    }

    // ---- public: capture d'un lead depuis le widget
    if (path === 'lead' && method === 'POST') {
      const body = await request.json();
      if (!body || !body.key || !body.email) return json({ error: 'Champs manquants' }, 400);
      if (!body.consent) return json({ error: 'Consentement requis' }, 400);
      const owner = await env.DB.prepare('SELECT id FROM users WHERE widget_key = ?').bind(body.key).first();
      if (!owner) return json({ error: 'Widget inconnu' }, 404);
      const email = String(body.email).trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'E-mail invalide' }, 400);
      await env.DB.prepare(
        'INSERT INTO leads (user_id, email, name, birth_date, birth_time, tz, place, card_json, consent_at, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)'
      ).bind(owner.id, email, body.name || null, body.birth_date || null, body.birth_time || null, body.tz || null, body.place || null,
        JSON.stringify(body.card || null), Date.now(), Date.now()).run();
      return json({ ok: true });
    }

    // ---- public: capture d'un e-mail depuis le site
    if (path === 'capture' && method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body) return json({ error: 'Corps invalide' }, 400);
      const email = String(body.email || '').trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'E-mail invalide' }, 400);
      if (!body.consent) return json({ error: 'Consentement requis' }, 400);
      try {
        await env.DB.prepare('CREATE TABLE IF NOT EXISTS captures (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, name TEXT, birth_date TEXT, birth_time TEXT, tz TEXT, place TEXT, card_json TEXT, source TEXT, consent_at INTEGER, created_at INTEGER NOT NULL)').run();
      } catch (e) { /* table deja presente */ }
      await env.DB.prepare(
        'INSERT INTO captures (email, name, birth_date, birth_time, tz, place, card_json, source, consent_at, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)'
      ).bind(email, body.name || null, body.birth_date || null, body.birth_time || null, body.tz || null, body.place || null,
        JSON.stringify(body.card || null), String(body.source || 'site').slice(0, 40), Date.now(), Date.now()).run();
      return json({ ok: true });
    }

    // ---- public: commande d'un guide, donnÃ©es de naissance avant paiement
    if (path === 'commande' && method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body) return json({ error: 'Corps invalide' }, 400);
      const email = String(body.email || '').trim().toLowerCase();
      const nom = String(body.nom || '').trim().slice(0, 80);
      const date = String(body.date || '').trim();
      const heure = String(body.heure || '').trim();
      const lieu = String(body.lieu || '').trim().slice(0, 120);
      const tz = String(body.tz || 'Europe/Paris').trim();
      if (body.produit === 'manuel') return json({ error: 'Le manuel business est retiré de la vente pour le moment.' }, 410);
      const produit = 'guide';
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: 'E-mail invalide' }, 400);
      if (!nom || !date || !heure || !lieu) return json({ error: 'Nom, date, heure et lieu de naissance requis' }, 400);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ error: 'Date attendue au format AAAA-MM-JJ' }, 400);
      if (!/^\d{1,2}:\d{2}$/.test(heure)) return json({ error: 'Heure attendue au format HH:MM' }, 400);
      if (!body.consent) return json({ error: 'Consentement requis' }, 400);
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS commandes (id INTEGER PRIMARY KEY AUTOINCREMENT, produit TEXT NOT NULL, email TEXT NOT NULL, nom TEXT, birth_date TEXT, birth_time TEXT, tz TEXT, place TEXT, paid INTEGER NOT NULL DEFAULT 0, delivered INTEGER NOT NULL DEFAULT 0, note TEXT, created_at INTEGER NOT NULL)').run();
      await env.DB.prepare('INSERT INTO commandes (produit, email, nom, birth_date, birth_time, tz, place, created_at) VALUES (?,?,?,?,?,?,?,?)')
        .bind(produit, email, nom, date, heure, tz, lieu, Date.now()).run();
      return json({ ok: true });
    }

    // ---- public: etat d'une commande, e-mail et date de naissance
    if (path === 'commande-etat' && method === 'GET') {
      const mail = String(url.searchParams.get('email') || '').trim().toLowerCase();
      const jour = String(url.searchParams.get('date') || '').trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return json({ error: 'E-mail invalide' }, 400);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(jour)) return json({ error: 'Date attendue au format AAAA-MM-JJ' }, 400);
      try {
        const rows = await env.DB.prepare('SELECT produit, paid, delivered, created_at FROM commandes WHERE email = ? AND birth_date = ? ORDER BY created_at DESC LIMIT 5').bind(mail, jour).all();
        const liste = (rows.results || []).map(function (r) {
          return {
            produit: r.produit,
            etat: r.delivered ? 'envoyee' : (r.paid ? 'en-preparation' : 'attente-paiement'),
            jour: new Date(r.created_at).toISOString().slice(0, 10)
          };
        });
        return json({ commandes: liste });
      } catch (e) { return json({ commandes: [] }); }
    }

    // ---- webhook Stripe : la commande passe en payée toute seule
    if (path === 'stripe' && method === 'POST') {
      const secret = env.STRIPE_WEBHOOK_SECRET;
      if (!secret) return json({ error: 'Webhook non configuré' }, 503);
      const brut = await request.text();
      const sig = request.headers.get('stripe-signature') || '';
      const parts = {};
      const v1s = [];
      for (const morceau of sig.split(',')) {
        const i = morceau.indexOf('=');
        if (i <= 0) continue;
        const cle = morceau.slice(0, i).trim();
        const val = morceau.slice(i + 1).trim();
        if (cle === 'v1') v1s.push(val); else if (!(cle in parts)) parts[cle] = val;
      }
      const t = Number(parts.t || 0);
      if (!t || Math.abs(Date.now() / 1000 - t) > 300) return json({ error: 'Horodatage invalide' }, 400);
      const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const mac = hex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(t + '.' + brut)));
      if (!v1s.includes(mac)) return json({ error: 'Signature invalide' }, 400);
      let ev = {};
      try { ev = JSON.parse(brut || '{}'); } catch (e) { return json({ error: 'Corps illisible' }, 400); }
      if (ev.type === 'v2.core.event_destination.ping') return json({ received: true, ping: true });
      let session = null;
      if (ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') {
        session = (ev.data && ev.data.object) || null;
      } else if (ev.type === 'v1.checkout.session.completed' || ev.type === 'v1.checkout.session.async_payment_succeeded') {
        const idSession = ev.related_object && ev.related_object.id;
        if (!idSession || !env.STRIPE_SECRET_KEY) return json({ received: true, ignore: ev.type || null });
        try {
          const rep = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(idSession), { headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY } });
          if (!rep.ok) return json({ received: true, erreur: 'session Stripe illisible (' + rep.status + ')' });
          session = await rep.json();
        } catch (e) { return json({ received: true, erreur: String(e && e.message || e) }); }
      } else {
        return json({ received: true, ignore: ev.type || null });
      }
      const det = (session && session.customer_details) || {};
      const mail = String(det.email || (session && session.customer_email) || '').trim().toLowerCase();
      const montant = Number((session && session.amount_total) || 0);
      if (montant >= 7700) return json({ received: true, commande: null, suspendu: 'manuel' });
      const produit = 'guide';
      if (!session || !mail) return json({ received: true, commande: null });
      try {
        const ligne = await env.DB.prepare('SELECT id FROM commandes WHERE email = ? AND paid = 0 ORDER BY created_at DESC LIMIT 1').bind(mail).first();
        if (!ligne) return json({ received: true, commande: null });
        await env.DB.prepare('UPDATE commandes SET paid = 1, produit = ?, note = ? WHERE id = ?')
          .bind(produit, 'payée par Stripe (' + (montant / 100) + ' €)', ligne.id).run();
        return json({ received: true, commande: ligne.id });
      } catch (e) { return json({ received: true, erreur: String(e && e.message || e) }); }
    }

    // ---- auth
    if (path === 'signup' && method === 'POST') {
      const { email, password } = await request.json();
      const mail = String(email || '').trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return json({ error: 'E-mail invalide' }, 400);
      if (!password || String(password).length < 8) return json({ error: 'Mot de passe : 8 caractÃ¨res minimum' }, 400);
      const exists = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(mail).first();
      if (exists) return json({ error: 'Ce compte existe dÃ©jÃ ' }, 409);
      const salt = newSalt();
      const pass = await hashPassword(String(password), salt);
      const widgetKey = newToken().slice(0, 20);
      const now = Date.now();
      const trialEnds = now + 3 * 24 * 3600 * 1000;
      const res = await env.DB.prepare(
        'INSERT INTO users (email, salt, pass_hash, plan, trial_ends, widget_key, created_at) VALUES (?,?,?,?,?,?,?)'
      ).bind(mail, salt, pass, 'trial', trialEnds, widgetKey, now).run();
      const userId = res.meta.last_row_id;
      const token = newToken();
      await env.DB.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?,?,?)').bind(token, userId, now + 30 * 24 * 3600 * 1000).run();
      return json({ ok: true, user: { id: userId, email: mail, plan: 'trial', trial_ends: trialEnds, widget_key: widgetKey } }, 200, { 'Set-Cookie': cookie(token) });
    }

    if (path === 'login' && method === 'POST') {
      const { email, password } = await request.json();
      const mail = String(email || '').trim().toLowerCase();
      const u = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(mail).first();
      if (!u) return json({ error: 'Identifiants invalides' }, 401);
      const pass = await hashPassword(String(password || ''), u.salt);
      if (pass !== u.pass_hash) return json({ error: 'Identifiants invalides' }, 401);
      const token = newToken();
      const now = Date.now();
      await env.DB.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?,?,?)').bind(token, u.id, now + 30 * 24 * 3600 * 1000).run();
      return json({ ok: true, user: publicUser(u) }, 200, { 'Set-Cookie': cookie(token) });
    }

    if (path === 'logout' && method === 'POST') {
      const token = readCookie(request, 'dh_session');
      if (token) await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(token).run();
      return json({ ok: true }, 200, { 'Set-Cookie': 'dh_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0' });
    }

    if (path === 'me' && method === 'GET') {
      const u = await currentUser(request, env);
      return u ? json({ user: publicUser(u) }) : json({ user: null }, 401);
    }


    // ---- administration : suivi des commandes, jeton secret
    if (path === 'captures' && method === 'GET') {
      const secret = env.ADMIN_TOKEN;
      if (!secret) return json({ error: 'Administration non configuree' }, 503);
      const given = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
      let diff = given.length ^ secret.length;
      const n = Math.max(given.length, secret.length);
      for (let i = 0; i < n; i++) diff |= (given.charCodeAt(i) || 0) ^ (secret.charCodeAt(i) || 0);
      if (diff !== 0) return json({ error: 'Jeton invalide' }, 401);
      try {
        const rows = await env.DB.prepare('SELECT id, email, name, birth_date, place, source, created_at FROM captures ORDER BY created_at DESC LIMIT 500').all();
        return json({ captures: rows.results || [] });
      } catch (e) { return json({ captures: [], detail: String(e && e.message || e) }); }
    }

    if (path === 'commandes' || path === 'commande-maj') {
      const secret = env.ADMIN_TOKEN;
      if (!secret) return json({ error: 'Administration non configurée' }, 503);
      const given = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
      let diff = given.length ^ secret.length;
      const n = Math.max(given.length, secret.length);
      for (let i = 0; i < n; i++) diff |= (given.charCodeAt(i) || 0) ^ (secret.charCodeAt(i) || 0);
      if (diff !== 0) return json({ error: 'Jeton invalide' }, 401);
      try {
        await env.DB.prepare('ALTER TABLE commandes ADD COLUMN delivered INTEGER NOT NULL DEFAULT 0').run();
      } catch (e) { /* colonne déjà présente */ }
      try {
        await env.DB.prepare('ALTER TABLE commandes ADD COLUMN note TEXT').run();
      } catch (e) { /* colonne déjà présente */ }
      if (path === 'commandes' && method === 'GET') {
        const etat = url.searchParams.get('etat');
        let q = 'SELECT * FROM commandes ORDER BY created_at DESC LIMIT 200';
        if (etat === 'a-livrer') q = 'SELECT * FROM commandes WHERE paid = 1 AND delivered = 0 ORDER BY created_at ASC';
        if (etat === 'payees') q = 'SELECT * FROM commandes WHERE paid = 1 ORDER BY created_at DESC LIMIT 200';
        if (etat === 'attente') q = 'SELECT * FROM commandes WHERE paid = 0 ORDER BY created_at DESC LIMIT 200';
        const rows = await env.DB.prepare(q).all();
        return json({ commandes: rows.results || [] });
      }
      if (path === 'commande-maj' && method === 'POST') {
        const b = await request.json().catch(() => null);
        const id = Number(b && b.id);
        if (!id) return json({ error: 'Identifiant manquant' }, 400);
        const sets = [];
        const vals = [];
        if (typeof b.paid === 'boolean') { sets.push('paid = ?'); vals.push(b.paid ? 1 : 0); }
        if (typeof b.delivered === 'boolean') { sets.push('delivered = ?'); vals.push(b.delivered ? 1 : 0); }
        if (typeof b.note === 'string') { sets.push('note = ?'); vals.push(b.note.slice(0, 300)); }
        if (!sets.length) return json({ error: 'Rien à mettre à jour' }, 400);
        vals.push(id);
        await env.DB.prepare('UPDATE commandes SET ' + sets.join(', ') + ' WHERE id = ?').bind(...vals).run();
        return json({ ok: true });
      }
      return json({ error: 'Méthode non autorisée' }, 405);
    }

    // tout le reste exige un compte
    const user = await currentUser(request, env);
    if (!user) return json({ error: 'Connexion requise' }, 401);

    if (path === 'cards' && method === 'GET') {
      const rows = await env.DB.prepare('SELECT id, name, birth_date, birth_time, tz, place, data_json, created_at FROM cards WHERE user_id = ? ORDER BY created_at DESC').bind(user.id).all();
      return json({ cards: rows.results || [] });
    }
    if (path === 'cards' && method === 'POST') {
      const b = await request.json();
      if (!b || !b.name || !b.data) return json({ error: 'Nom et carte requis' }, 400);
      const res = await env.DB.prepare(
        'INSERT INTO cards (user_id, name, birth_date, birth_time, tz, place, data_json, created_at) VALUES (?,?,?,?,?,?,?,?)'
      ).bind(user.id, b.name, b.birth_date || null, b.birth_time || null, b.tz || null, b.place || null, JSON.stringify(b.data), Date.now()).run();
      return json({ ok: true, id: res.meta.last_row_id });
    }
    if (path === 'cards' && method === 'DELETE') {
      const id = Number(url.searchParams.get('id'));
      if (!id) return json({ error: 'Identifiant manquant' }, 400);
      await env.DB.prepare('DELETE FROM cards WHERE id = ? AND user_id = ?').bind(id, user.id).run();
      return json({ ok: true });
    }
    if (path === 'leads' && method === 'GET') {
      const rows = await env.DB.prepare('SELECT id, email, name, birth_date, place, created_at FROM leads WHERE user_id = ? ORDER BY created_at DESC LIMIT 200').bind(user.id).all();
      return json({ leads: rows.results || [] });
    }
    if (path === 'widget-key' && method === 'POST') {
      const k = newToken().slice(0, 20);
      await env.DB.prepare('UPDATE users SET widget_key = ? WHERE id = ?').bind(k, user.id).run();
      return json({ ok: true, widget_key: k });
    }

    return json({ error: 'Route inconnue' }, 404);
  } catch (e) {
    return json({ error: 'Erreur serveur', detail: String(e && e.message || e) }, 500);
  }
}
