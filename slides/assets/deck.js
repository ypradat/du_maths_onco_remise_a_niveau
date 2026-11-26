/* Moteur de slides minimal, sans dépendance.
   Navigation, fragments, sommaire latéral, notes, vue présentateur, dessin, tableau blanc, écran noir.
   Raccourcis : touche « ? » pendant la présentation. */
(() => {
  const W = 1600, H = 900;
  const deck = document.querySelector('.deck');
  const slides = [...deck.querySelectorAll(':scope > section.slide')];
  const N = slides.length;
  const blockName = deck.dataset.block || '';
  const isPresenter = location.hash.startsWith('#presenter');
  const listeners = {};
  let idx = 0, frag = 0;
  let presenterWin = null;

  /* Étapes d'apparition d'une slide. Par défaut, chaque .fragment est une étape, dans l'ordre du document.
     Avec data-step="k", on fixe l'ordre : les éléments de même k apparaissent ensemble, par k croissant.
     Si une slide utilise data-step, le donner à tous ses fragments (sinon un fragment sans data-step prend son rang dans le document). */
  function fragmentSteps(s) {
    const els = [...s.querySelectorAll('.fragment')];
    if (!els.some(e => e.dataset.step !== undefined)) return els.map(e => [e]);
    const groups = new Map();
    els.forEach((e, i) => {
      const k = e.dataset.step !== undefined ? +e.dataset.step : i + 1;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e);
    });
    return [...groups.keys()].sort((x, y) => x - y).map(k => groups.get(k));
  }

  /* ---------- Préparation des slides : parties, pieds de page, fragments ---------- */
  let section = '', sectionNum = '';
  const meta = slides.map((s, i) => {
    // Une partie commence à chaque intercalaire, ou à toute slide qui porte data-section
    if (s.classList.contains('divider') || s.dataset.section) {
      section = s.dataset.section || s.querySelector('h2')?.textContent.trim() || '';
      sectionNum = s.querySelector('.bignum')?.textContent.trim() || '';
    }
    if (s.classList.contains('title')) { section = ''; sectionNum = ''; }
    const raw = s.dataset.title || s.querySelector('h1, h2')?.textContent || `Slide ${i + 1}`;
    const title = raw.replace(/\$/g, '').replace(/\s+/g, ' ').trim();
    if (!s.classList.contains('title')) {
      const foot = document.createElement('div');
      foot.className = 'chrome';
      foot.innerHTML = `<span class="where"><b>${blockName}</b>${section ? ' · ' + section : ''}</span><span class="num">${i + 1} / ${N}</span>`;
      s.appendChild(foot);
    }
    if (s.classList.contains('board') || s.classList.contains('lab')) {
      const k = document.createElement('div');
      k.className = 'kind';
      k.textContent = s.classList.contains('board') ? 'Au tableau' : 'Atelier notebook';
      s.prepend(k);
    }
    return { title, section, sectionNum, frags: fragmentSteps(s) };
  });

  /* ---------- Habillage ---------- */
  const progress = add(deck, 'div', 'progress');
  const navbtns = add(deck, 'div', 'navbtns');
  navbtns.innerHTML = '<button type="button" aria-label="Slide précédente">‹</button><button type="button" aria-label="Slide suivante">›</button>';
  navbtns.children[0].addEventListener('click', () => prev());
  navbtns.children[1].addEventListener('click', () => next());

  const whiteboard = add(deck, 'div', 'whiteboard paper-grid');
  whiteboard.innerHTML = '<span class="wb-label">Tableau blanc · W pour revenir</span>';
  const ink = svgEl('svg', { class: 'ink', viewBox: `0 0 ${W} ${H}` });
  deck.appendChild(ink);
  const blackout = add(deck, 'div', 'blackout');
  const inkStatus = add(deck, 'div', 'ink-status');
  inkStatus.textContent = 'Dessin · D pour arrêter · C pour effacer';

  // no-math : MathJax ne doit pas retraiter ces panneaux (titres et notes copiés)
  const notesDrawer = add(document.body, 'div', 'overlay-panel notes-drawer no-math');
  const help = add(document.body, 'div', 'overlay-panel help no-math');
  help.innerHTML = `<h4>Raccourcis</h4><dl>
    <dt>→ ␣ PgDn</dt><dd>suivant (fragment ou slide)</dd>
    <dt>← PgUp</dt><dd>précédent</dd>
    <dt>Début / Fin</dt><dd>première / dernière slide</dd>
    <dt>O</dt><dd>sommaire latéral (ou l'onglet à gauche)</dd>
    <dt>N</dt><dd>notes de l'enseignant</dd>
    <dt>P</dt><dd>vue présentateur (nouvelle fenêtre)</dd>
    <dt>D</dt><dd>dessiner sur la slide · C efface</dd>
    <dt>W</dt><dd>tableau blanc quadrillé</dd>
    <dt>B</dt><dd>écran noir</dd>
    <dt>F</dt><dd>plein écran</dd>
    <dt>Échap</dt><dd>fermer les panneaux</dd></dl>`;

  /* ---------- Sommaire latéral : onglet à gauche, la scène se décale quand il est ouvert ---------- */
  const SIDEBAR_W = 330;
  const sidebar = add(document.body, 'aside', 'sidebar no-math');
  const sidebarTab = add(document.body, 'button', 'sidebar-tab');
  sidebarTab.type = 'button';
  sidebarTab.textContent = 'Sommaire';
  sidebarTab.setAttribute('aria-label', 'Ouvrir le sommaire');
  {
    let html = `<header><b>${blockName || 'Sommaire'}</b><button type="button" class="close" aria-label="Fermer le sommaire">×</button></header><nav>`;
    let cur = null;
    meta.forEach((m, i) => {
      const sec = m.section || 'Introduction';
      if (sec !== cur) { html += `<h4>${m.sectionNum ? m.sectionNum + ' · ' : ''}${sec}</h4>`; cur = sec; }
      html += `<button type="button" data-go="${i}"><span>${i + 1}</span>${m.title}</button>`;
    });
    sidebar.innerHTML = html + '</nav>';
    sidebar.addEventListener('click', e => {
      const b = e.target.closest('[data-go]');
      if (b) go(+b.dataset.go, 0);
      if (e.target.closest('.close')) setSidebar(false);
    });
    sidebarTab.addEventListener('click', () => setSidebar(true));
  }
  function sidebarOpen() { return document.body.classList.contains('toc-open'); }
  function setSidebar(on) {
    document.body.classList.toggle('toc-open', on);
    try { localStorage.setItem('deck-toc-open', on ? '1' : '0'); } catch (e) { /* stockage indisponible */ }
    fit();
    if (on) sidebar.querySelector('.current')?.scrollIntoView({ block: 'center' });
  }

  /* ---------- Navigation ---------- */
  function go(i, f = 0, opts = {}) {
    i = Math.max(0, Math.min(N - 1, i));
    const changed = i !== idx || !slides[i].classList.contains('active');
    if (changed) {
      const old = slides[idx];
      if (old.classList.contains('active')) { old.classList.remove('active'); emit(old, 'leave'); }
    }
    idx = i;
    const fr = meta[i].frags;
    frag = f === 'end' ? fr.length : Math.max(0, Math.min(fr.length, f));
    fr.forEach((step, k) => step.forEach(el => el.classList.toggle('visible', k < frag)));
    if (changed) {
      slides[i].classList.add('active');
      emit(slides[i], 'enter');
    }
    emit(slides[i], 'fragment', { frag });
    progress.style.width = `${((i + 1) / N) * 100}%`;
    renderInk();
    renderNotes();
    sidebar.querySelectorAll('[data-go]').forEach(b => {
      const on = +b.dataset.go === i;
      b.classList.toggle('current', on);
      if (on && sidebarOpen()) b.scrollIntoView({ block: 'nearest' });
    });
    if (!isPresenter && history.replaceState) history.replaceState(null, '', `#${i + 1}`);
    if (isPresenter) renderPresenter();
    if (!opts.silent) sync();
  }
  function next() {
    if (frag < meta[idx].frags.length) go(idx, frag + 1);
    else if (idx < N - 1) go(idx + 1, 0);
  }
  function prev() {
    if (frag > 0) go(idx, frag - 1);
    else if (idx > 0) go(idx - 1, 'end');
  }

  function emit(slide, type, detail = {}) {
    slide.dispatchEvent(new CustomEvent('deck:' + type, { detail: { idx: slides.indexOf(slide), ...detail } }));
    (listeners[type] || []).forEach(fn => fn(slide, detail));
  }

  /* ---------- Mise à l'échelle ---------- */
  function fit() {
    if (isPresenter) return layoutPresenter();
    // Le sommaire ouvert pousse la scène vers la droite (sur grand écran) au lieu de la masquer
    const side = sidebarOpen() && innerWidth >= 900 ? SIDEBAR_W : 0;
    const availW = innerWidth - side;
    const s = Math.min(availW / W, innerHeight / H);
    deck.style.left = `${side + availW / 2}px`;
    deck.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  addEventListener('resize', fit);

  /* ---------- Clavier ---------- */
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
    if (typing && !['PageUp', 'PageDown', 'Escape'].includes(k)) return;
    const onButton = e.target.closest?.('button');
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': next(); break;
      case ' ': if (onButton) return; e.shiftKey ? prev() : next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': prev(); break;
      case 'Home': go(0, 0); break;
      case 'End': go(N - 1, 'end'); break;
      case 'o': case 'O': setSidebar(!sidebarOpen()); break;
      case 'n': case 'N': toggle(notesDrawer); break;
      case '?': toggle(help); break;
      case 'p': case 'P': openPresenter(); break;
      case 'd': case 'D': setDraw(!drawing); break;
      case 'c': case 'C': clearInk(); break;
      case 'w': case 'W': setWhiteboard(!whiteboard.classList.contains('on')); break;
      case 'b': case 'B': case '.': blackout.classList.toggle('on'); break;
      case 'f': case 'F': document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.().catch(() => {}); break;
      case 'Escape':
        [notesDrawer, help].forEach(p => toggle(p, false));
        if (sidebarOpen() && innerWidth < 900) setSidebar(false);
        blackout.classList.remove('on'); setDraw(false);
        if (typing) e.target.blur();
        break;
      default: return;
    }
    e.preventDefault();
  });
  // Après un clic souris sur un curseur ou un bouton, rendre les flèches à la navigation
  document.addEventListener('pointerup', e => {
    const t = e.target.closest?.('input[type="range"], button, select');
    if (t) setTimeout(() => t.blur(), 0);
  });

  // Balayage tactile (hors éléments interactifs)
  let touchX = null;
  deck.addEventListener('touchstart', e => {
    if (drawing || e.target.closest('input, button, svg.plot, .click-reveal, select')) { touchX = null; return; }
    touchX = e.touches[0].clientX;
  }, { passive: true });
  deck.addEventListener('touchend', e => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) dx < 0 ? next() : prev();
    touchX = null;
  });

  function toggle(panel, force) {
    const on = force ?? !panel.classList.contains('on');
    panel.classList.toggle('on', on);
  }

  /* ---------- Notes ---------- */
  function notesHTML(i) {
    const n = slides[i].querySelector('aside.notes');
    return n ? n.innerHTML : '<p><em>Pas de notes pour cette slide.</em></p>';
  }
  function renderNotes() {
    notesDrawer.innerHTML = `<h4>Notes · slide ${idx + 1} / ${N} · ${meta[idx].title}</h4>${notesHTML(idx)}`;
  }

  /* ---------- Dessin à main levée (sur la slide ou le tableau blanc) ---------- */
  const strokes = new Map();   // clé : n° de slide ou 'wb' -> liste de chemins
  let drawing = false, current = null;
  const inkKey = () => whiteboard.classList.contains('on') ? 'wb' : idx;
  function setDraw(on) {
    drawing = on;
    ink.classList.toggle('on', on);
    inkStatus.classList.toggle('on', on);
  }
  function setWhiteboard(on) {
    whiteboard.classList.toggle('on', on);
    setDraw(on);
    renderInk();
  }
  function renderInk() {
    ink.innerHTML = '';
    (strokes.get(inkKey()) || []).forEach(d => svgEl('path', { d, stroke: 'var(--red)' }, ink));
  }
  function clearInk() { strokes.delete(inkKey()); renderInk(); }
  function inkPoint(e) {
    const r = ink.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width * W).toFixed(1), ((e.clientY - r.top) / r.height * H).toFixed(1)];
  }
  ink.addEventListener('pointerdown', e => {
    if (!drawing) return;
    ink.setPointerCapture(e.pointerId);
    const [x, y] = inkPoint(e);
    current = { d: `M${x} ${y}`, el: svgEl('path', { d: `M${x} ${y}`, stroke: 'var(--red)' }, ink) };
  });
  ink.addEventListener('pointermove', e => {
    if (!current) return;
    const [x, y] = inkPoint(e);
    current.d += ` L${x} ${y}`;
    current.el.setAttribute('d', current.d);
  });
  const endStroke = () => {
    if (!current) return;
    const key = inkKey();
    if (!strokes.has(key)) strokes.set(key, []);
    strokes.get(key).push(current.d);
    current = null;
  };
  ink.addEventListener('pointerup', endStroke);
  ink.addEventListener('pointercancel', endStroke);

  /* ---------- Vue présentateur : fenêtre séparée synchronisée par postMessage ---------- */
  function openPresenter() {
    if (isPresenter) return;
    const url = location.href.split('#')[0] + '#presenter';
    presenterWin = window.open(url, 'presenter', 'width=1400,height=850');
    if (!presenterWin) alertOnce('La vue présentateur a été bloquée par le navigateur (fenêtres pop-up).');
  }
  function sync() {
    const msg = { type: 'deck-state', idx, frag };
    if (presenterWin && !presenterWin.closed) presenterWin.postMessage(msg, '*');
    if (isPresenter && window.opener) window.opener.postMessage({ type: 'deck-go', idx, frag }, '*');
  }
  addEventListener('message', e => {
    const d = e.data || {};
    if (!isPresenter && d.type === 'deck-go' && e.source === presenterWin) go(d.idx, d.frag, { silent: true });
    if (!isPresenter && d.type === 'deck-hello' && e.source === presenterWin) sync();
    if (isPresenter && d.type === 'deck-state' && e.source === window.opener) go(d.idx, d.frag, { silent: true });
  });

  let pui = null, startTime = Date.now();
  function setupPresenter() {
    document.body.classList.add('presenter');
    document.title = 'Présentateur · ' + document.title;
    pui = add(document.body, 'div', 'presenter-ui');
    pui.innerHTML = `<div class="next-label">Suivant</div><div class="next"></div><div class="pnotes"></div>
      <div class="clock"><span><small>Écoulé</small> <b class="elapsed">0:00</b></span><span><small>Heure</small> <b class="now"></b></span><button type="button" class="reset">Remettre à zéro</button></div>`;
    pui.querySelector('.reset').addEventListener('click', () => { startTime = Date.now(); tick(); });
    setInterval(tick, 1000); tick();
    if (window.opener) window.opener.postMessage({ type: 'deck-hello' }, '*');
  }
  function tick() {
    if (!pui) return;
    const s = Math.floor((Date.now() - startTime) / 1000);
    pui.querySelector('.elapsed').textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    pui.querySelector('.now').textContent = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  }
  function layoutPresenter() {
    if (!pui) return;
    const gap = 24, vw = innerWidth, vh = innerHeight;
    const mainW = (vw - 3 * gap) * 0.62;
    const s1 = Math.min(mainW / W, (vh - 2 * gap - 60) / H);
    deck.style.transform = `scale(${s1})`;
    const sideW = vw - 3 * gap - W * s1;
    const s2 = Math.min(sideW / W, (vh * 0.4) / H);
    const nxt = pui.querySelector('.next');
    nxt.style.transform = `scale(${s2})`;
    pui.querySelector('.next-label').style.top = `${gap + H * s2 + 8}px`;
    const notes = pui.querySelector('.pnotes');
    notes.style.width = `${sideW}px`;
    notes.style.top = `${gap + H * s2 + 36}px`;
  }
  function renderPresenter() {
    if (!pui) return;
    const nxt = pui.querySelector('.next');
    nxt.innerHTML = '';
    if (idx < N - 1) {
      const clone = slides[idx + 1].cloneNode(true);
      clone.classList.add('active');
      clone.removeAttribute('id');
      nxt.appendChild(clone);
    }
    pui.querySelector('.pnotes').innerHTML = `<p class="tiny muted">Slide ${idx + 1} / ${N} · fragment ${frag} / ${meta[idx].frags.length}</p>${notesHTML(idx)}`;
    layoutPresenter();
  }

  /* ---------- Utilitaires ---------- */
  function add(parent, tag, cls) { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; }
  function svgEl(tag, attrs, parent) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'stroke' || k === 'fill') e.style.setProperty(k, v); else e.setAttribute(k, v);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  let alerted = false;
  function alertOnce(msg) {
    if (alerted) return; alerted = true;
    notesDrawer.innerHTML = `<h4>Information</h4><p>${msg}</p>`; toggle(notesDrawer, true);
  }

  /* ---------- Composant générique : élément révélé au clic (.click-reveal → .revealed) ---------- */
  deck.addEventListener('click', e => {
    const r = e.target.closest('.click-reveal');
    if (r) r.classList.toggle('revealed');
  });
  deck.querySelectorAll('.click-reveal').forEach(r => { r.tabIndex = 0; r.setAttribute('role', 'button'); });
  deck.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('.click-reveal')) e.target.classList.toggle('revealed');
  });

  /* ---------- API publique pour les démos ---------- */
  window.Deck = {
    go, next, prev, slides,
    steps: i => meta[i].frags.length,
    get index() { return idx; },
    on(type, fn) { (listeners[type] ||= []).push(fn); },
    /* Lance une démo si son élément existe ; une démo en erreur n'empêche pas les autres de tourner */
    demo(selector, init) {
      const el = document.querySelector(selector);
      if (!el) return;
      try { init(el); } catch (e) { console.error(`Démo ${selector} :`, e); }
    },
    /* Appelle enter/leave quand la slide qui contient el devient active ou ne l'est plus */
    lifecycle(el, { enter, leave } = {}) {
      const s = el.closest('.slide');
      if (enter) s.addEventListener('deck:enter', enter);
      if (leave) s.addEventListener('deck:leave', leave);
      if (enter && s.classList.contains('active')) requestAnimationFrame(enter);
    },
  };

  /* ---------- Démarrage ---------- */
  if (isPresenter) { setupPresenter(); sidebar.remove(); sidebarTab.remove(); }
  else {
    let open = false;
    try { open = localStorage.getItem('deck-toc-open') === '1'; } catch (e) { /* stockage indisponible */ }
    document.body.classList.toggle('toc-open', open);
  }
  const start = parseInt(location.hash.slice(1), 10);
  fit();
  go(Number.isFinite(start) ? start - 1 : 0, 0, { silent: true });
  addEventListener('hashchange', () => {
    const n = parseInt(location.hash.slice(1), 10);
    if (Number.isFinite(n) && n - 1 !== idx) go(n - 1, 0);
  });
  // Les polices chargées peuvent modifier la mise en page : recalcule l'échelle
  document.fonts?.ready.then(fit);
})();
