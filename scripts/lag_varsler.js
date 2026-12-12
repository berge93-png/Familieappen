// Regner ut varseltekster for de neste 60 dagene fra forsidens egen logikk.
const fs = require('fs');
const r = fs.readFileSync(process.argv[3] || 'index.html', 'utf8');
const i = r.indexOf('class Component extends DCLogic'); let j = r.indexOf('</script>', i); const js = r.indexOf('startSide(Component)', i); if (js > 0 && js < j) j = js;
global.DCLogic = class { constructor() { this.state = {}; this.props = {}; } setState() {} };
global.setTimeout = () => {};
global.location = { search: '' };
const RealDate = Date;
const Component = eval('(' + r.slice(i, j) + ')');
const vals = (Y, M, D, h, m) => {
  global.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(Y, M, D, h, m); } static now() { return new RealDate(Y, M, D, h, m).getTime(); } };
  const v = new Component().renderVals(); global.Date = RealDate; return v;
};
const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const rens = (rader) => { const sett = []; return rader.filter((x) => { if (x.t === 'Morgen') return false; const nokkel = x.t.toLowerCase().replace(/[^a-zæøå]/g, '').slice(0, 5); if (sett.indexOf(nokkel) >= 0) return false; sett.push(nokkel); return true; }); };
const linje = (x) => (x.k && x.k !== '·' ? x.k + '  ' : '') + x.t;
const ut = {};
const start = new RealDate(); start.setHours(0, 0, 0, 0);
for (let n = 0; n < 60; n++) {
  const d = new RealDate(start.getTime() + n * 86400000); const Y = d.getFullYear(), M = d.getMonth(), D = d.getDate();
  const helg = d.getDay() === 0 || d.getDay() === 6;
  const m = vals(Y, M, D, helg ? 8 : 7, 15);
  const morgenLinjer = rens(m.venstreRader).map(linje);
  if (m.priRader.length) morgenLinjer.push('Viktigst: ' + m.priRader[0].t + (m.priRader[0].steg ? '. ' + m.priRader[0].steg : ''));
  const tema = m.tittelTopp !== 'God morgen' ? m.tittelTopp : (m.heltTittel && !/Pareliusveien/.test(m.heltTittel) ? m.heltTittel : '');
  const k = vals(Y, M, D, 20, 0);
  const kveldLinjer = rens(k.venstreRader).map(linje);
  if (d.getDay() === 0) kveldLinjer.push('Ukens gjennomgang: velg de tre for neste uke.');
  ut[iso(d)] = {
    morgen: { tittel: tema ? 'God morgen · ' + tema : 'God morgen', tekst: morgenLinjer.join('\n') || 'Ingen avtaler i dag. En rolig dag.' },
    kveld: { tittel: 'I morgen', tekst: kveldLinjer.join('\n') || 'Ingen avtaler i morgen.' }
  };
}
fs.writeFileSync(process.argv[2], JSON.stringify(ut, null, 1));
console.log('varsler for', Object.keys(ut).length, 'dager');
