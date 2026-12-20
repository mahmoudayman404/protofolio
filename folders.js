/* Folder navigation for the portfolio: certificates + projects.
   Same visual language as the personal site. No invented content: the
   certificate folders are built from CONFIG.certificates, and project
   folders open the portfolio's own project modals. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- certificates ---------- */
  var CERT_FOLDERS = [
    { id: 'ai',   name: 'AI',           desc: 'Courses and certificates in AI, machine learning and the technical foundations behind them.' },
    { id: 'mkt',  name: 'Marketing',    desc: 'Marketing courses and team certificates.' },
    { id: 'comp', name: 'Competitions', desc: 'Programs and competitions I took part in.' }
  ];

  function certGroup(cat) {
    var c = String(cat || '').toUpperCase();
    if (c.indexOf('MARKETING') > -1) return 'mkt';
    if (c.indexOf('PROGRAMS') > -1 || c.indexOf('COMPET') > -1) return 'comp';
    if (c.indexOf('EVENT') > -1) return 'ev';
    return 'ai';
  }

  function buildCerts() {
    var host = $('#pf-cert-folders');
    if (!host || typeof CONFIG === 'undefined') return;
    var all = (CONFIG.certificates || []).filter(function (c) { return c && c.image; });
    var grid = document.createElement('div');
    grid.className = 'folder-grid';
    grid.id = 'pf-cert-grid';

    CERT_FOLDERS.forEach(function (f) {
      var items = all.filter(function (c) { return certGroup(c.category) === f.id; });
      var cover = items.length ? items[0].image : 'cairo-ict-01.jpg';
      var count = items.length
        ? items.length + ' certificate' + (items.length === 1 ? '' : 's')
        : 'Cairo ICT \u00b7 4 photos';
      var btn;
      btn = document.createElement('button');
      btn.type = 'button';
      btn.addEventListener('click', function () { toggle(f, btn, items, host); });
      btn.className = 'folder folder--cover';
      btn.setAttribute('data-folder', f.id);
      if (btn.tagName === 'BUTTON') {
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'pf-panel-' + f.id);
      }
      btn.innerHTML =
        '<span class="folder-cover"><img src="' + cover + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="folder-body"><b>' + f.name + '</b><small>' + count + '</small></span>';
      grid.appendChild(btn);
    });
    host.appendChild(grid);
  }

  function toggle(f, btn, items, host) {
    var open = btn.getAttribute('aria-expanded') === 'true';
    $$('.folder[aria-expanded="true"]', host).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    $$('.folder-panel', host).forEach(function (p) { p.remove(); });
    if (open) return;
    btn.setAttribute('aria-expanded', 'true');

    var panel = document.createElement('div');
    panel.className = 'folder-panel';
    panel.id = 'pf-panel-' + f.id;
    var head = document.createElement('div');
    head.className = 'folder-panel-head';
    head.innerHTML = '<h3>' + f.name + '</h3><p>' + f.desc + '</p>';
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'folder-close';
    close.textContent = 'Close';
    close.addEventListener('click', function () {
      btn.setAttribute('aria-expanded', 'false');
      panel.remove();
      btn.focus();
    });
    head.appendChild(close);
    panel.appendChild(head);

    if (!items.length) {
      var empty = document.createElement('p');
      empty.className = 'folder-empty';
      empty.textContent = 'Nothing in this folder yet.';
      panel.appendChild(empty);
    } else {
      var wrap = document.createElement('div');
      wrap.className = 'pf-certs';
      items.forEach(function (c, idx) {
        var a = document.createElement('button');
        a.type = 'button';
        a.className = 'pf-cert';
        a.setAttribute('data-i', String(idx));
        a.setAttribute('aria-label', 'View certificate' + (c.title ? ': ' + c.title : ''));
        var img = document.createElement('img');
        img.src = c.image;
        img.alt = c.title || 'Certificate';
        img.loading = 'lazy';
        var body = document.createElement('span');
        body.className = 'pf-cert-body';
        var b = document.createElement('b');
        b.textContent = c.title || 'Certificate';
        var small = document.createElement('small');
        small.textContent = 'View full size';
        body.appendChild(b); body.appendChild(small);
        a.appendChild(img); a.appendChild(body);
        wrap.appendChild(a);
      });
      wrap.addEventListener('click', function (e) {
        var b = e.target.closest('.pf-cert');
        if (!b) return;
        openCertGallery(items, parseInt(b.getAttribute('data-i'), 10) || 0);
      });
      panel.appendChild(wrap);
    }
    host.appendChild(panel);
  }

  /* ---------- certificate gallery (panel photos): arrows, keys, swipe ---------- */
  var gal = null;

  function galPaint() {
    if (!gal) return;
    var lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap');
    if (!lb || !img) return;
    var item = gal.list[gal.i];
    img.draggable = false;
    img.src = item.image;
    img.alt = item.title || 'Certificate';
    if (cap) cap.textContent = item.title || '';
    var many = gal.list.length > 1;
    var prev = $('#lbPrev'), next = $('#lbNext');
    if (prev) prev.hidden = !many;
    if (next) next.hidden = !many;
  }

  function galStep(n) {
    if (!gal) return;
    gal.i = (gal.i + n + gal.list.length) % gal.list.length;
    galPaint();
  }

  function openCertGallery(list, i) {
    var lb = $('#lightbox');
    if (!lb || !list.length) return;
    gal = { list: list, i: i || 0 };
    galPaint();
    if (!lb.open) lb.showModal();
  }

  (function wireGallery() {
    var lb = $('#lightbox');
    if (!lb) return;
    var prev = $('#lbPrev'), next = $('#lbNext');
    if (prev) prev.addEventListener('click', function (e) {
      if (!gal) return;
      e.preventDefault(); e.stopImmediatePropagation(); galStep(-1);
    }, true);
    if (next) next.addEventListener('click', function (e) {
      if (!gal) return;
      e.preventDefault(); e.stopImmediatePropagation(); galStep(1);
    }, true);
    lb.addEventListener('keydown', function (e) {
      if (!gal) return;
      if (e.key === 'ArrowRight') { e.stopImmediatePropagation(); galStep(1); }
      if (e.key === 'ArrowLeft') { e.stopImmediatePropagation(); galStep(-1); }
    }, true);
    var sx = null, sy = null;
    lb.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; }, true);
    lb.addEventListener('pointerup', function (e) {
      if (!gal || sx === null) { sx = null; sy = null; return; }
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null; sy = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        window.__galDragged = true;
        e.stopImmediatePropagation();
        galStep(dx < 0 ? 1 : -1);
      }
    }, true);
    lb.addEventListener('pointercancel', function () { sx = null; sy = null; }, true);
  })();

  /* ---------- projects ---------- */
  var PROJECTS = [
    { p: 'paris',    name: 'PARIS Gaming & Cafe',      teaser: 'A live Arabic website for a gaming cafe.', kind: 'site',  href: 'https://mahmoudayman404.github.io/paris-gaming-cafe/', cover: 'paris.jpg' },
    { p: 'platform', name: 'Mahmoud Ayman AI',         teaser: 'A learning platform for my school curriculum.', kind: 'site', href: 'https://mahmoud-ayman-ai.pages.dev/', cover: 'platform.jpg' },
    { p: 'yolo',     name: 'Microplastic Detection Device', teaser: 'A turtle-shaped device that finds microplastics with YOLOv11.', kind: 'video', cover: 'turtle-poster.jpg' },
    { p: 'bot',      name: 'Game Store Support Bot',   teaser: 'A Telegram support chatbot built as an n8n workflow.', kind: 'story', cover: 'game-over-telegram-workflow.png' },
    { p: 'exp',      name: 'ATM System',               teaser: 'A desktop banking simulation in Python.', kind: 'story', label: 'ATM' },
    { p: 'web',      name: 'Task Manager',             teaser: 'A small desktop task app built with KivyMD.', kind: 'story', label: 'TASKS' }
  ];

  function openProject(item) {
    if (item.kind === 'site' && item.href) { window.open(item.href, '_blank', 'noopener'); return; }
    var card = $('.proj[data-p="' + item.p + '"]');
    if (card) card.click();
  }

  function buildProjects() {
    var host = $('#pf-project-folders');
    if (!host) return;
    PROJECTS.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'folder';
      btn.setAttribute('data-project', item.p);
      btn.setAttribute('data-kind', item.kind);
      btn.setAttribute('aria-label', item.name + ' — ' + (item.kind === 'site' ? 'opens the live site' : item.kind === 'video' ? 'plays the video' : 'opens its story'));
      var cover = item.cover
        ? '<span class="folder-cover"><img src="' + item.cover + '" alt="" loading="lazy" decoding="async"></span>'
        : '<span class="folder-cover folder-cover--plain" aria-hidden="true"><span>' + (item.label || item.kind) + '</span></span>';
      btn.innerHTML = cover +
        '<span class="folder-body"><b>' + item.name + '</b><small>' + item.teaser + '</small></span>' +
        '<span class="folder-kind" aria-hidden="true">' + item.kind + '</span>';
      btn.addEventListener('click', function () { openProject(item); });
      host.appendChild(btn);
    });
  }

  function init() { buildCerts(); buildProjects(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
