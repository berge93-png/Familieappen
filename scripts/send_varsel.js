// Sender dagens varsel til ntfy. Kjøres av GitHub Actions (se .github/workflows/varsler.yml).
const fs = require('fs');
const TOPIC = process.env.NTFY_TOPIC;
const APP = 'https://berge93-png.github.io/Familieappen/';
const PLAN = {
  '15 6 * * 1-5': ['morgen', 1], '15 5 * * 1-5': ['morgen', 2],
  '30 7 * * 0,6': ['morgen', 1], '30 6 * * 0,6': ['morgen', 2],
  '0 19 * * *': ['kveld', 1], '0 18 * * *': ['kveld', 2]
};
const send = async (tittel, tekst) => {
  const r = await fetch('https://ntfy.sh/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic: TOPIC, title: tittel, message: tekst, click: APP, tags: ['house'] }) });
  console.log('ntfy', r.status, tittel);
};
(async () => {
  if (!TOPIC) return console.log('NTFY_TOPIC mangler som hemmelighet i repoet');
  const hendelse = process.env.HENDELSE || '';
  if (hendelse !== 'schedule') return send('Familieappen', 'Varsler er slått på. Du får morgen og kveld fra nå.');
  const plan = PLAN[process.env.TIDSPLAN || ''];
  if (!plan) return console.log('ukjent tidsplan');
  const naa = new Date();
  const timeOslo = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Oslo', hour: '2-digit', hour12: false }).format(naa));
  const offset = (timeOslo - naa.getUTCHours() + 24) % 24;
  if (offset !== plan[1]) return console.log('annen tidssone nå, hopper over');
  const dato = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Oslo' }).format(naa);
  const alle = JSON.parse(fs.readFileSync('varsler.json', 'utf8'));
  const v = alle[dato] && alle[dato][plan[0]];
  if (!v) return console.log('ingen varsel for', dato);
  await send(v.tittel, v.tekst);
})();
