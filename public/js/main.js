/* Interactions for the static copy.
   No third-party scripts, no tracking. State markup for tabs/chips comes from js/states.js. */
(function () {
  'use strict';
  var S = window.__STATES || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function replaceWith(el, html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    var fresh = t.content.firstElementChild;
    el.replaceWith(fresh);
    return fresh;
  }

  /* ---------- announcement banner ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.live-demo-banner__close');
    if (!b) return;
    var banner = b.closest('.live-demo-banner');
    if (banner) banner.remove();
  });

  /* ---------- header menus (click to open, click outside to close) ---------- */
  var CHEV_DOWN = 'M4.146 6.146a.5.5 0 0 1 .708 0L8 9.293l3.146-3.147a.5.5 0 0 1 .708.708l-3.5 3.5a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 0 1 0-.708';
  var CHEV_UP = 'M11.854 10.354a.5.5 0 0 1-.708 0L8 7.207l-3.146 3.147a.5.5 0 0 1-.708-.708l3.5-3.5a.5.5 0 0 1 .708 0l3.5 3.5a.5.5 0 0 1 0 .708';
  function menuName(a) { return (a.getAttribute('href') || '').replace('#nav-', ''); }
  function setChevron(a, up) {
    var path = a.querySelector('.nav-item__icon path');
    if (path) path.setAttribute('d', up ? CHEV_UP : CHEV_DOWN);
  }
  function closeMenus() {
    $$('header .navigation__submenu').forEach(function (m) { m.classList.add('is-5'); });
    $$('header a.nav-item__expandable').forEach(function (a) { a.classList.remove('nav-item__selected'); setChevron(a, false); });
  }
  closeMenus();
  document.addEventListener('click', function (e) {
    var a = e.target.closest('header a.nav-item__expandable');
    if (a) {
      e.preventDefault();
      var name = menuName(a);
      var menu = $('header .navigation__submenu_' + name);
      var wasOpen = menu && !menu.classList.contains('is-5');
      closeMenus();
      if (menu && !wasOpen) {
        menu.classList.remove('is-5');
        a.classList.add('nav-item__selected');
        setChevron(a, true);
      }
      return;
    }
    if (!e.target.closest('header')) closeMenus();
  });

  /* ---------- vertical accordion tabs ---------- */
  document.addEventListener('click', function (e) {
    var item = e.target.closest('.accordion__options .accordion__item');
    if (!item) return;
    var root = item.closest('.accordion');
    var items = $$('.accordion__options .accordion__item', root);
    var i = items.indexOf(item);
	document.querySelector(".accordion__item").classList.remove('accordion__item_active');
	  
	const itemTabs = document.querySelectorAll(".accordion__item");
	itemTabs.forEach((tab) => {
	  tab.classList.remove("accordion__item_active");
	});	  
	item.classList.add('accordion__item_active');
	  
	const itemTabContent = document.querySelectorAll(".accordion__slide");
	itemTabContent.forEach((tabContent) => {
	  
		if (tabContent.classList.contains("slide-"+i)) {
			tabContent.classList.add("active");
		} else {
			tabContent.classList.remove("active");
		}
	});
	  
    //if (i < 0 || !S.vtabs[i] || item.classList.contains('accordion__item_active')) return;
    //replaceWith(root, S.vtabs[i]);
  });

  /* ---------- carousel tabs ---------- */
  document.addEventListener('click', function (e) {
    var tab = e.target.closest('.b-carousel-tabs__tabs-item');
    if (!tab || !S.ctabs) return;
    var root = tab.closest('.b-carousel-tabs');
    var tabs = $$('.b-carousel-tabs__tabs-item', root);
    var i = tabs.indexOf(tab);
    if (i < 0 || !S.ctabs[i]) return;
    replaceWith(root, S.ctabs[i]);
  });

  /* ---------- "any type of content" / "any language" chips ---------- */
  function chipIndex(listEl) {
    var wraps = $$('.list-types_elem-wrap', listEl).filter(function (w) { return !w.querySelector('a'); });
    return wraps;
  }
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.constructor-img .list-types_elem-wrap');
    if (!chip || chip.querySelector('a')) return;
    var root = chip.closest('.constructor-img');
    var lists = $$('.part1-types', root);
    var which = lists.findIndex(function (l) { return l.contains(chip); });
    if (which < 0) return;
    var cur = lists.map(function (l) {
      var w = chipIndex(l);
      var a = w.findIndex(function (x) { return x.querySelector('.active'); });
      return a < 0 ? 0 : a;
    });
	  console.log('Clicked');
	  
    cur[which] = chipIndex(lists[which]).indexOf(chip);
    var html = S.ctor[cur[0] + '-' + cur[1]];
    if (html) replaceWith(root, html);
  });

  /* ---------- hero: AI coworkers console (ported from the live component's logic) ---------- */
  function initHero() {
    var i = $('.cascade');
    if (!i) return;
    var t = i.querySelector(':scope > svg');
    var s = $('.cworker--hub', i);
    var p = $('.cascade__row', i);
    var ie = $('.globe__nodes');
    var b = $('.console__count');
    var F = $('.logo-marquee__track');
    if (!t || !s || !p || !ie || !b) return;

    var txt = {
      deployingGlobally: 'Deploying globally', monitoringMarkets: 'Monitoring markets',
      syncingUpdateFallback: 'Syncing update', workingFallback: 'Working', doneFallback: 'Done'
    };
    var triggers = [
      { ing: 'Releasing new product', done: 'New product released' },
      { ing: 'Updating pricing', done: 'Pricing updated' },
      { ing: 'Launching new website', done: 'New website live' },
      { ing: 'Rolling out campaign', done: 'Campaign rolled out' },
      { ing: 'Publishing new course', done: 'New course published' }
    ];

    var x = $$('.cworker', p);
    var w = p.querySelector('.cworker[data-role="maintainer"]');
    var M = $$('.flare', ie).sort(function (r, o) { return parseFloat(r.style.left) - parseFloat(o.style.left); });
    var z = 128, u = [], W = [], j = [];

    function se() {
      z = z >= 9999 ? 128 : z + 1;
      b.textContent = String(z);
      b.classList.remove('is-tick'); void b.offsetWidth; b.classList.add('is-tick');
    }
    function P(ms, fn) { return setTimeout(fn, ms); }
    function y(ms, fn) { var c = P(ms, fn); j.push(c); return c; }
    function clearJ() { j.forEach(clearTimeout); j = []; }
    function v(el, text) { var c = el.querySelector('.cworker__status'); if (c) c.textContent = text; }

    function R() {
      var r = i.getBoundingClientRect();
      if (!r.width) return;
      var on = u.map(function (d) { return d.classList.contains('is-on'); });
      var done = u.map(function (d) { return d.classList.contains('is-done'); });
      t.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      t.innerHTML = '';
      u = []; W = [];
      function pt(el, side) {
        var m = el.getBoundingClientRect();
        return { x: m.left + m.width / 2 - r.left, y: (side === 'top' ? m.top : m.bottom) - r.top };
      }
      x.forEach(function (d, k) {
        var m = pt(s, 'bottom'), E = pt(d, 'top');
        var path = 'M' + m.x + ' ' + (m.y + 2) + ' C' + m.x + ' ' + (m.y + 24) + ', ' + E.x + ' ' + (E.y - 24) + ', ' + E.x + ' ' + (E.y - 2);
        var A = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        A.setAttribute('d', path);
        A.setAttribute('class', 'wire-base' + (on[k] ? ' is-on' : '') + (done[k] ? ' is-done' : ''));
        A.setAttribute('pathLength', '1');
        var D = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        D.setAttribute('d', path);
        D.setAttribute('class', 'wire-pulse');
        D.setAttribute('pathLength', '1');
        t.append(A, D);
        u.push(A); W.push(D);
      });
    }
    function pulse(r) {
      var o = W[r];
      if (o) { o.classList.remove('is-live'); o.getBoundingClientRect(); o.classList.add('is-live'); }
    }
    function reset() {
      clearJ();
      i.setAttribute('data-state', 'idle');
      [s].concat(x).forEach(function (r) {
        r.classList.remove('is-working', 'is-done', 'is-ambient', 'is-tick');
        r.classList.add('is-idle');
        var o = r.querySelector('.cworker__status');
        if (o) o.textContent = o.getAttribute('data-idle') || '';
      });
      u.forEach(function (r) { r.classList.remove('is-on', 'is-done'); });
      W.forEach(function (r) { r.classList.remove('is-live'); });
    }
    function fireFlares(gap) {
      M.forEach(function (o, c) {
        y(c * gap, function () {
          o.classList.remove('is-firing'); void o.offsetWidth; o.classList.add('is-firing');
          se();
        });
      });
      return M.length * gap;
    }
    function finish(trigger) {
      s.classList.remove('is-working'); s.classList.add('is-done');
      v(s, txt.deployingGlobally);
      i.setAttribute('data-state', 'deploying');
      var o = fireFlares(170);
      y(o + 1100, function () { i.setAttribute('data-state', 'done'); v(s, trigger.done); });
    }
    var n = 0;
    function run() {
      var r = triggers[n % triggers.length];
      n += 1;
      reset(); R();
      i.setAttribute('data-state', 'running');
      s.classList.remove('is-idle'); s.classList.add('is-working');
      v(s, r.ing);
      var left = x.length;
      x.forEach(function (l, d) {
        var k = 700 + d * 150;
        y(k, function () { pulse(d); if (u[d]) u[d].classList.add('is-on'); });
        y(k + 340, function () {
          l.classList.remove('is-idle', 'is-ambient');
          if (u[d]) u[d].classList.remove('is-done');
          l.classList.add('is-working');
          v(l, l.getAttribute('data-work') || txt.workingFallback);
        });
        var m = parseInt(l.getAttribute('data-ms'), 10) || 2000;
        y(k + 340 + m, function () {
          l.classList.remove('is-working'); l.classList.add('is-done');
          if (u[d]) u[d].classList.add('is-done');
          v(l, l.getAttribute('data-done') || txt.doneFallback);
          left -= 1;
          if (!left) y(350, function () { finish(r); });
        });
      });
    }

    // start from the idle state, exactly like a fresh page load
    b.textContent = '128';
    b.classList.remove('is-tick');
    M.forEach(function (f) { f.classList.remove('is-firing'); });
    reset();
    R();
    window.addEventListener('load', R);
    if (window.ResizeObserver) {
      new ResizeObserver(function () { window.requestAnimationFrame(R); }).observe(i);
    }
    P(1600, run);
    setInterval(function () { if (i.getAttribute('data-state') === 'done') run(); }, 11000);

    var all = [s].concat(x);
    function ambient() {
      if (i.getAttribute('data-state') === 'done') {
        if (w && !w.classList.contains('is-ambient')) {
          w.classList.remove('is-done'); w.classList.add('is-ambient'); v(w, txt.monitoringMarkets);
        }
        var r = all[Math.floor(Math.random() * all.length)];
        if (!r.classList.contains('is-tick')) {
          var o = r.querySelector('.cworker__status');
          var c = r === w ? txt.monitoringMarkets : (o && o.textContent) || '';
          r.classList.add('is-tick');
          if (o) o.textContent = r.getAttribute('data-tick') || txt.syncingUpdateFallback;
          var l = M[Math.floor(Math.random() * M.length)];
          l.classList.remove('is-firing'); void l.offsetWidth; l.classList.add('is-firing');
          se();
          P(2000, function () { r.classList.remove('is-tick'); if (o) o.textContent = c; });
        }
      }
      P(4800 + Math.random() * 3800, ambient);
    }
    P(3000, ambient);

    if (F) {
      var first = F.firstElementChild;
      if (first) {
        var setDur = function () {
          var wd = first.getBoundingClientRect().width;
          if (wd > 0) F.style.animationDuration = Math.max(15, wd / 32) + 's';
        };
        setDur();
        if (window.ResizeObserver) new ResizeObserver(setDur).observe(first);
      }
    }
  }

  /* ---------- integrations carousel (clone one item every 2s, class drives the slide) ---------- */
  function initIntegrations() {
    var list = $('.integrations-carousel__bottom-list');
    if (!list) return;
    var m = /bottom-list_(\d+)/.exec(list.className);
    var done = m ? parseInt(m[1], 10) : 0;
    // drop the clones that were already appended when the page was captured
    for (var k = 0; k < Math.max(0, done - 1); k++) { if (list.lastElementChild) list.lastElementChild.remove(); }
    var l = 0;
    list.className = 'integrations-carousel__bottom-list integrations-carousel__bottom-list_0';
    function tick() {
      var prev = l;
      l++;
      for (var n = prev; n < l; n++) {
        // (the first step in the original clones an empty anchor node, so items start at index 1)
        var src = n === 0 ? null : list.children[n - 1];
        if (src) list.appendChild(src.cloneNode(true));
      }
      list.className = 'integrations-carousel__bottom-list integrations-carousel__bottom-list_' + l;
      setTimeout(tick, 2000);
    }
    setTimeout(tick, 1000);
  }

  /* ---------- G2 slider (stacked cards, 1.7s cycle) ----------
     Same state machine as the live component. The cards are real, persistent elements: only their
     CSS classes change between steps, so the CSS transitions (slide left + fade, back cards fade in) play. */
  function initG2() {
    var list = $('.g2-slider__slides-list');
    if (!list) return;
    var slideT = $('.g2-slider__slide', list);
    var backT = $('.g2-slider__back', list);
    if (!slideT || !backT) return;
    var count = parseInt((/slides-list_(\d+)/.exec(list.className) || [0, 4])[1], 10) || 4;
    var mode = /slide_(dark|light)/.test(slideT.className) ? RegExp.$1 : 'dark';
    var k = Math.max(0, count - 2);
    var d = 0, f = 0, r = 'none', b = [];
    for (var q = 0; q < k; q++) b.push(0);
    var slideTpl = slideT.cloneNode(false), backTpl = backT.cloneNode(false);
    var pics = (S.g2 || []);

    function picture(i) {
      var src = pics[i];
      if (!src) return '';
      return '<div class="g2-slider__img" data-v-d14c9631="" data-v-deb95b73=""><picture fetchpriority="auto" class="is-picture">' +
        '<source class="source" srcset="' + src + '" media="(max-width: 768px)">' +
        '<img width="" height="" src="' + src + '" decoding="async" loading="lazy" alt="Main page  - Smartcat " class="is-picture-img"></picture></div>';
    }
    function previewIndex() { return r === 'none' ? (d + 1) % count : f; }
    function curClass() { return 'g2-slider__slide g2-slider__slide_' + mode + ' ' + (r === 'none' ? 'front-current-rest' : 'slide-leave-active slide-leave-to'); }
    function prevClass() { return 'g2-slider__slide g2-slider__slide_' + mode + ' ' + (r === 'active' ? 'slide-enter-active slide-enter-to' : 'front-preview-rest'); }
    function backClass(l, jx) {
      var w = b[l], pre = 'slide-back-' + l + '-';
      if (r === 'none') return jx === w ? pre + 'enter-to' : 'slide-idle';
      if (jx === w) return pre + 'leave-active ' + pre + 'leave-to';
      return r === 'from' ? pre + 'enter-from' : pre + 'enter-active ' + pre + 'enter-to';
    }
    function backName(l, jx) { return 'g2-slider__back g2-slider__back_' + l + ' g2-slider__back_' + mode + ' ' + backClass(l, jx); }

    var cur, prev, backs = [];
    function makeSlide(i, cls) { var e = slideTpl.cloneNode(false); e.className = cls; e.innerHTML = picture(i); return e; }

    // first paint (state "none", slide 0, preview = slide 1)
    list.textContent = '';
    cur = makeSlide(d, curClass());
    prev = makeSlide(previewIndex(), prevClass());
    list.append(cur, prev);
    for (var l = 0; l < k; l++) {
      backs[l] = [];
      for (var jx = 0; jx < 2; jx++) {
        var e = backTpl.cloneNode(false);
        e.className = backName(l, jx);
        list.append(e);
        backs[l][jx] = e;
      }
    }

    // update classes on the SAME elements (this is what lets the CSS transitions run)
    function update() {
      cur.className = curClass();
      prev.className = prevClass();
      for (var l2 = 0; l2 < k; l2++) for (var j2 = 0; j2 < 2; j2++) backs[l2][j2].className = backName(l2, j2);
    }
    // like Vue's keyed children: after a full step the front cards are brand-new elements
    function remountFront() {
      var nc = makeSlide(d, curClass()), np = makeSlide(previewIndex(), prevClass());
      cur.remove(); prev.remove();
      list.insertBefore(np, list.firstChild);
      list.insertBefore(nc, list.firstChild);
      cur = nc; prev = np;
    }

    function run() {
      f = (d + 1) % count;
      r = 'from'; update();
      requestAnimationFrame(function () { requestAnimationFrame(function () { r = 'active'; update(); }); });
      setTimeout(function () {
        d = f; r = 'none';
        for (var l3 = 0; l3 < k; l3++) b[l3] = 1 - b[l3];
        remountFront();
        update();
      }, 1400);
    }
    (function loop() { setTimeout(function () { run(); loop(); }, 1700); })();
  }

  /* ---------- bottom-right video popup ----------
     Starts as just the "Book a demo" button. After ~330px of scrolling the video part appears (and stays).
     Sound button / click on the video toggle sound. The down arrow removes the video part for good
     (only the "Book a demo" button is left), exactly like the live site. */
  var ICON_MUTED = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g opacity=\"0.5\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.383 3.07612C9.56569 3.15186 9.72181 3.28007 9.83163 3.44454C9.94146 3.60901 10 3.80235 10 4.00012V16.0001C9.99996 16.1979 9.94129 16.3912 9.8314 16.5556C9.72152 16.72 9.56535 16.8481 9.38265 16.9238C9.19995 16.9995 8.99892 17.0193 8.80497 16.9807C8.61102 16.9421 8.43285 16.8469 8.293 16.7071L4.586 13.0001H2C1.73478 13.0001 1.48043 12.8948 1.29289 12.7072C1.10536 12.5197 1 12.2653 1 12.0001V8.00012C1 7.7349 1.10536 7.48055 1.29289 7.29301C1.48043 7.10547 1.73478 7.00012 2 7.00012H4.586L8.293 3.29312C8.43285 3.15318 8.61105 3.05787 8.80508 3.01925C8.9991 2.98062 9.20023 3.00041 9.383 3.07612Z\" fill=\"white\"></path><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12.2929 6.29301C12.6834 5.90248 13.3166 5.90248 13.7071 6.29301L15.5 8.0859L17.2929 6.29301C17.6834 5.90248 18.3166 5.90248 18.7071 6.29301C19.0976 6.68353 19.0976 7.3167 18.7071 7.70722L16.9142 9.50012L18.7071 11.293C19.0976 11.6835 19.0976 12.3167 18.7071 12.7072C18.3166 13.0977 17.6834 13.0977 17.2929 12.7072L15.5 10.9143L13.7071 12.7072C13.3166 13.0977 12.6834 13.0977 12.2929 12.7072C11.9024 12.3167 11.9024 11.6835 12.2929 11.293L14.0858 9.50012L12.2929 7.70722C11.9024 7.3167 11.9024 6.68353 12.2929 6.29301Z\" fill=\"white\"></path></g></svg>";
  var ICON_UNMUTED = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path opacity=\"0.5\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.383 3.07602C9.56569 3.15176 9.72181 3.27997 9.83163 3.44444C9.94146 3.60891 10 3.80225 10 4.00002V16C9.99996 16.1978 9.94129 16.3911 9.8314 16.5555C9.72152 16.7199 9.56535 16.848 9.38265 16.9237C9.19995 16.9994 8.99892 17.0192 8.80497 16.9806C8.61102 16.942 8.43285 16.8468 8.293 16.707L4.586 13H2C1.73478 13 1.48043 12.8947 1.29289 12.7071C1.10536 12.5196 1 12.2652 1 12V8.00002C1 7.7348 1.10536 7.48045 1.29289 7.29291C1.48043 7.10537 1.73478 7.00002 2 7.00002H4.586L8.293 3.29302C8.43285 3.15308 8.61105 3.05778 8.80508 3.01915C8.9991 2.98052 9.20023 3.00031 9.383 3.07602ZM14.657 2.92902C14.8445 2.74155 15.0988 2.63623 15.364 2.63623C15.6292 2.63623 15.8835 2.74155 16.071 2.92902C17.0008 3.85667 17.7382 4.95887 18.2409 6.17233C18.7435 7.38578 19.0015 8.68658 19 10C19.0015 11.3135 18.7435 12.6143 18.2409 13.8277C17.7382 15.0412 17.0008 16.1434 16.071 17.071C15.8824 17.2532 15.6298 17.354 15.3676 17.3517C15.1054 17.3494 14.8546 17.2442 14.6692 17.0588C14.4838 16.8734 14.3786 16.6226 14.3763 16.3604C14.374 16.0982 14.4748 15.8456 14.657 15.657C15.4011 14.9151 15.9912 14.0333 16.3933 13.0625C16.7955 12.0916 17.0016 11.0508 17 10C17.0017 8.94918 16.7955 7.90839 16.3934 6.93754C15.9913 5.96668 15.4012 5.08493 14.657 4.34302C14.4695 4.15549 14.3642 3.90118 14.3642 3.63602C14.3642 3.37085 14.4695 3.11654 14.657 2.92902ZM11.828 5.75702C11.9209 5.66404 12.0312 5.59028 12.1526 5.53996C12.274 5.48963 12.4041 5.46373 12.5355 5.46373C12.6669 5.46373 12.797 5.48963 12.9184 5.53996C13.0398 5.59028 13.1501 5.66404 13.243 5.75702C13.8009 6.31368 14.2433 6.97508 14.5448 7.70323C14.8463 8.43137 15.001 9.21191 15 10C15.001 10.7881 14.8463 11.5686 14.5447 12.2968C14.2432 13.0249 13.8008 13.6863 13.243 14.243C13.0554 14.4307 12.8009 14.5361 12.5355 14.5361C12.2701 14.5361 12.0156 14.4307 11.828 14.243C11.6404 14.0554 11.5349 13.8009 11.5349 13.5355C11.5349 13.2702 11.6404 13.0157 11.828 12.828C12.2002 12.4572 12.4953 12.0164 12.6965 11.5311C12.8976 11.0457 13.0008 10.5254 13 10C13.0008 9.47463 12.8977 8.95428 12.6965 8.46893C12.4954 7.98357 12.2002 7.54281 11.828 7.17202C11.735 7.07914 11.6613 6.96885 11.6109 6.84746C11.5606 6.72606 11.5347 6.59593 11.5347 6.46452C11.5347 6.3331 11.5606 6.20297 11.6109 6.08158C11.6613 5.96018 11.735 5.84989 11.828 5.75702Z\" fill=\"white\"></path></svg>";
  function initPopup() {
    var modal = $('.modal-popup');
    if (!modal) return;
    var content = $('.modal-popup__content', modal);
    if (!content) return;
    var video = $('video', content);
    var soundBtn = $$('.p-video-player__header button', content)[0];
    var minBtn = $$('.p-video-player__header button', content)[1];
    var seekCur = $('.p-video-player__seekbar-current', content);
    var seekWrap = $('.p-video-player__seekbar-wrap', content);
    var stop = $('.p-video-player__stopplay', content);
    var shown = false, minimized = false;

    content.remove(); // fresh page: only the "Book a demo" button

    function paintSound() {
      if (soundBtn && video) soundBtn.innerHTML = video.muted ? ICON_MUTED : ICON_UNMUTED;
    }
    function toggleSound() {
      if (!video) return;
      video.muted = !video.muted;
      if (!video.muted) video.volume = 1;
      paintSound();
    }
    function show() {
      if (shown || minimized) return;
      shown = true;
      modal.insertBefore(content, modal.firstChild);
      if (video) {
        video.muted = true;
        paintSound();
        var pr = video.play();
        if (pr && pr.catch) pr.catch(function () {});
      }
    }
    function onScroll() { if (window.scrollY > 330) show(); }

    if (soundBtn) soundBtn.addEventListener('click', function (e) { e.preventDefault(); toggleSound(); });
    if (stop) stop.addEventListener('click', toggleSound);
    if (minBtn) minBtn.addEventListener('click', function (e) {
      e.preventDefault();
      minimized = true;
      if (video) video.pause();
      content.remove();
    });
    if (video && seekCur) {
      video.addEventListener('timeupdate', function () {
        if (video.duration) seekCur.setAttribute('style', 'transform: scaleX(' + (video.currentTime / video.duration) + ');');
      });
    }
    if (video && seekWrap) {
      seekWrap.addEventListener('click', function (e) {
        var r = seekWrap.getBoundingClientRect();
        if (video.duration) video.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * video.duration;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function boot() {
    initHero();
    initIntegrations();
    initG2();
    initPopup();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
