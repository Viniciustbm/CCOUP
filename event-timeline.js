// Timeline block shown inside an opened event: (1) the dates each base records,
// (2) the country's other coups plus major historic events (live from Wikidata).
(function(){
  const TXT = {
    pt: {tlTitle:"Linha do tempo", tlDates:"Datas registradas pelas bases", tlSameDate:"Todas as bases que reconhecem o evento registram a mesma data.", tlMonthOnly:"só mês", tlSpread:"Diferença entre datas: {n} dias", tlCountry:"Contexto do país", tlThisEvent:"este evento", tlOtherCoups:"outros golpes", tlHistoric:"eventos históricos", tlNearby:"Eventos históricos próximos", tlLoading:"Buscando eventos históricos…", tlNone:"Nenhum evento histórico encontrado para este período.", tlUnavailable:"Eventos históricos indisponíveis no momento.", tlSourceNote:"Eventos históricos: Wikidata", tlCoupsInCountry:"{n} golpes registrados no país"},
    en: {tlTitle:"Timeline", tlDates:"Dates recorded by each dataset", tlSameDate:"Every dataset that recognizes the event records the same date.", tlMonthOnly:"month only", tlSpread:"Gap between dates: {n} days", tlCountry:"Country context", tlThisEvent:"this event", tlOtherCoups:"other coups", tlHistoric:"historic events", tlNearby:"Nearby historic events", tlLoading:"Fetching historic events…", tlNone:"No historic events found for this period.", tlUnavailable:"Historic events unavailable right now.", tlSourceNote:"Historic events: Wikidata", tlCoupsInCountry:"{n} coups recorded in the country"},
    es: {tlTitle:"Línea de tiempo", tlDates:"Fechas registradas por las bases", tlSameDate:"Todas las bases que reconocen el evento registran la misma fecha.", tlMonthOnly:"solo mes", tlSpread:"Diferencia entre fechas: {n} días", tlCountry:"Contexto del país", tlThisEvent:"este evento", tlOtherCoups:"otros golpes", tlHistoric:"eventos históricos", tlNearby:"Eventos históricos cercanos", tlLoading:"Buscando eventos históricos…", tlNone:"No se encontraron eventos históricos para este período.", tlUnavailable:"Eventos históricos no disponibles en este momento.", tlSourceNote:"Eventos históricos: Wikidata", tlCoupsInCountry:"{n} golpes registrados en el país"}
  };
  Object.keys(TXT).forEach(l => { if (I18N[l]) Object.assign(I18N[l], TXT[l]); });

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const locale = () => currentLang === 'pt' ? 'pt-BR' : currentLang;
  const parse = d => {
    const [y, m, dd] = d.split('-').map(Number);
    return { y, m: m || 1, d: dd || 1, monthOnly: !dd, t: Date.UTC(y, (m || 1) - 1, dd || 1) };
  };
  const fmt = p => new Intl.DateTimeFormat(locale(), p.monthOnly ? {month:'short', year:'numeric', timeZone:'UTC'} : {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'}).format(new Date(p.t));
  const fracYear = (y, m, d) => y + ((m || 1) - 1) / 12 + ((d || 1) - 1) / 365;

  function datesTrack(r){
    const map = new Map();
    r.sources.forEach(s => {
      if (!s.present || !s.dates) return;
      s.dates.forEach(d => { if (!map.has(d)) map.set(d, []); if (!map.get(d).includes(s.source)) map.get(d).push(s.source); });
    });
    const pts = [...map.entries()].map(([d, bases]) => Object.assign(parse(d), { raw: d, bases }))
      .sort((a, b) => a.t - b.t || a.monthOnly - b.monthOnly);
    if (!pts.length) return '';
    const exact = pts.filter(p => !p.monthOnly);
    if (exact.length <= 1 && pts.every(p => p.monthOnly || p === exact[0])) {
      const p = exact[0] || pts[0];
      const all = [...new Set(pts.flatMap(x => x.bases))];
      return `<div class="etl-same"><span class="etl-pin"></span><b>${esc(fmt(p))}</b><span class="etl-chips">${all.map(b => `<i>${b}</i>`).join('')}</span><span class="etl-note">${t('tlSameDate')}</span></div>`;
    }
    const t0 = pts[0].t, t1 = pts[pts.length - 1].t, span = Math.max(1, t1 - t0);
    const days = Math.round((t1 - t0) / 864e5);
    return `<div class="etl-dates">
      <div class="etl-axis"></div>
      ${pts.map((p, i) => {
        const left = pts.length === 1 ? 50 : 4 + 92 * (p.t - t0) / span;
        const anchor = left < 22 ? 'al' : left > 78 ? 'ar' : '';
        return `<div class="etl-date ${i % 2 ? 'dn' : 'up'} ${p.monthOnly ? 'mo' : ''} ${anchor}" style="left:${left}%">
          <span class="etl-lbl"><b>${esc(fmt(p))}</b>${p.monthOnly ? `<em>${t('tlMonthOnly')}</em>` : ''}<span class="etl-chips">${p.bases.map(b => `<i>${b}</i>`).join('')}</span></span>
          <span class="etl-dot"></span>
        </div>`;
      }).join('')}
    </div>
    <div class="etl-note">${t('tlSpread').replace('{n}', days)}</div>`;
  }

  function countryTrack(r, hist){
    const coups = COUPS_DATA.filter(e => e.country === r.country);
    const xs = coups.map(e => fracYear(e.year, e.month, e.day));
    const hx = (hist || []).map(h => h.x);
    let lo = Math.floor((Math.min(...xs, ...hx) - 2) / 10) * 10;
    let hi = Math.ceil((Math.max(...xs, ...hx) + 2) / 10) * 10;
    lo = Math.max(lo, 1940); hi = Math.min(Math.max(hi, lo + 20), 2030);
    const pos = x => 2 + 96 * (x - lo) / (hi - lo);
    const ticks = []; for (let y = lo; y <= hi; y += 10) ticks.push(y);
    const isCur = e => e.year === r.year && e.month === r.month && e.day === r.day && e.event_type === r.event_type;
    return `<div class="etl-country">
      <div class="etl-lane etl-lane-coups">
        <div class="etl-axis"></div>
        ${coups.filter(e => !isCur(e)).map(e => `<span class="etl-coup" style="left:${pos(fracYear(e.year, e.month, e.day))}%;background:${TYPE_COLORS[e.event_type]}" title="${e.year}${e.month ? ' · ' + esc(monthName(e.month)) : ''} · ${esc(TYPE_LABELS[e.event_type])} · ${Math.round(e.percent)}%"></span>`).join('')}
        <span class="etl-coup cur" style="left:${pos(fracYear(r.year, r.month, r.day))}%;background:${TYPE_COLORS[r.event_type]}" title="${r.year} · ${esc(TYPE_LABELS[r.event_type])} · ${Math.round(r.percent)}%"><b>${r.year}</b></span>
      </div>
      <div class="etl-lane etl-lane-hist">
        ${(hist || []).filter(h => h.x >= lo && h.x <= hi).map(h => `<span class="etl-hist" style="left:${pos(h.x)}%" title="${h.year} · ${esc(h.label)}"></span>`).join('')}
      </div>
      <div class="etl-ticks">${ticks.map(y => `<span style="left:${pos(y)}%">${y}</span>`).join('')}</div>
      <div class="etl-key">
        <span><i class="k-cur"></i>${t('tlThisEvent')}</span>
        <span><i class="k-coup"></i>${t('tlOtherCoups')} · ${t('tlCoupsInCountry').replace('{n}', coups.length)}</span>
        <span><i class="k-hist"></i>${t('tlHistoric')}</span>
      </div>
    </div>`;
  }

  const cache = {};
  function fetchHistoric(country){
    const iso = (typeof ISO2 !== 'undefined') ? ISO2[country] : null;
    const key = country + '|' + currentLang;
    if (cache[key]) return cache[key];
    if (!iso) return (cache[key] = Promise.resolve([]));
    const lang = currentLang === 'pt' ? 'pt,pt-br,en' : currentLang === 'es' ? 'es,en' : 'en';
    const q = `SELECT DISTINCT ?e ?eLabel ?date WHERE {
      ?c wdt:P297 "${iso.toUpperCase()}".
      { ?c p:P793 ?st. ?st ps:P793 ?e. OPTIONAL{?st pq:P585 ?d1} OPTIONAL{?e wdt:P585 ?d2} OPTIONAL{?e wdt:P580 ?d3} BIND(COALESCE(?d1,?d2,?d3) AS ?date) }
      UNION
      { VALUES ?cls { wd:Q198 wd:Q8465 wd:Q10931 wd:Q124734 wd:Q1006311 } ?e wdt:P31 ?cls; wdt:P17 ?c. OPTIONAL{?e wdt:P585 ?d2} OPTIONAL{?e wdt:P580 ?d3} BIND(COALESCE(?d2,?d3) AS ?date) }
      FILTER(BOUND(?date) && YEAR(?date) >= 1940)
      FILTER NOT EXISTS { ?e wdt:P31 wd:Q45382 }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "${lang}". }
    } LIMIT 120`;
    const ctrl = new AbortController();
    const to = setTimeout(() => ctrl.abort(), 9000);
    return (cache[key] = fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { signal: ctrl.signal, headers: { Accept: 'application/sparql-results+json' } })
      .then(res => { clearTimeout(to); if (!res.ok) throw new Error(res.status); return res.json(); })
      .then(j => {
        const seen = new Set();
        return j.results.bindings.map(b => {
          const label = b.eLabel ? b.eLabel.value : '';
          const d = new Date(b.date.value);
          if (!label || /^Q\d+$/.test(label) || isNaN(d)) return null;
          const k = label.toLowerCase();
          if (seen.has(k)) return null; seen.add(k);
          return { label, year: d.getUTCFullYear(), x: fracYear(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()) };
        }).filter(Boolean).sort((a, b) => a.x - b.x);
      })
      .catch(err => { delete cache[key]; throw err; }));
  }

  function nearbyList(r, hist){
    const near = hist.filter(h => Math.abs(h.year - r.year) <= 8)
      .sort((a, b) => Math.abs(a.x - r.year) - Math.abs(b.x - r.year)).slice(0, 6)
      .sort((a, b) => a.x - b.x);
    if (!near.length) return `<div class="etl-note">${t('tlNone')}</div>`;
    return `<div class="etl-near-ttl">${t('tlNearby')}</div><ul class="etl-near">${near.map(h => `<li><span class="${h.year < r.year ? 'b' : h.year > r.year ? 'a' : 's'}">${h.year}</span>${esc(h.label)}</li>`).join('')}</ul>`;
  }

  // stack labels that would collide in the same lane into extra rows
  function layoutDates(track){
    const GAP = 6, DOT = 11, PAD = 8;
    const dates = [...track.querySelectorAll('.etl-date')];
    if (!dates.length) return;
    const lane = k => dates.filter(d => d.classList.contains(k)).map(d => {
      const l = d.querySelector('.etl-lbl'); l.style.top = ''; l.style.bottom = 'auto';
      const b = l.getBoundingClientRect(); return { l, left: b.left, right: b.right, h: b.height };
    }).sort((a, b) => a.left - b.left);
    const pack = items => {
      const rows = [];
      items.forEach(it => {
        let row = rows.findIndex(edge => it.left >= edge + GAP);
        if (row === -1) { row = rows.length; rows.push(-Infinity); }
        rows[row] = it.right; it.row = row;
      });
      const step = items.length ? Math.max(...items.map(i => i.h)) + GAP : 0;
      return { step, height: rows.length ? rows.length * step - GAP : 0 };
    };
    const up = lane('up'), dn = lane('dn');
    const pu = pack(up), pd = pack(dn);
    const axisTop = Math.max(20, pu.height + PAD + DOT / 2);
    track.querySelector('.etl-axis').style.top = axisTop + 'px';
    track.querySelectorAll('.etl-dot').forEach(dot => dot.style.top = (axisTop - DOT / 2) + 'px');
    up.forEach(it => it.l.style.top = (axisTop - DOT / 2 - PAD - it.h - it.row * pu.step) + 'px');
    dn.forEach(it => it.l.style.top = (axisTop + DOT / 2 + PAD + it.row * pd.step) + 'px');
    track.style.height = (axisTop + DOT / 2 + (pd.height ? PAD + pd.height : 0) + 4) + 'px';
  }

  window.renderEventTimeline = function(r, el){
    if (!el) return;
    const head = `<div class="etl-ttl">${t('tlTitle')}</div>`;
    const dates = `<div class="etl-sub">${t('tlDates')}</div>${datesTrack(r)}`;
    const ctx = hist => `<div class="etl-sub">${t('tlCountry')}</div>${countryTrack(r, hist)}`;
    el.innerHTML = `${head}<div class="etl-grid"><div class="etl-col">${dates}</div><div class="etl-col" data-etl-ctx>${ctx(null)}<div class="etl-note etl-loading">${t('tlLoading')}</div></div></div>`;
    const track = el.querySelector('.etl-dates');
    if (track) {
      const run = () => { if (track.isConnected && track.offsetWidth) layoutDates(track); };
      requestAnimationFrame(run);
      if (window.ResizeObserver) { let w = 0; new ResizeObserver(() => { if (track.offsetWidth !== w) { w = track.offsetWidth; run(); } }).observe(track); }
    }
    const box = el.querySelector('[data-etl-ctx]');
    fetchHistoric(r.country)
      .then(hist => { if (box.isConnected) box.innerHTML = ctx(hist) + nearbyList(r, hist) + `<div class="etl-src">${t('tlSourceNote')}</div>`; })
      .catch(() => { if (box.isConnected) box.innerHTML = ctx(null) + `<div class="etl-note">${t('tlUnavailable')}</div>`; });
  };
})();
