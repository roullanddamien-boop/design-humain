// Human Design engine v1.1 — validé 26/26 sur la carte de référence (Damien, 22/12/1976 19h30)
export const ORDER=[41,19,13,49,30,55,37,63,22,36,25,17,21,51,42,3,27,24,2,23,8,20,16,35,45,12,15,52,39,53,62,56,31,33,7,4,29,59,40,64,47,6,46,18,48,57,32,50,28,44,1,43,14,34,9,5,26,11,10,58,38,54,61,60];
const D2R=Math.PI/180, R2D=180/Math.PI;
export const norm=x=>((x%360)+360)%360;
const EL={
 Mercury:[0.38709927,0.20563593,7.00497902,252.25032350,77.45779628,48.33076593, 0.00000037,0.00001906,-0.00594749,149472.67411175,0.16047689,-0.12534081],
 Venus:  [0.72333566,0.00677672,3.39467605,181.97909950,131.60246718,76.67984255, 0.00000390,-0.00004107,-0.00078890,58517.81538729,0.00268329,-0.27769418],
 Earth:  [1.00000261,0.01671123,-0.00001531,100.46457166,102.93768193,0.0, 0.00000562,-0.00004392,-0.01294668,35999.37244981,0.32327364,0.0],
 Mars:   [1.52371034,0.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891, 0.00001847,0.00007882,-0.00813131,19140.30268499,0.44441088,-0.29257343],
 Jupiter:[5.20288700,0.04838624,1.30439695,34.39644051,14.72847983,100.47390909, -0.00011607,-0.00013253,-0.00183714,3034.74612775,0.21252668,0.20469106],
 Saturn: [9.53667594,0.05386179,2.48599187,49.95424423,92.59887831,113.66242448, -0.00125060,-0.00050991,0.00193609,1222.49362201,-0.41897216,-0.28867794],
 Uranus: [19.18916464,0.04725744,0.77263783,313.23810451,170.95427630,74.01692503, -0.00196176,-0.00004397,-0.00242939,428.48202785,0.40805281,0.04240589],
 Neptune:[30.06992276,0.00859048,1.77004347,-55.12002969,44.96476227,131.78422574, 0.00026291,0.00005105,0.00035372,218.45945325,-0.32241464,-0.00508664],
 Pluto:  [39.48211675,0.24882730,17.14001206,238.92903833,224.06891629,110.30393684, -0.00031596,0.00005170,0.00004818,145.20780515,-0.04062942,-0.01183482]
};
export function jd(y,m,d,hourUT){ if(m<=2){y-=1;m+=12;} const A=Math.floor(y/100), B=2-A+Math.floor(A/4);
  return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5+hourUT/24; }
function helio(name,T){ const e0=EL[name];
  const a=e0[0]+e0[6]*T, e=e0[1]+e0[7]*T, I=(e0[2]+e0[8]*T)*D2R;
  const L=norm(e0[3]+e0[9]*T), w=norm(e0[4]+e0[10]*T), O=norm(e0[5]+e0[11]*T);
  let M=norm(L-w); if(M>180)M-=360; M*=D2R;
  const om=w-O;
  let E=M+e*(180/Math.PI)*D2R*Math.sin(M);
  for(let i=0;i<12;i++){ E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E)); }
  const xp=a*(Math.cos(E)-e), yp=a*Math.sqrt(1-e*e)*Math.sin(E);
  const cw=Math.cos(om*D2R), sw=Math.sin(om*D2R), cO=Math.cos(O*D2R), sO=Math.sin(O*D2R), cI=Math.cos(I), sI=Math.sin(I);
  const x=cw*xp-sw*yp, y=sw*xp+cw*yp;
  const X=cO*x-sO*y*cI, Y=sO*x+cO*y*cI, Z=y*sI;
  return {X,Y,Z, lon:norm(Math.atan2(Y,X)*R2D)};
}
function moonLon(T){
  const Lp=norm(218.3164477+481267.88123421*T-0.0015786*T*T+T*T*T/538841-T*T*T*T/65194000);
  const D=norm(297.8501921+445267.1114034*T-0.0018819*T*T+T*T*T/545868-T*T*T*T/113065000);
  const M=norm(357.5291092+35999.0502909*T-0.0001536*T*T+T*T*T/24490000);
  const Mp=norm(134.9633964+477198.8675055*T+0.0087414*T*T+T*T*T/69699-T*T*T*T/14712000);
  const F=norm(93.2720950+483202.0175233*T-0.0036539*T*T-T*T*T/3526000+T*T*T*T/863310000);
  const d=x=>x*D2R;
  let s=6.288774*Math.sin(d(Mp))+1.274027*Math.sin(d(2*D-Mp))+0.658314*Math.sin(d(2*D))+0.213618*Math.sin(d(2*Mp))
    -0.185116*Math.sin(d(M))-0.114332*Math.sin(d(2*F))+0.058793*Math.sin(d(2*D-2*Mp))+0.057066*Math.sin(d(2*D-M-Mp))
    +0.053322*Math.sin(d(2*D+Mp))+0.045758*Math.sin(d(2*D-M))+0.041024*Math.sin(d(Mp-M))-0.034718*Math.sin(d(D))
    -0.030465*Math.sin(d(M+Mp))+0.015326*Math.sin(d(2*D-2*F))-0.012528*Math.sin(d(2*F+Mp))+0.010980*Math.sin(d(2*F-Mp));
  return norm(Lp+s);
}
function trueNode(T){
  const O=norm(125.0445479-1934.1362891*T+0.0020754*T*T+T*T*T/467441-T*T*T*T/60616000);
  const D=norm(297.8501921+445267.1114034*T), M=norm(357.5291092+35999.0502909*T);
  const Mp=norm(134.9633964+477198.8675055*T), F=norm(93.2720950+483202.0175233*T);
  const d=x=>x*D2R;
  const corr=-1.4979*Math.sin(d(2*(D-F)))-0.1500*Math.sin(d(M))-0.1226*Math.sin(d(2*D))+0.1176*Math.sin(d(2*F))-0.0801*Math.sin(d(2*(Mp-F)));
  return norm(O+corr);
}
export function positions(jdUT){ const T=(jdUT-2451545.0)/36525; const pre=1.396971*T; const earth=helio('Earth',T); const out={};
  for(const p of ['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']){ const h=helio(p,T);
    out[p]=norm(Math.atan2(h.Y-earth.Y,h.X-earth.X)*R2D+pre); }
  out.Sun=norm(earth.lon+180+pre); out.Earth=norm(earth.lon+pre);
  out.Moon=moonLon(T); out.Node=trueNode(T); out.SouthNode=norm(out.Node+180); return out; }
export function gateLine(lon){ const o=norm(lon-302); const idx=Math.floor(o/5.625)%64; const pos=o-idx*5.625;
  const line=Math.floor(pos/0.9375)+1; const inLine=pos-(line-1)*0.9375;
  const color=Math.floor(inLine/0.15625)+1;
  const tone=Math.floor((inLine-(color-1)*0.15625)/0.0260416667)+1;
  const base=Math.floor((inLine-(color-1)*0.15625-(tone-1)*0.0260416667)/0.00434027778)+1;
  return {gate:ORDER[idx], line, color, tone, base:Math.min(base,5), lon}; }
export const GL=gateLine;
