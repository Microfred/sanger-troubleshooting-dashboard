(function () {
  'use strict';
  const D = window.SANGER || { casos: [], buenas_practicas: [], oscilacion: [], fundamento: [], conceptos: [] };
  const casos = D.casos;
  const S = { area: '', sint: '', q: '' };
  const $ = (id) => document.getElementById(id);
  const mk = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = String(txt);
    return e;
  };
  const norm = (s) =>
    Array.from(String(s == null ? '' : s).normalize('NFD'))
      .filter((c) => { const k = c.charCodeAt(0); return k < 768 || k > 879; })
      .join('')
      .toLowerCase();

  function tally(key) {
    const m = new Map();
    casos.forEach((r) => m.set(r[key], (m.get(r[key]) || 0) + 1));
    return Array.from(m)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map((x) => ({ name: x[0], n: x[1] }));
  }
  const areas = tally('area');
  const sints = tally('sintoma');
  const cellN = (a, s) => casos.filter((r) => r.area === a && r.sintoma === s).length;

  function filtered() {
    const q = norm(S.q.trim());
    return casos
      .filter((r) =>
        (!S.area || r.area === S.area) &&
        (!S.sint || r.sintoma === S.sint) &&
        (!q || norm([r.problema, r.detalle, r.accion, r.area, r.sintoma].join(' ')).indexOf(q) >= 0))
      .sort((a, b) => a.id - b.id);
  }

  /* ---------- Esquemas ilustrativos (no son datos reales) ---------- */
  const rng = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  const COLS = ['#2e9e4f', '#2f6fdb', 'var(--fg)', '#d64545'];

  function trace(kind, id) {
    const R = rng(7);
    const NP = 30, SP = 8, N = 270;
    const col = [], hb = [], pos = [];
    for (let i = 0; i < NP; i++) { col.push(Math.floor(R() * 4)); hb.push(0.55 + 0.35 * R()); pos.push(20 + i * SP); }
    const R2 = rng(id * 13 + 5);
    const hh = hb.slice(), ww = pos.map(() => 1.7), mm = pos.slice(), ex = [];
    let off = () => 0, nz = 0.015;
    switch (kind) {
      case 'doble': pos.forEach((p, i) => ex.push({ c: (col[i] + 1 + Math.floor(R2() * 3)) % 4, mu: p + (R2() - 0.5) * 3, s: 1.7, h: hb[i] * 0.55 })); break;
      case 'molde_exceso': hh.forEach((_, i) => { hh[i] = Math.max(0.2, 2.2 * Math.exp(-i / 8)); ww[i] = 1.7 + Math.max(0, 1.5 - i * 0.1); }); break;
      case 'sin_senal': hh.fill(0); ex.push({ c: 1, mu: 14, s: 2.5, h: 1.3 }); nz = 0.02; break;
      case 'senal_baja': hh.forEach((_, i) => { hh[i] = hb[i] * 0.1; }); nz = 0.04; break;
      case 'senal_alta': hh.forEach((_, i) => { hh[i] = hb[i] * 2.6; }); nz = 0.08; break;
      case 'tardia': hh.forEach((_, i) => { if (i < 11) hh[i] = 0; ww[i] = 1.9 + i * 0.04; }); break;
      case 'background': hh.forEach((_, i) => { hh[i] = hb[i] * 0.8; }); off = () => 0.28; nz = 0.1; break;
      case 'contam_verde': ex.push({ c: 0, mu: 60, s: 5, h: 0.9 }, { c: 0, mu: 150, s: 6, h: 0.7 }, { c: 0, mu: 215, s: 4, h: 0.6 }); nz = 0.03; break;
      case 'cae_fluor': hh.forEach((_, i) => { if (col[i] === 2 && mm[i] > 120) hh[i] = hb[i] * 0.06; }); break;
      case 'base_negativa': off = () => -0.35; break;
      case 'base_cae': off = (x) => (x >= 115 && x < 160 ? -0.6 * (1 - (x - 115) / 45) : 0); hh.forEach((_, i) => { if (mm[i] >= 115 && mm[i] <= 140) hh[i] = 0; }); break;
      case 'senal_cae': hh.forEach((_, i) => { hh[i] = hb[i] * Math.max(0, Math.min(1, 1 - (i - 13) / 5)); }); break;
      case 'purif': [70, 120, 180].forEach((x) => { ex.push({ c: 0, mu: x, s: 3, h: 0.8 }, { c: 3, mu: x + 3, s: 3, h: 0.7 }); }); nz = 0.03; break;
      case 'etanol': ex.push({ c: 0, mu: 110, s: 22, h: 0.5 }, { c: 1, mu: 115, s: 22, h: 0.45 }); break;
      case 'polimero':
        for (let k = 0; k < 7; k++) { const x = 20 + R2() * 230; for (let c = 0; c < 4; c++) ex.push({ c: c, mu: x, s: 0.6, h: 1.1 }); }
        for (let k = 0; k < 3; k++) ex.push({ c: Math.floor(R2() * 4), mu: 20 + R2() * 230, s: 0.6, h: 0.9 });
        break;
      case 'capilar_viejo': hh.forEach((_, i) => { ww[i] = 1.6 + i * 0.11; mm[i] = pos[i] + i * 0.15; hh[i] = hb[i] * (1 - i * 0.012); }); break;
      case 'capilar_sucio': hh.forEach((_, i) => { ww[i] = 1.0 + i * 0.09; hh[i] = hb[i] * 1.1; }); break;
      case 'formamida': hh.forEach((_, i) => { ww[i] = 2.8; hh[i] = hb[i] * (0.3 + 0.5 * R2()); }); nz = 0.05; break;
      case 'dimeros': hh.forEach((_, i) => { hh[i] = i < 7 ? hb[i] * 1.8 : hb[i] * 0.18; }); break;
      case 'pico_c': hh.forEach((_, i) => { if (col[i] === 1) hh[i] = hb[i] * (0.15 + 1.5 * R2()); }); break;
      case 'pico_g': hh.forEach((_, i) => { if (col[i] === 2) hh[i] = hb[i] * (0.15 + 1.5 * R2()); }); break;
      case 'compresion': hh.forEach((_, i) => { if (i >= 14 && i <= 19) mm[i] = pos[14] + (i - 14) * 3.2; }); break;
      case 'dobles_puntuales': [5, 11, 17, 23].forEach((i) => ex.push({ c: (col[i] + 2) % 4, mu: pos[i], s: 1.7, h: hb[i] * 0.8 })); break;
      case 'repetitiva':
        hh.forEach((_, i) => {
          if (i >= 14) {
            ex.push({ c: (col[i] + 1 + Math.floor(R2() * 3)) % 4, mu: pos[i] + (R2() * 2 - 1) * 4, s: 1.7, h: hb[i] * 0.7 });
            hh[i] = hb[i] * Math.max(0.3, 1 - (i - 14) * 0.04);
          }
        });
        break;
      case 'indel': hh.forEach((_, i) => { if (i >= 16) ex.push({ c: (col[i] + 1 + Math.floor(R2() * 3)) % 4, mu: pos[i] + SP, s: 1.7, h: hb[i] * 0.55 }); }); break;
      case 'resol_media': hh.forEach((_, i) => { if (i >= 14) { ww[i] = 1.7 + (i - 14) * 0.35; hh[i] = hb[i] * Math.max(0.4, 1 - (i - 14) * 0.02); } }); break;
      default: break;
    }
    const ch = [0, 1, 2, 3].map(() => new Array(N).fill(0));
    const g = (c, mu, s, h) => {
      const a = Math.max(0, Math.floor(mu - 4 * s)), b = Math.min(N - 1, Math.ceil(mu + 4 * s));
      for (let x = a; x <= b; x++) ch[c][x] += h * Math.exp(-((x - mu) * (x - mu)) / (2 * s * s));
    };
    for (let i = 0; i < NP; i++) g(col[i], mm[i], ww[i], hh[i]);
    ex.forEach((e) => g(e.c, e.mu, e.s, e.h));
    for (let c = 0; c < 4; c++) for (let x = 0; x < N; x++) ch[c][x] += off(x) + nz * (R2() * 2 - 1);
    return ch;
  }

  function schem(r) {
    const fig = mk('figure', 'ts-fig');
    const ch = trace(String(r.esquema || ''), Number(r.id) || 1);
    const Wv = 300, Hv = 82, y0 = 58, sc = 54, N = ch[0].length, sx = Wv / (N - 1);
    const svg = d3.create('svg').attr('viewBox', '0 0 ' + Wv + ' ' + Hv).attr('role', 'img')
      .attr('aria-label', 'Esquema ilustrativo, no es un dato real: ' + r.problema);
    svg.append('line').attr('x1', 0).attr('x2', Wv).attr('y1', y0).attr('y2', y0)
      .style('stroke', 'var(--line)').style('stroke-dasharray', '3 3');
    const line = d3.line().x((d, i) => i * sx).y((d) => y0 - d * sc);
    [0, 1, 2, 3].forEach((c) => {
      svg.append('path').attr('d', line(ch[c])).style('fill', 'none').style('stroke', COLS[c]).style('stroke-width', 1);
    });
    fig.appendChild(svg.node());
    fig.appendChild(mk('figcaption', 'ts-cap', 'Esquema ilustrativo (no es un dato real)'));
    return fig;
  }

  /* ---------- Cifras ---------- */
  function renderNumbers() {
    $('lead_n').textContent = casos.length;
    $('lead_area').textContent = areas.length ? areas[0].name : '—';
    $('lead_k').textContent = areas.length ? areas[0].n : '—';
    $('t_casos').textContent = casos.length;
    $('t_areas').textContent = areas.length;
    $('t_sint').textContent = sints.length;
    $('c_total').textContent = casos.length;
  }

  /* ---------- Mapa de calor ---------- */
  function renderHeat() {
    const el = $('heat');
    const maxN = Math.max.apply(null, areas.map((a) => Math.max.apply(null, sints.map((s) => cellN(a.name, s.name))))) || 1;
    const W = Math.max(260, el.clientWidth || 320);
    el.replaceChildren();
    const svg = d3.select(el).append('svg').attr('role', 'img')
      .attr('aria-label', 'Mapa de calor del número de casos por área de origen y tipo de síntoma')
      .style('display', 'block').style('max-width', '100%').style('height', 'auto');
    const ruler = svg.append('text').attr('class', 'ts-t');
    const tw = (s) => { ruler.text(s); return ruler.node().getComputedTextLength(); };
    const wrap = (s, maxW) => {
      const lines = []; let cur = '';
      s.split(' ').forEach((w) => {
        const t = cur ? cur + ' ' + w : w;
        if (cur && tw(t) > maxW) { lines.push(cur); cur = w; } else { cur = t; }
      });
      if (cur) lines.push(cur);
      return lines;
    };
    const rowLines = areas.map((r) => wrap(r.name, Math.min(150, Math.round(W * 0.32))));
    const left = Math.ceil(d3.max(rowLines, (ls) => d3.max(ls, tw))) + 10;
    const totW = 36;
    const cw = Math.max(40, (W - left - totW - 4) / sints.length);
    const colLines = sints.map((s) => wrap(s.name, cw - 4));
    const top = 13 * d3.max(colLines, (l) => l.length) + 14;
    const rowH = 46;
    const H = top + rowH * areas.length + 30;
    const Wv = Math.max(W, left + cw * sints.length + totW + 4);
    ruler.remove();
    svg.attr('width', Wv).attr('height', H).attr('viewBox', '0 0 ' + Wv + ' ' + H);
    const tip = d3.select(el).append('div').attr('class', 'ts-tip').style('display', 'none');
    const showTip = (ev, s) => {
      tip.style('display', 'block').text(s);
      const pt = d3.pointer(ev, el);
      const w = tip.node().offsetWidth;
      tip.style('left', Math.max(0, Math.min(el.clientWidth - w, pt[0] - w / 2)) + 'px')
        .style('top', Math.max(0, pt[1] - 34) + 'px');
    };
    const toggleSint = (s) => { S.sint = S.sint === s ? '' : s; update(); };
    const toggleArea = (a) => { S.area = S.area === a ? '' : a; update(); };
    const toggleCell = (a, s) => {
      if (S.area === a && S.sint === s) { S.area = ''; S.sint = ''; } else { S.area = a; S.sint = s; }
      update();
    };
    sints.forEach((s, i) => {
      const g = svg.append('g').attr('class', 'ts-clk').on('click', () => toggleSint(s.name));
      const n = colLines[i].length;
      colLines[i].forEach((ln, j) => {
        g.append('text').attr('class', 'ts-t').attr('x', left + cw * i + cw / 2).attr('y', top - 8 - (n - 1 - j) * 13)
          .attr('text-anchor', 'middle').style('font-weight', S.sint === s.name ? '700' : '400').text(ln);
      });
    });
    svg.append('text').attr('class', 'ts-t').attr('x', left + cw * sints.length + totW / 2).attr('y', top - 8)
      .attr('text-anchor', 'middle').text('Total');
    areas.forEach((a, r) => {
      const y0 = top + r * rowH;
      const g = svg.append('g').attr('class', 'ts-clk').on('click', () => toggleArea(a.name));
      const n = rowLines[r].length;
      rowLines[r].forEach((ln, j) => {
        g.append('text').attr('class', 'ts-t').attr('x', left - 8).attr('y', y0 + rowH / 2 + (j - (n - 1) / 2) * 13 + 4)
          .attr('text-anchor', 'end').style('font-weight', S.area === a.name ? '700' : '400').text(ln);
      });
      svg.append('text').attr('class', 'ts-t').attr('x', left + cw * sints.length + totW / 2).attr('y', y0 + rowH / 2 + 4)
        .attr('text-anchor', 'middle').text(a.n);
      sints.forEach((s, i) => {
        const v = cellN(a.name, s.name);
        const active = S.area === a.name && S.sint === s.name;
        const lab = a.name + ', ' + s.name + ': ' + v + (v === 1 ? ' caso' : ' casos');
        const rect = svg.append('rect').attr('class', 'ts-cell')
          .attr('x', left + cw * i + 1).attr('y', y0 + 1).attr('width', cw - 2).attr('height', rowH - 2).attr('rx', 5)
          .attr('tabindex', 0).attr('role', 'button').attr('aria-label', lab)
          .style('fill', v > 0 ? 'color-mix(in srgb, var(--accent) ' + Math.round(18 + 42 * v / maxN) + '%, var(--bg))' : 'var(--panel)')
          .style('stroke', active ? 'var(--fg)' : 'var(--line)').style('stroke-width', active ? 2 : 1);
        rect.on('click', () => toggleCell(a.name, s.name))
          .on('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleCell(a.name, s.name); } })
          .on('mousemove', (ev) => showTip(ev, a.name + ' · ' + s.name + ': ' + v + (v === 1 ? ' caso' : ' casos')))
          .on('mouseleave', () => tip.style('display', 'none'));
        svg.append('text').attr('x', left + cw * i + cw / 2).attr('y', y0 + rowH / 2 + 5).attr('text-anchor', 'middle')
          .attr('pointer-events', 'none').style('font-size', '14px').style('font-weight', '500')
          .style('fill', v > 0 ? 'var(--fg)' : 'var(--muted)').text(v);
      });
    });
    const yb = top + rowH * areas.length + 18;
    svg.append('text').attr('class', 'ts-t').attr('x', left - 8).attr('y', yb).attr('text-anchor', 'end').text('Total');
    sints.forEach((s, i) => {
      svg.append('text').attr('class', 'ts-t').attr('x', left + cw * i + cw / 2).attr('y', yb).attr('text-anchor', 'middle').text(s.n);
    });
  }

  /* ---------- Controles y lista ---------- */
  function buildSelects() {
    const sa = $('sel_area'), ss = $('sel_sint');
    sa.replaceChildren(new Option('Todas las áreas', ''), ...areas.map((a) => new Option(a.name, a.name)));
    ss.replaceChildren(new Option('Todos los síntomas', ''), ...sints.map((s) => new Option(s.name, s.name)));
    sa.addEventListener('change', () => { S.area = sa.value; update(); });
    ss.addEventListener('change', () => { S.sint = ss.value; update(); });
    let t;
    $('buscar').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => { S.q = e.target.value; update(); }, 150); });
    $('reset').addEventListener('click', () => { S.area = ''; S.sint = ''; S.q = ''; $('buscar').value = ''; update(); });
  }

  function renderList() {
    const el = $('lista');
    const rows = filtered();
    $('c_mostrados').textContent = rows.length;
    el.replaceChildren();
    if (!rows.length) { el.appendChild(mk('p', 'ts-empty', 'Ningún caso coincide con los filtros actuales.')); return; }
    rows.forEach((r) => {
      const a = mk('article', 'ts-case');
      const h = mk('div', 'ts-case-h');
      h.appendChild(mk('span', 'ts-id', r.id));
      h.appendChild(mk('h3', 'ts-case-t', r.problema));
      a.appendChild(h);
      const c = mk('div', 'ts-chips');
      c.appendChild(mk('span', 'ts-chip', r.area));
      c.appendChild(mk('span', 'ts-chip', r.sintoma));
      a.appendChild(c);
      a.appendChild(schem(r));
      a.appendChild(mk('p', 'ts-det', r.detalle));
      if (r.accion) {
        const p = mk('p', 'ts-act');
        p.appendChild(mk('b', null, 'Qué hacer: '));
        p.appendChild(mk('span', null, r.accion));
        a.appendChild(p);
      }
      if (r.enlace && String(r.enlace).indexOf('https://') === 0) {
        const l = mk('a', 'ts-more', 'Ver electroferogramas reales en la página original ↗');
        l.setAttribute('href', r.enlace); l.setAttribute('target', '_blank'); l.setAttribute('rel', 'noopener');
        a.appendChild(l);
      }
      el.appendChild(a);
    });
  }

  function renderChecklists() {
    const prac = $('prac'), osc = $('osc');
    prac.replaceChildren();
    D.buenas_practicas.forEach((r) => {
      const it = mk('div', 'ts-item');
      it.appendChild(mk('b', null, r.tema));
      it.appendChild(mk('span', null, r.detalle));
      prac.appendChild(it);
    });
    osc.replaceChildren();
    D.oscilacion.forEach((r) => {
      const it = mk('div', 'ts-item');
      it.appendChild(mk('span', 'ts-plain', r.causa));
      osc.appendChild(it);
    });
  }

  function link(src, url, title) {
    if (!url || String(url).indexOf('https://') !== 0) return null;
    const p = mk('div', 'ts-ref');
    const l = mk('a', null, title);
    l.setAttribute('href', url); l.setAttribute('target', '_blank'); l.setAttribute('rel', 'noopener');
    p.appendChild(document.createTextNode('Fuente: ')); p.appendChild(l);
    return p;
  }

  function renderFundamento() {
    const el = $('flujo');
    el.replaceChildren();
    (D.fundamento || []).slice().sort((a, b) => a.orden - b.orden).forEach((r) => {
      const n = casos.filter((c) => c.area === r.area).length;
      const s = mk('article', 'ts-step');
      const h = mk('div', 'ts-step-h');
      h.appendChild(mk('span', 'ts-step-n', r.orden <= 5 ? r.orden : '+'));
      const w = mk('div');
      w.appendChild(mk('div', 'ts-step-e', r.etapa));
      w.appendChild(mk('h3', 'ts-step-t', r.titulo));
      h.appendChild(w);
      s.appendChild(h);
      s.appendChild(mk('p', 'ts-grow', r.descripcion));
      const ref = link(null, r.fuente_url, r.fuente_titulo);
      if (ref) s.appendChild(ref);
      const b = mk('button', 'ts-go', 'Ver ' + n + (n === 1 ? ' caso' : ' casos') + ' de «' + r.area + '»');
      b.type = 'button';
      b.addEventListener('click', () => {
        S.area = r.area; S.sint = ''; S.q = ''; $('buscar').value = '';
        update();
        $('casos').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      s.appendChild(b);
      el.appendChild(s);
    });
  }

  function renderConceptos() {
    const el = $('conc');
    el.replaceChildren();
    (D.conceptos || []).slice().sort((a, b) => a.orden - b.orden).forEach((r) => {
      const c = mk('article', 'ts-card');
      c.appendChild(mk('div', 'ts-step-e', r.grupo));
      c.appendChild(mk('h3', 'ts-step-t', r.termino));
      const p = mk('p', 'ts-det', r.explicacion);
      p.style.margin = '6px 0';
      c.appendChild(p);
      const ref = link(null, r.fuente_url, r.fuente_titulo);
      if (ref) c.appendChild(ref);
      el.appendChild(c);
    });
  }

  function update() {
    $('sel_area').value = S.area;
    $('sel_sint').value = S.sint;
    renderHeat();
    renderList();
  }

  renderNumbers();
  buildSelects();
  renderChecklists();
  renderFundamento();
  renderConceptos();
  update();
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(renderHeat, 150); });
})();
