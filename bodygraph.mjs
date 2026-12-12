// Géométrie + rendu SVG du bodygraph 9 centres, palette standard
export const PALETTE = {
  head:   {fill:'#F5E27A', ink:'#3a3520'},
  ajna:   {fill:'#A8D08D', ink:'#22331a'},
  throat: {fill:'#6FA8DC', ink:'#10243a'},
  g:      {fill:'#F1C232', ink:'#3a2f08'},
  heart:  {fill:'#ED7D31', ink:'#3a1a06'},
  spleen: {fill:'#70AD47', ink:'#0f2410'},
  sacral: {fill:'#ED7D31', ink:'#3a1a06'},
  sp:     {fill:'#ED7D31', ink:'#3a1a06'},
  root:   {fill:'#ED7D31', ink:'#3a1a06'}
};
export const CENTRES = {
 head:   {pts:[[450,45],[395,115],[505,115]], gates:[64,61,63]},
 ajna:   {pts:[[395,125],[505,125],[450,200]], gates:[47,24,4,43,11,17]},
 throat: {pts:[[405,205],[495,205],[495,318],[405,318]], gates:[62,23,56,12,33,8,35,45,16,20,31]},
 g:      {pts:[[450,338],[512,400],[450,462],[388,400]], gates:[1,13,7,10,25,46,2,15]},
 heart:  {pts:[[520,360],[520,420],[578,390]], gates:[21,40,26,51]},
 spleen: {pts:[[326,498],[326,618],[398,558]], gates:[48,57,44,50,18,28,32]},
 sacral: {pts:[[405,498],[495,498],[495,612],[405,612]], gates:[5,14,29,27,34,59,9,3,42]},
 sp:     {pts:[[574,498],[574,618],[502,558]], gates:[6,37,22,36,49,55,30]},
 root:   {pts:[[405,642],[495,642],[495,738],[405,738]], gates:[53,60,52,58,38,54,19,39,41]}
};
export const GATEPOS = {
 64:[412,103], 61:[450,98], 63:[488,103],
 47:[413,133], 24:[450,130], 4:[487,133], 43:[420,180], 11:[480,180], 17:[450,193],
 62:[421,214], 23:[450,212], 56:[479,214], 12:[411,240], 33:[409,268], 8:[411,296],
 35:[489,240], 45:[491,268], 16:[489,296], 20:[428,312], 31:[472,312],
 1:[432,350], 13:[468,350], 7:[489,376], 10:[411,376], 25:[489,424], 46:[411,424], 2:[432,450], 15:[468,450],
 21:[532,368], 40:[532,412], 26:[558,379], 51:[558,401],
 48:[350,510], 57:[338,544], 44:[338,576], 50:[356,598], 18:[370,538], 28:[378,560], 32:[372,582],
 5:[417,507], 14:[450,504], 29:[483,507], 27:[408,534], 34:[408,568], 59:[492,534],
 9:[427,604], 3:[457,604], 42:[485,604],
 6:[548,510], 37:[560,544], 22:[560,576], 36:[540,598], 49:[514,538], 55:[520,560], 30:[526,582],
 53:[417,651], 60:[450,648], 52:[483,651], 58:[408,670], 38:[408,696], 54:[408,722],
 19:[492,670], 39:[492,696], 41:[492,722]
};
export const CHANNELS=[[1,8],[2,14],[3,60],[4,63],[5,15],[6,59],[7,31],[9,52],[10,20],[10,34],[10,57],[11,56],[12,22],[13,33],[16,48],[17,62],[18,58],[19,49],[20,34],[20,57],[21,45],[23,43],[24,61],[25,51],[26,44],[27,50],[28,38],[29,46],[30,41],[32,54],[34,57],[35,36],[37,40],[39,55],[42,53],[47,64]];
export const GATE_CENTRE={}; for(const [k,c] of Object.entries(CENTRES)) for(const g of c.gates) GATE_CENTRE[g]=k;

export function svgBodygraph(chart){
  const defined=new Set(chart.definedCentres);
  const act=new Set(chart.activatedGates);
  const chDef=new Set(chart.channels.map(c=>c.join('-')));
  let s='';
  for(const [a,b] of CHANNELS){
    const A=GATEPOS[a], B=GATEPOS[b]; if(!A||!B) continue;
    const isDef=chDef.has(a+'-'+b)||chDef.has(b+'-'+a);
    s+=`<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${isDef?'#2f2f33':'#d8d8dd'}" stroke-width="${isDef?9:2}" stroke-linecap="round" opacity="${isDef?1:.9}"/>`;
  }
  for(const [k,c] of Object.entries(CENTRES)){
    const p=PALETTE[k], d=defined.has(k);
    s+=`<polygon points="${c.pts.map(q=>q.join(',')).join(' ')}" fill="${d?p.fill:'#ffffff'}" stroke="${p.fill}" stroke-width="${d?2.5:2}" stroke-opacity="${d?1:.55}"/>`;
  }
  for(const [g,pos] of Object.entries(GATEPOS)){
    const on=act.has(+g), cen=GATE_CENTRE[+g], p=PALETTE[cen];
    s+=`<circle cx="${pos[0]}" cy="${pos[1]}" r="11.5" fill="${on?p.fill:'#ffffff'}" stroke="${on?p.fill:'#c4c4cc'}" stroke-width="${on?1.6:1.2}"/>`;
    s+=`<text x="${pos[0]}" y="${pos[1]+3.9}" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" font-weight="${on?'bold':'normal'}" fill="${on?p.ink:'#9a9aa4'}">${g}</text>`;
  }
  return s;
}
