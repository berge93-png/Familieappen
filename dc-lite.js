/* Forhåndsvisning: legg ?dato=2026-12-24 eller ?dato=2026-12-24T18:00 bak adressen for å se appen den dagen. */
(function () {
  try {
    const q = new URLSearchParams(location.search).get('dato');
    if (!q || !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(q)) return;
    const [d, t] = q.split('T'); const [y, m, dd] = d.split('-').map(Number); const [hh, mm] = (t || '09:00').split(':').map(Number);
    const Ekte = Date; const start = new Ekte(y, m - 1, dd, hh, mm).getTime(); const t0 = Ekte.now();
    const Falsk = function (...a) { if (!(this instanceof Falsk)) return new Ekte(start + Ekte.now() - t0).toString(); return a.length ? new Ekte(...a) : new Ekte(start + Ekte.now() - t0); };
    Falsk.prototype = Ekte.prototype; Falsk.now = () => start + Ekte.now() - t0; Falsk.UTC = Ekte.UTC; Falsk.parse = Ekte.parse;
    window.Date = Falsk;
    document.addEventListener('DOMContentLoaded', () => { const b = document.createElement('div'); b.textContent = 'Forhåndsvisning: ' + dd + '.' + m + '.' + y + ' kl. ' + (t || '09:00'); b.style.cssText = 'position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99;background:#3B2F27;color:#F7F3EC;font:12px Inter,system-ui,sans-serif;padding:6px 12px;border-radius:999px'; document.body.appendChild(b); });
  } catch (e) {}
})();
/* Liten motor som tegner sidene i familieappen uten Claude. */
(function () {
  const SVGNS = 'http://www.w3.org/2000/svg';
  const hent = (sti, scope) => {
    let v = scope;
    for (const p of sti.trim().split('.')) { if (v == null) return undefined; v = v[p]; }
    return v;
  };
  const alene = (s) => { const m = (s || '').match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/); return m ? m[1] : null; };
  const fyll = (s, scope) => s.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (m, p) => {
    if (p === 'true' || p === 'false') return p;
    const v = hent(p, scope); return v == null ? '' : String(v);
  });
  const sann = (s, scope) => {
    const p = alene(s); if (p === null) return false;
    if (p === 'true') return true; if (p === 'false') return false;
    const v = hent(p, scope); return !!v && v !== 'false';
  };

  function tegn(mal, scope, ut) {
    for (const n of mal.childNodes) {
      if (n.nodeType === 3) { ut.appendChild(document.createTextNode(fyll(n.nodeValue, scope))); continue; }
      if (n.nodeType !== 1) continue;
      const tag = n.localName;
      if (tag === 'sc-if') { if (sann(n.getAttribute('value'), scope)) tegn(n, scope, ut); continue; }
      if (tag === 'sc-for') {
        const liste = hent(alene(n.getAttribute('list')) || '', scope) || [];
        const som = n.getAttribute('as');
        liste.forEach((it) => { const s = Object.create(scope); s[som] = it; tegn(n, s, ut); });
        continue;
      }
      const el = n.namespaceURI === SVGNS ? document.createElementNS(SVGNS, n.localName) : document.createElement(n.localName);
      el.__on = {};
      for (const a of n.attributes) {
        if (a.name.startsWith('hint-')) continue;
        if (/^on/.test(a.name) && alene(a.value)) {
          const fn = hent(alene(a.value), scope);
          if (typeof fn === 'function') el.__on[a.name.slice(2).toLowerCase()] = fn;
          continue;
        }
        el.setAttribute(a.name, fyll(a.value, scope));
      }
      tegn(n.content || n, scope, el);
      ut.appendChild(el);
    }
  }

  function koble(el) {
    el.__lytt = el.__lytt || {};
    for (const t of Object.keys(el.__on || {})) {
      if (!el.__lytt[t]) { el.__lytt[t] = true; el.addEventListener(t, (e) => { const f = el.__on && el.__on[t]; if (f) f(e); }); }
    }
  }

  function flett(gml, ny) {
    if (gml.nodeType !== ny.nodeType || gml.nodeName !== ny.nodeName) {
      const kopi = ny; gml.replaceWith(kopi); kobleAlle(kopi); return;
    }
    if (gml.nodeType === 3) { if (gml.nodeValue !== ny.nodeValue) gml.nodeValue = ny.nodeValue; return; }
    if (gml.nodeType !== 1) return;
    for (const a of Array.from(gml.attributes)) if (!ny.hasAttribute(a.name)) gml.removeAttribute(a.name);
    for (const a of Array.from(ny.attributes)) if (gml.getAttribute(a.name) !== a.value) gml.setAttribute(a.name, a.value);
    if (gml.localName === 'input' && document.activeElement !== gml && ny.hasAttribute('value')) gml.value = ny.getAttribute('value');
    gml.__on = ny.__on; koble(gml);
    flettBarn(gml, ny);
  }
  function flettBarn(gml, ny) {
    const g = Array.from(gml.childNodes), n = Array.from(ny.childNodes);
    for (let i = 0; i < n.length; i++) {
      if (i < g.length) flett(g[i], n[i]); else { gml.appendChild(n[i]); kobleAlle(n[i]); }
    }
    for (let i = n.length; i < g.length; i++) g[i].remove();
  }
  function kobleAlle(el) {
    if (el.nodeType !== 1) return;
    koble(el);
    if (el.localName === 'input' && el.hasAttribute('value')) el.value = el.getAttribute('value');
    for (const c of el.children) kobleAlle(c);
  }

  window.DCLogic = class {
    constructor() { this.state = {}; this.props = {}; }
    setState(f) {
      const del = typeof f === 'function' ? f(this.state) : f;
      this.state = Object.assign({}, this.state, del || {});
      if (this.__tegn && !this.__kø) { this.__kø = true; Promise.resolve().then(() => { this.__kø = false; this.__tegn(); }); }
    }
  };

  window.startSide = function (Komponent) {
    const mal = document.getElementById('mal');
    const rot = document.getElementById('app');
    const k = new Komponent();
    let forste = true;
    k.__tegn = () => {
      const ny = document.createElement('div');
      tegn(mal.content, k.renderVals(), ny);
      if (forste) { rot.innerHTML = ''; while (ny.firstChild) { const c = ny.firstChild; rot.appendChild(c); kobleAlle(c); } forste = false; }
      else flettBarn(rot, ny);
    };
    k.__tegn();
  };
})();

/* Mellomlager for bilder */
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js'); } catch (e) {}
