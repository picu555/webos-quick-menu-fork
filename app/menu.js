(function () {
  var cfg = window.MENU_CONFIG, fromTv = window.MENU_TV || {}, HOME = 'com.webos.app.home', SLIDE = 120, SLIDE_OUT = 100, HOLD = 600, MAX_PINS = 3;
  var KEY = { LEFT: 37, UP: 38, RIGHT: 39, DOWN: 40, OK: 13, BACK: 461, ESC: 27 };
  var $ = function (q) { return document.querySelector(q); };

  function icon(paths) {
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
  }
  var SCREEN = '<rect x="3" y="4.5" width="18" height="12.5" rx="2.5"/><path d="M9 20.5h6';
  var ICON = {
    sync: icon('<circle cx="12" cy="12" r="2.200"/><path d="M12 4.500a7.500 7.500 0 017.300 9M17 17.600A7.500 7.500 0 015 14.700M4.700 10.500A7.500 7.500 0 018.500 5.400"/>'),
    unlink: icon('<path d="M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1M4 4l16 16"/>'),
    lights: icon('<path d="M9.2 17.5h5.6M10.2 20.5h3.6M9.2 17.5c0-1.7-.5-2.500-1.300-3.200a5.900 5.900 0 118.200 0c-.8.7-1.300 1.500-1.300 3.200"/>'),
    backlight: icon('<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"/>'),
    picture: icon('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 16.5l4.7-4.4 3.6 3.3 3.4-3 5.3 4.6"/><circle cx="15.5" cy="9" r="1.2"/>'),
    sound: icon('<path d="M4 9.5v5h3.2L12 18.5v-13L7.2 9.5zM15.5 9.2a4 4 0 010 5.6M18 6.7a7.5 7.5 0 010 10.6"/>'),
    screenOff: icon(SCREEN + 'M9.8 8.5l4.4 4.5M14.2 8.5L9.8 13"/>'),
    sleepTimer: icon('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5v-4M9.5 2.5h5M12 2.5V6M18.2 6.8l1.3-1.3"/>'),
    gear: icon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-2.8 1.17V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-2.9-1.08l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 002.8 1.17l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9c.26.6.85 1 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>'),
    back: icon('<path d="M14.5 5.5L8 12l6.5 6.5"/>'),
    check: icon('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    hdmi: icon('<path d="M4 8h16v5l-2.5 3h-11L4 13zM8 11h8"/>'),
    tone: icon('<path d="M12 3.5s6.5 6.3 6.5 10.8a6.5 6.5 0 01-13 0C5.5 9.8 12 3.5 12 3.5z"/><path d="M12 17.5a3.2 3.2 0 003.2-3.2"/>'),
    motion: icon('<circle cx="15" cy="12" r="5.5"/><path d="M3 8h4M2.5 12h4M3 16h4"/>'),
    gaming: icon('<path d="M7.5 7h9a5 5 0 015 5.5l-.4 3.3a2.3 2.3 0 01-4.2 1L15.5 15h-7l-1.4 1.8a2.3 2.3 0 01-4.2-1l-.4-3.3A5 5 0 017.5 7z"/><path d="M8.5 9.7v2.6M7.2 11h2.6M15.5 11h.01"/>'),
    tv: icon(SCREEN + '"/>'),
    theme: icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M12 8h7.500M12 12h8.500M12 16h7.500"/>'),
    menu: icon('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
    calibration: icon('<path d="M13.5 6.5l4 4M4 20l1-4L16.2 4.8a1.9 1.9 0 012.7 0l.3.3a1.9 1.9 0 010 2.7L8 19z"/>'),
    network: icon('<path d="M3.5 9.5a12.5 12.5 0 0117 0M6.5 13a8 8 0 0111 0M9.5 16.3a3.7 3.7 0 015 0"/><path d="M12 19.3h.01"/>'),
    cable: icon('<rect x="9" y="3.5" width="6" height="5" rx="1.2"/><rect x="3.5" y="15.5" width="6" height="5" rx="1.2"/><rect x="14.5" y="15.5" width="6" height="5" rx="1.2"/><path d="M12 8.5V12M6.5 15.5V12h11v3.5"/>'),
    hdrDynamicToneMapping: icon('<path d="M3 18c5 0 6-12 18-12"/><path d="M3 21h18M3 21V4"/>'),
    blackStabilizer: icon('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 000 16z" fill="currentColor"/>'),
    inputOptimization: icon('<path d="M13 3L5.5 13.5H11L10 21l8-11h-5.5z"/>'),
    fpsCounter: icon('<path d="M4.5 17a8.5 8.5 0 1115 0"/><path d="M12 14l4-5"/>'),
    info: icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 11.3V16M12 8.2h.01"/>'),
    lock: icon('<rect x="6" y="11" width="12" height="8.5" rx="2"/><path d="M8.5 11V8.5a3.5 3.5 0 017 0V11"/>')
  };
  ICON.gameGenre = ICON.gaming;
  // The sky, by the names Glasshouse has for it. A thermometer where it has none.
  var CLOUD = '<path d="M7 14.500a4 4 0 01-.3-7.900 5.400 5.400 0 0110.300-1.200A4.600 4.600 0 0117 14.500z"/>', HALF = '<path d="M9 19h8.500a3.600 3.600 0 00.3-7.200 4.900 4.900 0 00-9.300-.8A4 4 0 009 19z"/>';
  var SKY = {
    sunny: '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21M5.600 5.600l1.100 1.100M17.300 17.300l1.100 1.100M5.600 18.400l1.100-1.100M17.300 6.700l1.100-1.100"/>', 'clear-night': '<path d="M19.500 14.300A8 8 0 119.700 4.500a6.300 6.300 0 009.800 9.800z"/>',
    partlycloudy: '<path d="M5.300 11A3.800 3.800 0 1111 6.600M8 1.800v1M2.200 7.600h1M3.900 3.500l.7.700M12.200 3.500l-.7.700"/>' + HALF, cloudy: '<path d="M7.200 18.500a4.200 4.200 0 01-.4-8.380 5.600 5.600 0 0110.700-1.300A4.900 4.900 0 0117 18.500z"/>', fog: '<path d="M4 8.500h16M3 12.500h18M5.500 16.500h13"/>',
    rainy: CLOUD + '<path d="M8.500 17.500l-1 2.500M12.500 17.500l-1 2.500M16.500 17.500l-1 2.500"/>', pouring: CLOUD + '<path d="M7.500 17l-1.700 4.500M11 17l-1.700 4.500M14.500 17l-1.700 4.500M18 17l-1.700 4.500"/>', snowy: CLOUD + '<path d="M8 18h.01M12 18h.01M16 18h.01M10 21h.01M14 21h.01"/>',
    'snowy-rainy': CLOUD + '<path d="M8.500 17.500l-1 2.500M16.500 17.500l-1 2.500M12 19h.01"/>', hail: CLOUD + '<circle cx="8.500" cy="18.500" r=".9"/><circle cx="12.500" cy="20.500" r=".9"/><circle cx="16" cy="18" r=".9"/>', lightning: CLOUD + '<path d="M13 12l-3 4.500h4l-2.500 4.500"/>',
    'lightning-rainy': CLOUD + '<path d="M13 12l-3 4.500h4l-2.500 4.500M7.500 17.500l-1 2.500M17.500 17.500l-1 2.500"/>', windy: '<path d="M3 9h11a2.500 2.500 0 10-2.500-2.500M3 13h15a2.500 2.500 0 11-2.500 2.500M3 17h7"/>', exceptional: '<path d="M12 4l9 15.500H3zM12 10v4.500M12 17h.01"/>'
  };
  SKY['windy-variant'] = SKY.windy;
  var DEGREES = '<path d="M10 14.200V5.500a2 2 0 014 0v8.700a4 4 0 11-4 0z"/>', UP = '<path d="M12 18.500V6M7 11l5-5 5 5"/>', DOWN = '<path d="M12 5.500V18M7 13l5 5 5-5"/>', DROP = '<path d="M12 4.500c3 3.700 5 6.200 5 8.900a5 5 0 01-10 0c0-2.700 2-5.200 5-8.900z"/>';
  // A picture mode can carry a logo (mine/tv.js), which then stands for the word it spells.
  function mark(k, v) { var f = k === 'pictureMode' && (fromTv.modeLogos || {})[v]; return f ? '<img class="mark" src="' + f + '" alt="">' : ''; }
  function valueName(k, v) { var s = Labels.value(k, v); return mark(k, v) ? s.replace(/^ISF /, '') : s; }
  function bars(n) {
    return '<svg class="bars" viewBox="0 0 22 18" fill="currentColor">' + [0, 1, 2].map(function (i) {
      return '<rect x="' + i * 8 + '" y="' + (12 - i * 6) + '" width="5" height="' + (6 + i * 6) + '" rx="1.5"' + (i < n ? '' : ' opacity=".25"') + '/>';
    }).join('') + '</svg>';
  }
  // Drawn to their exact edges, so the space around them is the space you see.
  var STEP = ['M7.5 2L1.5 9l6 7', 'M1.5 2l6 7-6 7'].map(function (d) {
    return '<svg class="step" viewBox="0 0 9 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  });

  function el(cls, html) { var e = document.createElement('div'); e.className = cls; e.innerHTML = html || ''; return e; }
  function text(e, s) { if (e.textContent !== s) e.textContent = s; }

  /* ---- what is known about the TV: vals and desc by category and key ---- */
  var vals = {}, desc = {}, ctx = { input: '', signal: '', pictureMode: '', app: '' }, inputs = [], cards = {};
  // Settings that are not in the TV's settings service: this menu's own, and the network.
  var local = { menu: function (k) { if (k === 'hue') { showTabs(); Hue.read(); } if (k === 'hue' || k === 'lampLook') offerLamps(); chosenLook(k); saveOwn(); if (k === 'tvInfo') readSystem(); if (k === 'weather') readWeather(); }, net: function (k, v) { Net.write(k, v); }, sync: function (k, v) { Hue.tune(k, v); } };
  // Nothing is changed from a remembered value: every key has to be read since the menu opened, because the
  // input, or another remote, may have changed it. known: key -> the opening it was last read in.
  var known = {}, session = 0;
  function still(mine) { return mine === session && opened; }
  function whenKnown(row, action) {
    var s = row.spec, mine = session, keys = s.k && !local[s.c] ? s.needs || [s.k] : [];
    if (unsure && byMode(s.c)) return waiting.push(function () { whenKnown(row, action); });
    function all() { return keys.every(function (k) { return known[s.c + '.' + k] === session; }); }
    if (all()) return action();
    read([row]).then(function () { if (still(mine) && all()) { updateAll(); if (row.usable()) action(); } });
  }
  /* After an input change the TV takes some seconds to make up its mind: a PS5 is reported as game, not a game, and game
     again. Until it has been quiet for a moment the menu keeps what it last knew of this input, and what is changed
     meanwhile waits too: it would end up in the wrong picture mode. */
  var QUIET = 1500, LONGEST = 6000, unsure = false, since = 0, heardAt = 0, calmTimer = 0, waiting = [], heldLive = {};
  function byMode(c) { return c === 'picture' || c === 'other'; }
  function guarded(c) { return unsure && !blind && byMode(c); }   // what is remembered is better than what may be wrong
  function calm() { return !unsure || Date.now() - heardAt > QUIET || Date.now() - since > LONGEST; }
  function doubt(anew) {
    heardAt = Date.now();
    if (anew || !unsure) { since = heardAt; heldLive = {}; }
    unsure = true;
    clearTimeout(calmTimer); calmTimer = setTimeout(decided, QUIET + 20);
  }
  function decided() {
    clearTimeout(calmTimer);
    if (!unsure || !opened) return;   // while hidden: the next opening looks
    if (!calm()) { calmTimer = setTimeout(decided, 100); return; }
    var mine = session;
    // The signal is a new one: listen to that, and give it a moment to answer, so that everything changes in one go.
    startLive();
    calmTimer = setTimeout(function () {
      if (!still(mine)) return;
      if (!calm()) return decided();
      trust();
      Promise.all(decide().map(function (f) { return f(); })).then(function () { arrived(mine); });
    }, 300);
  }
  function trust() {
    unsure = false;
    Object.assign(live, heldLive); heldLive = {};
    if (said && here(said) && !TV.busy('picture', 'pictureMode')) takeMode(said);
  }
  function arrived(mine) {
    if (!still(mine)) return;
    ready = true; blind = false; updateAll();
    var w = waiting; waiting = [];
    w.forEach(function (f) { f(); });
  }
  function choice(values) { return { visible: true, active: true, values: values }; }
  function put(into, category, from) { into[category] = Object.assign(into[category] || {}, from); }

  /* What the menu remembers. The page's storage is the quick copy; the TV empties it at every restart, so a file has it too. */
  // LG names webOS by year since webOS 22, which the TV itself calls 7: "webOS 26 (11.2)".
  function webOS(v) {
    var n = parseInt(v, 10), own = String(v || '').replace(/\.0$/, '');
    return own && 'webOS ' + (n > 6 ? n + 15 + ' (' + own + ')' : own);
  }
  function recollect(key) { try { return JSON.parse(localStorage[key]); } catch (e) { return (window.MENU_MEMORY || {})[key] || {}; } }
  function keep(key, value) { try { localStorage[key] = JSON.stringify(value); } catch (e) {} }
  var filed = '', filedAt = 0, filing = 0;
  function file() {   // after closing: when a setting or an input is new, otherwise now and then
    clearTimeout(filing);
    var what = JSON.stringify([kept(), Object.keys(seen.by), seen.last, seen.is]);
    if (what === filed && Date.now() - filedAt < 600000) return;
    filed = what; filedAt = Date.now();
    TV.remember('window.MENU_MEMORY = ' + JSON.stringify({ quickMenu: kept(), quickMenuSeen: seen }) + ';\n').catch(function () {});
  }

  /* This menu's own settings go through the same rows as the TV's. */
  var own = { menuBrightness: 100, brightnessStep: String(cfg.brightnessStep || 5), language: cfg.lang || 'auto', shrink: 'off', tvInfo: 'off', weather: 'under', hue: 'off', lampLook: 'tiles', theme: 'black', themeStyle: '', themeColor: '', side: 'left', attached: 'off', lookMode: 'same', pins: [] };
  var first = Object.assign({}, own);
  Object.assign(own, recollect('quickMenu'));
  /* From the first version of the Glass theme, which had other names for the same things. Its Side panel is Solid at the edge. */
  function renamed(o) {
    if (!o || (o.glassStyle === undefined && o.panelSide === undefined && o.menuColor === undefined)) return o;
    var glass = o.theme === 'glass', aside = glass && o.glassStyle === 'side';
    if (glass) { o.themeStyle = aside ? 'solid' : o.glassStyle === 'floating' ? 'clear' : o.glassStyle || 'clear'; o.themeColor = o.menuColor || 'none'; }
    o.side = o.placed ? o.panelSide || 'left' : aside ? 'right' : 'left'; o.attached = aside ? 'on' : 'off';
    ['glassStyle', 'menuColor', 'panelSide', 'placed'].forEach(function (k) { delete o[k]; });
    return o;
  }
  if (own.glassStyle !== undefined) {
    renamed(own); renamed(own.all); own.each = {};
    Object.keys(own.looks || {}).forEach(function (k) { if (own.looks[k] && typeof own.looks[k] === 'object') own.each[k] = renamed(own.looks[k]); });
    delete own.looks;
  }
  /* The look. lookMode: 'same' is one for everything, 'match' the same in the color of the device that is on, and with 'each' any
     input, the home screen or an app can have its own. own.all and own.each keep them; own.theme and the rest of LOOK are what is
     worn right now: that of what is on, or on the menu's own page that of the one chosen there (own.lookFor). */
  var LOOK = ['theme', 'themeStyle', 'themeColor', 'transparency', 'blur', 'bend', 'side', 'attached', 'tuned'], HOMES = /^com\.(webos\.app\.(full)?home|tvweb\.home)$/, dressing = false, tinted;
  own.each = own.each || {}; own.apps = own.apps || {};   // apps: their names
  own.lookFor = 'all';   // chosen anew whenever the page opens
  function lookNow() { var o = {}; LOOK.forEach(function (k) { if (own[k] !== undefined) o[k] = own[k]; }); return o; }
  // What is on, by the name its look is kept under: an input, 'home' (LG's, or Glasshouse's in its place), or 'app:' and an app
  function placeNow() {
    var d = inputs.filter(function (x) { return x.appId === ctx.app; })[0];
    return d ? d.id : !ctx.app ? '' : HOMES.test(ctx.app) ? 'home' : 'app:' + ctx.app;
  }
  function places() {
    var now = placeNow(), apps = Object.keys(own.each).concat(now).filter(function (x, i, a) { return /^app:/.test(x) && a.indexOf(x) === i; });
    return ['all'].concat(inputs.filter(function (d) { return !look(d).hidden; }).map(function (d) { return d.id; }), 'home', apps);
  }
  function askName(app) {   // of an app that is on
    if (!/^app:/.test(placeNow()) || own.apps[app]) return;
    TV.appTitle(app).then(function (t) { if (t) { own.apps[app] = t; saveOwn(); updateAll(); } }).catch(function () {});
  }
  function tone() { var d = own.lookMode === 'match' && inputs.filter(function (x) { return x.appId === ctx.app; })[0]; return own.lookMode !== 'match' ? '' : d && look(d).tone || Themes.colors(own.theme)[0]; }
  // A setting of this menu was changed: if it is one of the look, that is kept where it belongs.
  function chosenLook(k) {
    if (k === 'lookMode') own.lookFor = own.lookMode === 'each' && placeNow() || 'all';
    if (k === 'lookMode' || k === 'lookFor') return redress();
    if (LOOK.indexOf(k) < 0) return;
    applyOwn();   // the theme may bring settings along
    if (own.lookMode === 'each' && own.lookFor !== 'all') own.each[own.lookFor] = lookNow(); else own.all = lookNow();
    if (own.lookMode === 'match' && !Themes.colors(own.theme).length) own.lookMode = 'same';
  }
  // Into the look of what is on now. Themes other inputs need are loaded by then, so it is there at once.
  function redress() {
    if (!own.all) own.all = lookNow();
    var each = own.lookMode === 'each', l = each && own.each[dressing ? own.lookFor : placeNow()] || own.all, t = tone();
    if (each) Themes.load(Object.keys(own.each).map(function (x) { return own.each[x].theme; }).concat(own.all.theme));
    if (t === tinted && JSON.stringify(l) === JSON.stringify(lookNow())) return;
    LOOK.forEach(function (k) { own[k] = l[k] === undefined ? first[k] : l[k]; if (own[k] === undefined) delete own[k]; });
    tinted = t; applyOwn();
    Object.assign(l, lookNow());
  }
  // The menu's own page comes up with the look of what is on, if that has its own, and wears what is set there.
  function pageLook() {
    var now = mode === 'full' && PAGES[current].id === 'theme';
    if (now && !dressing) own.lookFor = own.lookMode === 'each' && own.each[placeNow()] ? placeNow() : 'all';
    if (now) askName(ctx.app);
    dressing = now; offer(); redress();
  }
  function offer() {
    desc.menu.lookFor = choice(places()); desc.menu.lookFor.visible = own.lookMode === 'each';
    desc.menu.lookMode = choice(Themes.colors((own.all || own).theme).length ? ['same', 'match', 'each'] : ['same', 'each']);
  }
  // What is kept is always the look for everything: which input was on last does not matter.
  function kept() { return Object.assign({}, own, own.all, { lookFor: 'all' }); }
  vals.menu = own;
  desc.menu = { menuBrightness: { visible: true, active: true, min: 30, max: 100 }, brightnessStep: choice(['1', '2', '5', '10']), language: choice(['auto', 'de', 'en', 'pt']), shrink: choice(['on', 'off']), tvInfo: choice(['on', 'off']), weather: choice(['off', 'under', 'beside', 'line']), hue: choice(['on', 'off']), lampLook: choice(['tiles', 'list']),
    theme: choice(Themes.list.map(function (t) { return t.id; })), themeStyle: choice([]), themeColor: choice([]), transparency: { visible: true, active: true, min: 0, max: 100 }, blur: { active: true, min: 0, max: 100 }, bend: { active: true, min: 0, max: 100 }, side: choice(['left', 'right']), attached: choice(['on', 'off']) };
  function offerLamps() { desc.menu.lampLook.visible = !!TV.canHue && own.hue === 'on'; }
  desc.menu.hue.visible = !!TV.canHue; offerLamps();
  Themes.below = function () { return { video: /hdmi/.test(ctx.app), hdr: !!live.video && rangeName((live.video.videoInfo || {}).hdrType) !== 'SDR' }; };
  function applyOwn() {
    var k = own.menuBrightness / 100, root = document.documentElement.style, is = Themes.apply(own, tone()), ink = is.ink || [[236, 231, 223], [168, 164, 158], [119, 115, 109]];
    function grey(c, dark) { return 'rgb(' + c.map(function (x) { return Math.round(dark ? x : x * k); }).join(',') + ')'; }
    ['--fg', '--dim', '--faint'].forEach(function (n, i) { root.setProperty(n, grey(ink[i], is.light)); });
    root.setProperty('--line', grey([74, 71, 68])); root.setProperty('--logo', k);
    desc.menu.themeStyle.values = is.styles; desc.menu.themeColor.values = is.colors;
    desc.menu.themeStyle.visible = is.styles.length > 1; desc.menu.themeColor.visible = is.colors.length > 1 && own.lookMode !== 'match';
    desc.menu.transparency.visible = is.clear; desc.menu.attached.visible = is.edge;
    ['blur', 'bend'].forEach(function (k) { desc.menu[k].visible = is.live.indexOf(k) >= 0; });
    Labels.use(own.language);
  }
  // Into the file without waiting for the closing, which never comes if the TV is turned off with the menu open. Once per change, not per step.
  function saveOwn() { applyOwn(); offer(); keep('quickMenu', kept()); clearTimeout(filing); filing = setTimeout(file, 500); }

  /* ---- rows that are not a setting: what each shows (null hides it) and what OK does ---- */
  function plain(s) { var e = el(''); e.textContent = s; return e.innerHTML ? '<span class="value">' + e.innerHTML + '</span>' : null; }
  function video(f) { return function () { var v = seenTv && seenTv.video, i = v && (v.videoInfo || {}); return v ? plain(f(v, i)) : null; }; }
  var ACTS = {
    lights: { show: function () { return Hue && Hue.short(); }, press: function (s, row) { opener = row.el; openFull(PAGES.map(function (p) { return p.id; }).indexOf('lights'), false, true); } },
    hueState: { title: function () { return Hue ? Hue.trouble() : ''; }, show: function () { return Hue && Hue.trouble() ? '' : null; }, press: function (s, row) { Hue.mend(row); } },
    syncMore: { title: function () { return Labels.name(Hue && Hue.more() ? 'syncLess' : 'syncMore'); }, show: function () { return Hue && Hue.canTune() && lamps.pick === 'sync' && !listed() ? '' : null; }, press: function () { Hue.more(true); } },
    hueForget: { show: function () { return Hue && Hue.linked() && !lamps.inside && !full.classList.contains('mini') ? '' : null; }, press: function (s, row) { sure(row, 'hueForget', 'hueForgetNow', function () { closeList(); Hue.forget(); }); } },
    lookReset: { show: function () { return own.lookMode === 'each' && own.each[own.lookFor] ? '' : null; }, press: function () { delete own.each[own.lookFor]; redress(); saveOwn(); updateAll(); } },
    copyAll: { show: function () { return ''; }, press: function (s, row) {
      sure(row, 'copyAll', 'copyNow', function () { closeList(); TV.set('picture', 'applyToAllInput', 'picture').catch(function () {}); });
    } },
    resetPicture: { show: function () { return (plain(valueName('pictureMode', ctx.pictureMode)) || '').replace('>', '>' + mark('pictureMode', ctx.pictureMode)); }, press: function (s, row) {
      sure(row, 'resetPicture', 'resetNow', function () { closeList(); TV.resetPicture().catch(function () {}).then(function () { allRead = -1; readAll(); }); });
    } },
    bluetooth: { show: function () { var c = paired && paired.filter(function (d) { return d.state === 'connected'; })[0]; return plain(c ? c.name : Labels.name('none')); }, press: function (s, row) { openBluetooth(row); } },
    net: { title: function (s) { var n = Net && Net.net(s.slot); return n ? n.name : ''; }, show: function (s) { var n = Net && Net.net(s.slot); return n ? Net.show(n) : null; },
      press: function (s, row) { Net.press(Net.net(s.slot), row); } },
    otherNet: { show: function () { return vals.net && vals.net.wifi === 'on' ? '' : null; }, press: function (s, row) { Net.password(row, { hidden: true }); } },
    ip: { show: function () { var l = Net && Net.link(); return l ? plain(l.ipAddress) : null; }, press: function (s, row) { Net.editIp(row); } },
    mac: { show: function () { return Net ? plain(Net.mac()) : null; } },
    resolution: { show: video(function (v) { return v.width + ' × ' + v.height + ' · ' + Math.round(v.frameRate) + ' Hz'; }) },
    format: { show: video(function (v, i) { return String(i.pixelEncoding || '').replace(/(YCbCr)(\d)(\d)(\d)/, '$1 $2:$3:$4'); }) },
    range: { show: video(function (v, i) { return rangeName(i.hdrType); }) },
    variable: { show: function () { return live.video && live.video.connectedSource === 'HDMI' ? plain(vrr() ? (/sync/i.test(vrr()) ? vrr() : 'VRR') : Labels.value('', 'off')) : null; } },
    usage: { show: function () { var u = seenTv && seenTv.usage; return u > 0 ? plain(Math.floor(u / 6).toLocaleString() + ' h') : null; } },
    model: { show: function () { return seenTv ? plain((seenTv.system.modelName || '').split('.')[0]) : null; } },
    software: { show: function () { return seenTv ? plain([seenTv.system.firmwareVersion, webOS(seenTv.system.sdkVersion)].filter(Boolean).join(' · ')) : null; } },
    cleanPixels: { show: function () { return ''; }, press: function (s, row) { sure(row, 'cleanPixels', 'cleanNow', function () { closeList(); TV.cleanPixels(false).catch(function () {}); });
      option(Labels.name('cleanFull'), function () { closeList(); TV.cleanPixels(true).catch(function () {}); }); } },
    // asked before the page is hidden: a hidden page does not send
    restart: { show: function () { return ''; }, press: function (s, row) { sure(row, 'restart', 'restartNow', function () { TV.restart().catch(function () {}); close(); }); } }
  };

  /* ---- a row: one setting, drawn from what the TV says about it ---- */
  function specId(s) { return s.c + '.' + s.k; }
  function makeRow(spec, iconName) {
    var info = spec.act && ACTS[spec.act];
    var row = { spec: spec, el: el('item row' + (spec.big ? ' big' : '') + (spec.gap ? ' gap' : '') + (spec.act ? ' act act-' + spec.act : '') + (spec.seg ? ' seg' : '') + (spec.wide ? ' wide' : ''), (iconName ? ICON[iconName] : '') + '<span class="name"></span><div class="ctl"></div>') };
    var name = row.el.querySelector('.name'), ctl = row.el.querySelector('.ctl'), kind = null, d, parts = {};
    var label = spec.name || spec.k || spec.act;
    row.el.row = row;
    // The key in use, and the place in it when it holds a list.
    function real() { return spec.map ? spec.map(vals[spec.c] || {}, desc[spec.c] || {}) : { k: spec.k }; }
    row.label = function () { return info && info.title ? info.title(spec) : spec.pinned ? Labels.short(label) : Labels.name(label); };
    // The value: the one looked at in the list, before it is chosen
    row.slow = function (v) { return label === 'theme' ? Themes.slow(own, v || own.theme) : label === 'themeStyle' && Themes.slow(own, own.theme, v || own.themeStyle); };
    row.help = function () {
      if (label === 'weather') return Labels.help(!weather() ? 'weatherNone' : seen.weather.now.from === 'internet' ? 'weatherFrom' : 'weather');
      if (label === 'lookMode') return Labels.help('look_' + own.lookMode);
      if (label === 'lookFor') return Labels.help(own.lookFor === 'all' ? 'lookAll' : own.each[own.lookFor] ? 'lookOwn' : 'lookNone').replace('{n}', nameOf(own.lookFor));
      return Labels.help(label);
    };
    row.value = function () { var r = real(), v = (vals[spec.c] || {})[r.k]; return r.at === undefined ? v : (v || [])[r.at]; };
    row.word = function (v) { return spec.k === 'lookFor' && v !== 'all' ? nameOf(v) : spec.k === 'syncArea' ? Hue.area(v) : valueName(real().name || spec.k, v); };
    row.values = function () {
      var v = d.values.slice(), now = row.value();
      // The time that is left on a timer stands between the ones to choose from
      if (spec.k === 'sleepTimer' && Number(now) && v.indexOf(now) < 0) v.splice(v.filter(function (x) { return !(Number(x) > now); }).length, 0, now);
      if (spec.only) v = v.filter(function (x) { return spec.only.indexOf(x) >= 0 || x === row.value(); });
      return v;
    };

    function build(k) {
      if (k === 'seg') { kind = k; ctl.shown = ''; return; }   // its values side by side: a click takes one, no arrows and no list
      kind = k; ctl.innerHTML = ''; parts = {};
      var inner = k === 'number' ? '<div class="track"><div class="fill"></div></div><span class="num"></span>'
        : k === 'switch' ? '<span class="value"></span><div class="switch"><div class="knob"></div></div>' : '<span class="value"></span>';
      ctl.innerHTML = STEP[0] + inner + STEP[1];
      ['track', 'fill', 'num', 'value', 'switch'].forEach(function (c) { parts[c] = ctl.querySelector('.' + c); });
      parts.prev = ctl.firstChild; parts.next = ctl.lastChild;
      row.el.classList.toggle('both', k === 'number' && d.min < 0);
      row.el.classList.toggle('flip', k === 'switch');
    }
    function isOn(v) { return v === true || v === 'on' || v === 'true'; }
    function ends(first, final) { parts.prev.classList.toggle('end', first); parts.next.classList.toggle('end', final); }
    row.update = function () {
      text(name, row.label());
      if (info) {
        var html = info.show(spec);
        row.el.hidden = html === null;
        row.el.classList.toggle('plain', !info.press);
        if (html !== null && ctl.html !== html) { ctl.html = html; ctl.innerHTML = html; }
        return;
      }
      if (spec.quick && blind) { row.el.hidden = true; return; }
      if (!spec.k) { row.el.hidden = false; return; }
      d = (desc[spec.c] || {})[real().k];
      // Levels the TV numbers but does not list
      if (d && d.max === undefined && !d.values.length && spec.k === 'wbPoint')
        d.values = ((vals.picture || {})[/10pt$/.test(real().k) ? 'whiteBalanceRed10pt' : 'whiteBalanceRed'] || []).map(function (x, i) { return String(i); });
      var v = row.value(), show = !!d && v !== undefined && (d.visible || spec.k === 'wbPoint') && (!spec.when || spec.when(ctx));
      row.el.hidden = !show;
      if (!show) return;
      row.el.classList.toggle('off', !d.active);
      row.el.classList.toggle('pinned', !spec.quick && own.pins.indexOf(specId(spec)) >= 0);
      var k = d.max !== undefined ? 'number' : d.values.length === 2 && d.values.every(function (x) { return /^(on|off|true|false)$/.test(String(x)); }) ? 'switch' : 'choice';
      if (spec.seg) k = 'seg';
      if (k !== kind) build(k);
      if (k === 'seg') {
        var words = row.values().map(function (x) { return row.word(x); }), key = words.join('|');
        if (ctl.shown !== key) { ctl.shown = key; ctl.innerHTML = ''; words.forEach(function (w) { var e = document.createElement('i'); e.textContent = w; ctl.appendChild(e); }); }
        [].forEach.call(ctl.children, function (e, n) { e.classList.toggle('on', row.values()[n] === v); });
        return;
      }
      if (k === 'number') {
        text(parts.num, String(v)); ends(Number(v) <= d.min, Number(v) >= d.max);
        parts.fill.style.transform = 'scaleX(' + (d.min < 0 ? Number(v) / d.max : (Number(v) - d.min) / (d.max - d.min)) + ')';
      } else if (k === 'switch') {
        text(parts.value, Labels.value(spec.k, isOn(v) ? 'on' : 'off'));
        parts.switch.classList.toggle('on', isOn(v)); ends(!isOn(v), isOn(v));
      } else {
        var list = row.values(), i = list.indexOf(v);
        var word = v === null || v === '' ? '' : row.word(v), sign = mark(spec.k, v);
        if (parts.sign !== sign || parts.value.lastChild.textContent !== word) {
          parts.sign = sign; parts.value.innerHTML = sign + '<span></span>'; parts.value.lastChild.textContent = word;
        }
        ends(i <= 0, i === list.length - 1);
      }
      if (spec.pinned) fit();
    };
    // In the narrow quick menu a long name wins from the slider, or from the word beside a switch.
    // Measured with both arrows there, so that nothing is cut when the row is selected.
    var fitted = '';
    function fit() {
      var key = row.label() + kind + (kind === 'choice' ? parts.value.textContent : '') + main.classList.contains('game');
      if (key === fitted || !name.clientWidth) return;
      fitted = key;
      row.el.classList.remove('slim');
      row.el.classList.add('sizing');
      var tooLong = name.scrollWidth > name.clientWidth;
      row.el.classList.remove('sizing');
      row.el.classList.toggle('slim', tooLong);
    }
    row.usable = function () { return !row.el.hidden && !(info && !info.press) && !row.el.classList.contains('off'); };

    row.write = function (v) {
      var cur = row.value();
      if (String(v) === String(cur)) return;
      if (typeof cur === 'string') v = String(v);   // the TV keeps some numbers as text, and wants them back that way
      var r = real(), whole = v;
      if (r.at !== undefined) { whole = vals[spec.c][r.k].slice(); whole[r.at] = Number(v); }
      vals[spec.c][r.k] = whole;
      if (spec.k === 'sleepTimer' && vals.time.sleepEnds !== undefined) { vals.time.sleepEnds = Number(v) && Date.now() + v * 60000; drawSleep(); }
      if (local[spec.c]) { local[spec.c](spec.k, v); return updateAll(); }
      if (spec.k === 'pictureMode') setMode(v, true);
      TV.setSoon(spec.c, r.k, whole, spec.app);
      // LG's menus mark a picture mode once something in it was changed: "copy to all inputs" and their Reset look at it.
      var marked = vals.picture && vals.picture.pictureSettingModified, m = ctx.pictureMode;
      if (spec.c === 'picture' && !spec.app && spec.k !== 'pictureMode' && marked && marked[m] === false) {
        marked = Object.assign({}, marked); marked[m] = true;
        vals.picture.pictureSettingModified = marked;
        TV.setSoon('picture', 'pictureSettingModified', marked);
      }
      if (kind === 'number') shrink();
      updateAll();
      rereadSoon(spec);
    };
    // Left and right. A long press on a long range picks up speed.
    var run = 0, last = 0, dir = 0;
    row.steps = function () { return kind === 'number' || kind === 'choice' || kind === 'seg'; };
    if (spec.k) row.nudge = function (by) { whenKnown(row, function () { nudge(by); }); };
    function nudge(by) {
      if (kind === 'choice' || kind === 'seg') {
        var list = row.values(), i = list.indexOf(row.value()) + by;
        if (list[i] !== undefined) row.write(list[i]);
        return;
      }
      var now = Date.now();
      run = dir === by && now - last < 220 ? run + 1 : 0; last = now; dir = by;
      var step = spec.k === 'backlight' ? Number(own.brightnessStep) : spec.step || (run >= 6 && d.max - d.min > 40 ? 5 : 1);
      row.write(Math.max(d.min, Math.min(d.max, Number(row.value()) + by * step)));
    }
    row.toggle = function () {
      var v = row.value();
      row.write(d.values.filter(function (x) { return isOn(x) !== isOn(v); })[0]);
    };
    row.press = function () {
      if (spec.press) return spec.press();
      if (info) return info.press && info.press(spec, row);
      if (spec.launch) return leaveTo(spec.launch);
      whenKnown(row, function () { if (kind === 'switch') row.toggle(); else if (kind === 'seg') { var l = row.values(); row.write(l[(l.indexOf(row.value()) + 1) % l.length]); } else if (kind === 'choice') openList(row); });
    };
    row.point = function (e) {   // pointer click
      if (kind === 'seg') { var n = [].indexOf.call(ctl.children, e.target); if (n >= 0) row.write(row.values()[n]); return; }
      // The arrows are small: a click next to one is meant for it. Not on the slider, which has its own place.
      function on(x) { var a = x.getBoundingClientRect(); return e.clientX >= a.left - (x === parts.prev || kind === 'choice' ? 22 : 10) && e.clientX <= a.right + (x === parts.next ? 26 : kind === 'choice' ? 14 : 10); }
      if (kind && kind !== 'switch' && on(parts.prev)) row.nudge(-1);
      else if (kind && kind !== 'switch' && on(parts.next)) row.nudge(1);
      else if (kind === 'number') {
        var b = parts.track.getBoundingClientRect();
        if (e.clientX >= b.left - 12 && e.clientX <= b.right + 12)
          whenKnown(row, function () { row.write(Math.max(d.min, Math.min(d.max, Math.round(d.min + (e.clientX - b.left) / b.width * (d.max - d.min))))); });
      } else row.press();
    };
    row.update();
    return row;
  }

  // As an option: while a value of the picture changes, only its row stays, so the picture can be judged.
  var shrinkTimer = 0;
  function shrink() {
    if (own.shrink !== 'on' || mode !== 'full' || list || !pages[current].def.perInput) return;
    full.classList.add('solo');
    clearTimeout(shrinkTimer);
    shrinkTimer = setTimeout(grow, 1500);
  }
  function grow() { clearTimeout(shrinkTimer); full.classList.remove('solo'); }

  /* ---- the quick menu ---- */
  var main = $('#main'), grid = el(''), quickRows = [], pinRows = [];
  // The top bar: the time, the network and the way to the full panel.
  // The time and the weather are one: selected, they tell more about it.
  var bar = el(''), stack = el('stack', '<span class="time"></span>'), wifi = el('item top', ''), gear = el('item top gear', ICON.gear), opener = gear;
  var sleep = el('sleep', ICON.sleepTimer + '<span></span>');
  bar.id = 'bar'; bar.appendChild(stack); bar.appendChild(sleep); bar.appendChild(wifi); bar.appendChild(gear);
  wifi.press = function () { opener = wifi; openFull(PAGES.map(function (p) { return p.id; }).indexOf('network')); };
  gear.press = function () { opener = gear; openFull(); };
  var region = {}, clock = null;
  function drawClock() {
    var key = region.locale + '|' + region.clock;
    if (!clock || clock.key !== key) {   // making a formatter is slow, using it is not
      var how = { hour: '2-digit', minute: '2-digit' };
      if (region.clock === '12' || region.clock === '24') how.hour12 = region.clock === '12';
      var make = function () { try { return new Intl.DateTimeFormat(region.locale || [], how); } catch (e) { return new Intl.DateTimeFormat([], how); } };
      clock = make();
      if (clock.resolvedOptions().hour12) { how.hour = 'numeric'; clock = make(); }   // 6:44 PM, but 06:44
      clock.key = key;
    }
    text(stack.firstChild, clock.format(new Date()));
  }
  /* The weather Glasshouse has, where the owner wants it: under the time, beside it, or on a line of its own below the inputs.
     Without Glasshouse there is nothing of it, not even the setting. What is older than three hours is not shown. */
  var sky = el('sky'), skyLine = el('item sky'), card = el(''), cardTimer = 0, OLD = 3 * 3600000;
  card.id = 'card'; skyLine.id = 'sky'; stack.appendChild(sky); $('#quick').appendChild(card);
  function weather() { var w = seen.weather; return TV.canWeather && w && w.now && Date.now() - w.at < OLD ? w.now : null; }
  function degrees(n) { return String(Math.round(n)).replace('-', '\u2212') + '°'; }
  function given(n) { return typeof n === 'number'; }
  // Where it is right now. A line of its own only where there is room for one, and beside the time only without a countdown.
  function skyPlace() {
    var at = weather() ? own.weather : 'off', more = pinRows.filter(function (r) { return !r.el.hidden; }).length + (own.tvInfo === 'on' ? 1 : 0);
    return (at === 'line' && (gaming() || more > 1)) || (at === 'beside' && !sleep.hidden) ? 'under' : at;
  }
  function drawWeather() {
    var w = weather(), at = skyPlace(), inBar = at === 'under' || at === 'beside', html = '', word = w && SKY[w.sky] ? Labels.value('sky', w.sky) : '';
    offerWeather();
    if (w) html = icon(SKY[w.sky] || DEGREES) + '<b>' + degrees(w.temp) + '</b>' + (word ? '<i>' + word + '</i>' : '');
    if (w && at === 'line') html += '<span>' + [given(w.high) ? icon(UP) + degrees(w.high) : '', given(w.low) ? icon(DOWN) + degrees(w.low) : ''].join('') + '</span>';
    var e = at === 'line' ? skyLine : sky;
    if (e.html !== html) { e.html = html; e.innerHTML = html; }
    sky.hidden = !inBar; skyLine.hidden = at !== 'line';
    stack.className = 'stack' + (inBar ? ' item ' + at : '') + (focus === stack ? ' focus' : '');
    if (opened && mode === 'quick' && !list && ((focus === stack && !inBar) || (focus === skyLine && at !== 'line'))) setFocus(at === 'line' ? skyLine : inBar ? stack : gear);
  }
  function offerWeather() { desc.menu.weather.visible = !!(TV.canWeather && seen.weather && seen.weather.there); }
  function readWeather() {
    var w = seen.weather || {}, age = Date.now() - (w.asked || 0);
    // Glasshouse has a new one every half an hour. A TV without it is not asked every time.
    if (!TV.canWeather || (own.weather === 'off' && w.there) || (age >= 0 && age < (mode === 'full' && !w.now ? 5000 : w.there === false && mode !== 'full' ? 3600000 : 600000))) return;
    w.asked = Date.now(); seen.weather = w;
    return TV.weather().then(function (r) {
      w.there = !!r.there;
      if (!r.there) w.now = null; else if (r.now !== undefined) { w.now = r.now; w.at = Date.now(); }
      offerWeather(); updateAll();
    }).catch(function () {});
  }
  // More about it, while it is selected
  function drawCard() {
    clearTimeout(cardTimer);
    card.classList.remove('shown');
    if (!focus || (focus !== stack && focus !== skyLine) || !opened) return;
    cardTimer = setTimeout(function () {
      var w = weather(), day = [];
      if (!w) return;
      if (given(w.high)) day.push(icon(UP) + Labels.name('high') + ' ' + degrees(w.high));
      if (given(w.low)) day.push(icon(DOWN) + Labels.name('low') + ' ' + degrees(w.low));
      if (given(w.rain)) day.push(icon(DROP) + Labels.name('rain') + ' ' + Math.round(w.rain) + '%');
      card.innerHTML = '<div class="now">' + icon(SKY[w.sky] || DEGREES) + '<b>' + degrees(w.temp) + '</b><p><span></span><i></i></p></div>' + (day.length ? '<div class="day"><span>' + day.join('</span><span>') + '</span></div>' : '') + (w.from === 'internet' ? '<small>Weather data by Open-Meteo.com</small>' : '');
      var words = card.querySelector('p'), word = SKY[w.sky] ? Labels.value('sky', w.sky) : '';
      text(words.firstChild, word || w.city || ''); text(words.lastChild, word ? w.city || '' : '');
      card.style.top = focus.getBoundingClientRect().bottom - $('#quick').getBoundingClientRect().top + 8 + 'px';
      card.classList.add('shown');
    }, 150);
  }
  // What is left of the sleep timer, by the second. Counted here: the TV is only asked when the menu opens and after a change.
  var counting = 0;
  function drawSleep() {
    var t = vals.time || {}, ms = Math.max(0, (t.sleepEnds || 0) - Date.now()), s = Math.ceil(ms / 1000), minutes = s ? String(Math.ceil(s / 60)) : 'off';
    clearTimeout(counting);
    if (t.sleepEnds === undefined) { sleep.hidden = true; return; }
    if (t.sleepTimer !== minutes) { t.sleepTimer = minutes; if (opened) updateAll(); }
    var was = sleep.hidden;
    sleep.hidden = !s;
    if (was !== sleep.hidden) drawWeather();
    if (!s) return text(sleep.lastChild, '');
    function two(n) { return (n < 10 ? '0' : '') + n; }
    text(sleep.lastChild, (s >= 3600 ? Math.floor(s / 3600) + ':' + two(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ':' + two(s % 60));
    if (opened) counting = setTimeout(drawSleep, ms % 1000 + 20);
  }
  // The name of the network, while its icon is selected.
  var tip = el('', '<b></b><i></i>'), tipTimer = 0;
  tip.id = 'tip'; $('#quick').appendChild(tip);
  function drawTip() {
    clearTimeout(tipTimer);
    tip.classList.remove('shown');
    if (focus !== wifi || !opened) return;
    tipTimer = setTimeout(function () { var w = Net.who(); text(tip.firstChild, w.name); text(tip.lastChild, w.note); tip.classList.add('shown'); }, 150);
  }
  function drawWifi() {
    var n = Net.signal(), key = n.kind + n.bars;
    if (wifi.key === key) return;
    wifi.key = key;
    function arc(i, d) { return '<path d="' + d + '"' + (n.bars >= i ? '' : ' opacity=".28"') + '/>'; }
    wifi.innerHTML = n.kind === 'cable' ? ICON.cable : icon(arc(3, 'M3.5 9.5a12.5 12.5 0 0117 0') + arc(2, 'M6.5 13a8 8 0 0111 0') + arc(1, 'M9.5 16.3a3.7 3.7 0 015 0') + arc(0, 'M12 19.3h.01') + (n.kind === 'off' ? '<path d="M4.5 4.5l15 15"/>' : ''));
  }
  grid.id = 'inputs';
  // The game readout: the frames the console really makes, and the rate it sends them at.
  var hero = el('', '<div class="fig"><b></b><i>FPS</i></div><div class="fig hz"><b></b><i>Hz</i></div>');
  hero.id = 'hero'; hero.hidden = true;
  var line = el(''); line.id = 'line';
  var about = el(''); about.id = 'about';
  function rule() { var e = el('rule'); main.appendChild(e); return e; }   // space between groups
  [bar, grid, skyLine].forEach(function (e) { main.appendChild(e); });
  rule(); main.appendChild(hero); var underHero = rule();

  // LG shows its game menu in the Game Optimizer picture modes; this menu then shows what matters while playing.
  function gaming() { return /game/i.test(ctx.pictureMode || ''); }
  function playing(c, k, more) { return Object.assign({ c: c, k: k, game: true, when: gaming }, more); }
  function watching() { return !gaming(); }
  function quick(spec, iconName) { spec.quick = true; var r = makeRow(spec, iconName); main.appendChild(r.el); quickRows.push(r); return r; }
  applyOwn();
  var brightness = quick({ c: 'picture', k: 'backlight', big: true, when: watching }, 'backlight');
  quick({ c: 'picture', k: 'pictureMode', name: 'picture', when: watching }, 'picture');
  quick(playing('picture', 'hdrDynamicToneMapping', { name: 'tones', when: function () { return gaming() && !/^sdr/i.test(ctx.range || ''); } }), 'hdrDynamicToneMapping');
  quick(playing('other', 'blackStabilizer', { name: 'darkAreas' }), 'blackStabilizer');
  quick(playing('picture', 'backlight', { name: 'light' }), 'backlight');
  quick(playing('other', 'gameGenre'), 'gameGenre');
  quick(playing('other', 'inputOptimization', { name: 'delay' }), 'inputOptimization');
  quick(playing('other', 'fpsCounter', { name: 'fpsShown' }), 'fpsCounter');
  var inGame = quickRows.filter(function (r) { return r.spec.game; }).map(function (r) { return specId(r.spec); });
  var underGame = rule();   // only the longer list of the game view is split in two
  quick({ c: 'sound', k: 'soundMode', name: 'sound' }, 'sound');
  quick({ act: 'lights' }, 'lights');
  quick({ name: 'screenOff', press: function () {
    // Late enough that releasing the OK button does not wake the screen again.
    close(TV.screenOff, 450);
  } }, 'screenOff');
  quick({ c: 'time', k: 'sleepTimer', when: watching }, 'sleepTimer');
  var foot = el('rule foot'); main.appendChild(foot); main.appendChild(line); main.appendChild(about);

  /* ---- what is on screen, live while the menu is open ---- */
  var live = { video: null, vrr: 'off', fps: 0, audio: '' }, stopLive = null;
  function vrr() { return live.video && live.vrr && !/^(off|fixed|none)$/i.test(live.vrr) ? live.vrr : ''; }
  function hz() { return live.video ? Math.round(live.video.frameRate || 0) : 0; }
  function startLive() {
    if (stopLive) stopLive();
    stopLive = TV.live(function (x) {
      if (x.video !== undefined) seenTv.video = x.video;
      if (unsure) {
        Object.assign(heldLive, x);
        if (plainly()) { if (x.video) takeVideo(x.video); if (x.audio) live.audio = x.audio; quickLine(); }
        if (x.fps && !hero.hidden) { live.fps = x.fps; text(hero.children[0].firstChild, String(x.fps)); }
        return;
      }
      if (x.video && plainly()) takeVideo(x.video);
      Object.assign(live, x);
      if (!ready && plainly()) quickLine();
      if (ready) { if (mode === 'quick') drawView(); else if (PAGES[current].id === 'info') updateAll(); }
    });
  }
  /* The line at the bottom does not have to wait for the rest: what is on screen is certain at once, only the picture mode
     is not. The sound comes later than the picture, so the one last heard with such a picture is shown until then. Not in a
     game mode, where the whole view depends on it, and not right after a change of input. */
  function plainly() { return !blind && !gaming() && Date.now() - cameAt > LONGEST; }
  function sort(v) { return [ctx.app, v.width, v.height, Math.round(v.frameRate || 0), rangeName((v.videoInfo || {}).hdrType)].join(' '); }
  function takeVideo(v) {
    if (live.video && sort(live.video) !== sort(v) && seen.tone[sort(v)]) live.audio = seen.tone[sort(v)];
    live.video = v;
  }
  function quickLine() { if (mode === 'quick') drawLine(true); }
  function endLive() { if (stopLive) stopLive(); stopLive = null; }

  function tag(kind, word, logo) {
    var f = logo && (fromTv.tagLogos || {})[logo];
    return '<span class="tag ' + kind + '">' + (f ? '<img src="' + f + '" alt="' + word + '">' : word) + '</span>';
  }
  function rangeName(t) {
    t = t || 'none';
    return /dolby/i.test(t) ? 'Dolby Vision' : /^(none|sdr)$/i.test(t) ? 'SDR' : /10.?(\+|p)/i.test(t) ? 'HDR10+' : /hlg/i.test(t) ? 'HLG' : /10/.test(t) ? 'HDR10' : 'HDR';
  }
  function rangeTag(i) {
    var n = rangeName(i.hdrType);
    return n === 'Dolby Vision' ? tag('vision', n, 'vision') : tag(n === 'SDR' ? '' : 'hdr', n);
  }
  function audioTag() {
    var t = live.video.connectedSource === 'HDMI' ? String(live.audio).replace(/^AUDIO_CODEC_/i, '') : '';
    return /atmos/i.test(t) ? tag('dolby', 'Dolby Atmos', 'atmos') : /dolby|ac-?[34]|truehd|mat|mlp/i.test(t) ? tag('dolby', 'Dolby Audio', 'dolby')
      : /dts/i.test(t) ? tag('dts', 'DTS') : /pcm/i.test(t) ? tag('', 'PCM') : /aac/i.test(t) ? tag('', 'AAC') : '';
  }
  function drawLine(withHz) {
    var v = live.video, html = '';
    if (v && v.width && v.height) {
      var i = v.videoInfo || {}, t = vrr();
      html = '<span class="size">' + (v.height === 2160 ? '4K' : v.height === 4320 ? '8K' : v.height + (/interlace/i.test(v.scanType) ? 'i' : 'p')) + (withHz && hz() ? ' ' + hz() + 'Hz' : '') + '</span>' + rangeTag(i);
      if (!gaming()) html += audioTag();
      if (t) html += tag('vrr', /sync/i.test(t) ? (/free/i.test(t) ? 'FreeSync' : 'G-Sync') : 'VRR');
      if (gaming() && i.allmEnabled) html += tag('', Labels.name('lowLatency'));
    }
    if (line.html !== html) { line.html = html; line.innerHTML = html; }
  }
  // The TV itself, in one quiet line below that. Only when it is switched on; the last answers are there from the first picture.
  function drawAbout() {
    var s = seen.system || {}, l = Net.link();
    about.hidden = own.tvInfo !== 'on';
    if (!about.hidden) text(about, [webOS(s.version), s.root === undefined ? '' : Labels.name(s.root ? 'rooted' : 'notRooted'), l && (l.ipAddress || s.ip)].filter(Boolean).join('  ·  '));
  }
  function readSystem() {
    if (own.tvInfo !== 'on') return;
    return TV.system().then(function (s) { seen.system = { version: s.version, root: s.root, ip: (Net.link() || {}).ipAddress }; updateAll(); });
  }
  // Which of the views it is: with the readout or without, and the inputs large or, when room is needed, in one line.
  var drawn = '', ready = false;   // ready: open, arrived and up to date
  function drawView() {
    var game = gaming(), read = !!(game && vrr() && !blind), extra = pinRows.filter(function (r) { return !r.el.hidden; }).length;
    var compact = read || (game && extra > 0), view = [game, read, compact, blind, skyPlace() === 'line'].join();
    // Another view while the menu is open comes up softly instead of jumping. Only opacity moves: one layer, no redrawing.
    if (view !== drawn && drawn && ready) main.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    drawn = view;
    main.classList.toggle('game', game);
    main.classList.toggle('compact', compact);
    // In a game the line about the TV and the lights take the room of a setting of one's own
    main.classList.toggle('tight', extra + (read && own.tvInfo === 'on' && Hue && Hue.short() ? 1 : 0) > (read ? 1 : 2));
    paintLogos();
    hero.hidden = underHero.hidden = !read;
    underGame.hidden = !game;
    if (read) { text(hero.children[0].firstChild, String(live.fps || '–')); text(hero.children[1].firstChild, String(hz() || '–')); }
    drawLine(!read); drawAbout(); drawWeather();
  }

  // The TV throws away unpacked pictures while the menu is hidden, and unpacking them again on every opening is slow:
  // a canvas keeps its pixels. They are also dimmed in there: opacity on an element costs a drawing pass of its own.
  function drawLogo(box, src, h) {
    var img = new Image(), c = document.createElement('canvas');
    c.style.height = h + 'px';
    c.paint = function (alpha) {
      if (!c.ready || c.alpha === alpha) return;   // the size is known before the picture is: painted then, it stays empty
      c.alpha = alpha;
      c.height = h * 2; c.width = Math.round(h * 2 * img.naturalWidth / img.naturalHeight);   // this also clears it
      var g = c.getContext('2d', { willReadFrequently: true });
      g.globalAlpha = alpha; g.drawImage(img, 0, 0, c.width, c.height);
    };
    img.onload = function () { c.ready = true; paintLogos(); };
    img.onerror = function () { if (c.parentNode === box) box.innerHTML = ICON.hdmi; };
    box.appendChild(c);
    img.src = src;
  }
  function paintLogos() {
    var full = own.menuBrightness / 100, small = main.classList.contains('compact');
    Object.keys(cards).forEach(function (id) {
      var c = cards[id].firstChild.firstChild;
      if (c && c.paint) c.paint(small && !cards[id].classList.contains('current') ? full / 2 : full);
    });
  }
  // Name and logo of an input: chosen on the logo page, else written in config.js, else the name typed in Glasshouse
  // (mine/names.js), else recognised by what the TV calls it.
  function look(d) {
    var mine = (window.MENU_MINE || {})[d.id] || {}, is = seen.is = seen.is || {}, name = d.label || '', typed = (window.MENU_NAMES || {})[d.id], known = mine.preset || (!mine.logo && typed && cfg.recognise(typed));
    if (!known && !mine.logo) {
      // After a restart, or with the device off, the TV only says "HDMI 4" or "N.A Game Console": then it is still what it was.
      if (name && !/^(HDMI[ _-]?\d$|N\.A\b)/i.test(name)) is[d.id] = cfg.recognise(name);
      known = is[d.id];
    }
    // "N.A Game Console": the TV knows what kind of device it is, but not which one
    var kind = /^N\.A\s+(.+)/i.exec(name);
    return Object.assign(kind ? { name: kind[1], pad: /console/i.test(kind[1]) } : {}, cfg.presets[known], typed && { name: typed }, (cfg.inputs || {})[d.id], mine);
  }
  function drawInputs() {
    offer(); redress();
    inputs.forEach(function (d) {
      var c = look(d), e = cards[d.id];
      if (c.hidden) return;
      if (!e) {
        e = cards[d.id] = el('item input', '<div class="logo"></div><div class="name"></div><i class="dot"></i>');
        e.press = function () { leaveTo(e.appId); };
        grid.appendChild(e);
      }
      var logo = c.logo || (c.pad ? 'gaming' : 'hdmi');
      if (e.logo !== logo) {
        e.logo = logo;
        e.firstChild.innerHTML = c.logo ? '' : ICON[logo];
        if (c.logo) drawLogo(e.firstChild, c.logo, c.h || 46);
      }
      e.appId = d.appId;
      text(e.children[1], c.name || d.label);
      e.classList.toggle('signal', d.signal);
      e.classList.toggle('current', d.appId === ctx.app);
    });
    paintLogos();
  }
  function inputName() {
    var m = /^hdmi(\d)/.exec(ctx.input);
    if (!m) return Labels.home();
    return nameOf('HDMI_' + m[1]);
  }
  function nameOf(id) {
    if (id === 'home') return Labels.value('lookFor', id);
    if (/^app:/.test(id)) return own.apps[id.slice(4)] || id.split('.').pop();
    var d = inputs.filter(function (x) { return x.id === id; })[0];
    return look(d || { id: id }).name || (d && d.label) || id.replace('_', ' ');
  }

  /* ---- the full panel: tabs on the left, one flat page each ---- */
  var full = $('#full'), rail = $('#rail'), fullArea = $('#full .area'), help = $('#help'), tabs = [], pages = [], current = 0, zone = 'page';
  /* ---- a room of the Hue Bridge: its switch and its brightness, and under it its color. Hue has what they show ---- */
  function lampRow(cls, html, i) {
    var row = { spec: { lamp: i }, el: el('item row ' + cls, html) };
    row.el.row = row; row.el.hidden = true;
    row.point = function () { row.press(); };   // a click anywhere on it
    row.usable = function () { return !row.el.hidden; };
    return row;
  }
  function inside(e, x) { var b = e.getBoundingClientRect(); return x.clientX >= b.left - 14 && x.clientX <= b.right + 14 && x.clientY >= b.top - 14 && x.clientY <= b.bottom + 14 && b.width ? Math.max(0, Math.min(1, (x.clientX - b.left) / b.width)) : -1; }
  /* The page has two looks: tiles, with one box below for the room that is selected, or a list, where each room and Hue Sync has a
     page of its own. Both have the same rows; what differs is which of them show. pick: the room, or 'sync', whose rows they are. */
  var lamps = { pick: 0, inside: false, timer: 0 }, NEXT = icon('<path d="M9.5 6l6 6-6 6"/>').replace('"icon"', '"icon next"');
  function listed() { return own.lampLook === 'list'; }
  function onLamps() { return mode === 'full' && PAGES[current].id === 'lights'; }
  function shows(what) { return listed() ? lamps.inside && (lamps.pick === 'sync') === (what === 'sync') : (lamps.pick === 'sync') === (what === 'sync'); }
  // With the pointer only where it rests: on the way down to the box it passes over other rooms.
  function choose(p, wait) {
    clearTimeout(lamps.timer);
    if (p === lamps.pick || (p === 'sync' && !Hue.canTune())) return;
    function go() { lamps.pick = p; Hue.spread(); updateAll(); }
    if (wait) lamps.timer = setTimeout(function () { if (onLamps() && !list) go(); }, 300); else go();
  }
  function rowOf(f) { return pages[current].rows.filter(function (r) { return r.usable() && f(r); })[0]; }
  function enterLamp(p) {   // the page of one, or in tiles the box
    clearTimeout(lamps.timer);
    lamps.pick = p; lamps.inside = listed(); Hue.spread(); updateAll();
    var r = rowOf(function (r) { return lamps.inside || r.boxed; });
    if (r) setFocus(r.el);
  }
  function leaveLamp() { lamps.inside = false; Hue.spread(); updateAll(); toCell(); }
  function toCell() { var p = lamps.pick, r = rowOf(function (r) { return r.cell === p; }) || rowOf(function (r) { return r.sync; }) || usable(pages[current].rows)[0]; if (r) setFocus(r.el); }
  function drawLamps() {   // what holds the rows goes with them
    var p = pages[PAGES.map(function (x) { return x.id; }).indexOf('lights')], s = p.view.querySelector('.scroll'), n = p.rows.filter(function (r) { return typeof r.cell === 'number' && !r.el.hidden; }).length;
    s.classList.toggle('listed', listed()); s.classList.toggle('tiled', !listed()); s.classList.toggle('many', n > 6);
    full.classList.toggle('inside', lamps.inside && onLamps());
    [].forEach.call(s.children, function (e) { if (!e.classList.contains('row')) e.hidden = ![].some.call(e.children, function (c) { return !c.hidden; }); });
  }
  function press(row, i) {
    var r = Hue.room(i);
    if (!r) return;
    if (r.busy) return ask(row, Labels.name('hueSyncing'), Labels.help('lampSync'), Labels.name('hueStopNow'), function () { closeList(); Hue.stop(); });
    Hue.change(i, { on: r.lost || !r.on });   // without power it asks the lamps to answer: the bridge finds out sooner that they are back
  }
  // A room, or Hue Sync, as a tile or as a line of the list, which has the switch as a place of its own.
  function makeCell(i) {
    var row = lampRow('cell', icon('').replace('"icon"', '"icon pic"') + '<span class="name"></span><span class="note"></span><div class="item flick"><div class="switch"><div class="knob"></div></div></div>' + NEXT, i), q = row.el.querySelector.bind(row.el), pic = q('.pic'), flick = q('.flick');
    row.el.classList.remove('row');
    row.cell = i; flick.of = row; flick.press = function () { choose(i); press(row, i); };
    function x() { return Hue && Hue.room(i); }
    row.label = function () { return i === 'sync' ? Labels.name('hueSyncing') : (x() || {}).name || ''; };
    row.help = function () { var r = x() || {}; return Labels.help(i === 'sync' ? 'cellSync' : r.busy ? 'lampSync' : r.lost ? 'lampLost' : listed() ? focus === flick ? 'lampSwitch' : 'cellOpen' : 'cellTile'); };
    row.update = function () {
      var r = i === 'sync' ? listed() && Hue && (Hue.syncing() || Hue.hasApp()) && { sync: true, on: Hue.syncing(), icon: '<circle cx="12" cy="12" r="2.200"/><path d="M12 4.500a7.500 7.500 0 017.300 9M17 17.600A7.500 7.500 0 015 14.700M4.700 10.500A7.500 7.500 0 018.500 5.400"/>' } : x(), c;
      row.el.hidden = !r || lamps.inside;
      if (!r) return;
      text(q('.name'), row.label()); text(q('.note'), r.sync ? Labels.value('sync', r.on ? 'on' : 'off') : r.busy ? Labels.name('hueSyncing') : r.lost ? Labels.name('lampLost') : r.on ? r.dim ? r.bri + '%' : Labels.value('', 'on') : listed() ? '' : Labels.value('', 'off'));
      if (pic.look !== r.icon) { pic.look = r.icon; pic.innerHTML = r.icon; }
      c = r.sync || r.lost ? '' : r.busy ? '143,176,255' : r.on ? Hue.glow(i) : '';
      row.el.classList.toggle('lit', !!c); row.el.classList.toggle('dead', !!r.lost); if (c) row.el.style.setProperty('--lit', c);
      flick.hidden = !!(r.sync || r.busy || r.lost); q('.switch').classList.toggle('on', !!r.on);
    };
    row.steps = function () { return false; };
    // Its brightness and color are wanted more often than its switch, which the box has as well
    row.press = function () { enterLamp(i); };
    row.hold = function () { if (i === 'sync') return enterLamp(i); choose(i); press(row, i); };
    return row;
  }
  function makeLamp() {
    var row = lampRow('lamp', icon('').replace('class="icon"', 'class="icon tile"') + '<span class="name"></span><div class="ctl"><span class="note"></span><span class="num"></span><div class="switch"><div class="knob"></div></div></div><div class="track"><div class="fill"></div></div>', 'lamp');
    var q = row.el.querySelector.bind(row.el), pic = q('.icon'), track = q('.track');
    function x() { return Hue && shows('room') ? Hue.room(lamps.pick) : null; }
    row.label = function () { return (x() || {}).name || ''; };
    row.help = function () { var r = x() || {}; return Labels.help(r.busy ? 'lampSync' : r.lost ? 'lampLost' : !r.on ? 'lampOff' : !r.dim ? 'lampSwitch' : r.tints.length ? 'lampTint' : 'lamp'); };
    row.update = function () {
      var r = x();
      row.el.hidden = !r;
      if (!r) return;
      var free = !r.busy && !r.lost, up = free && r.on && r.dim;
      text(q('.name'), r.name); text(q('.note'), r.busy ? Labels.name('hueSyncing') : r.lost ? Labels.name('lampLost') : ''); text(q('.num'), up ? r.bri + '%' : '');
      if (pic.look !== r.icon) { pic.look = r.icon; pic.innerHTML = r.icon; }
      row.el.classList.toggle('dead', !!r.lost); row.el.classList.toggle('up', !!up);
      q('.switch').hidden = !free; q('.switch').classList.toggle('on', r.on); track.hidden = !up;
      q('.fill').style.transform = 'scaleX(' + r.bri / 100 + ')';
    };
    row.boxed = true;
    row.steps = function () { var r = x(); return !!r && r.on && r.dim && !r.busy && !r.lost; };
    row.nudge = function (by) { var r = x(); Hue.change(lamps.pick, { bri: Math.max(1, Math.min(100, by > 0 && r.bri < 5 ? 5 : r.bri + by * 5)) }); };
    row.press = function () { press(row, lamps.pick); };
    // With the pointer: on the slider it is the brightness, anywhere else the switch.
    row.point = function (e) { var at = row.steps() ? inside(track, e) : -1; if (at >= 0) Hue.change(lamps.pick, { bri: Math.max(1, Math.round(at * 100)) }); else row.press(); };
    return row;
  }
  /* Hue Sync: whether it runs, and one button. Stopping it is up to the bridge; starting it is up to its app, which takes orders
     from nobody else. Without that app, and with nothing syncing, there is no such card. */
  function makeSync() {
    var row = lampRow('lamp sync', ICON.sync.replace('class="icon"', 'class="icon tile"') + '<span class="name"></span><div class="ctl"><span class="note"></span><span class="pill"></span></div>', -1), q = row.el.querySelector.bind(row.el);
    row.label = function () { return Labels.name('hueSyncing'); };
    row.help = function () { return Labels.help(!Hue ? 'syncOff' : Hue.starting() ? 'syncWait' : Hue.syncing() ? Hue.canTune() ? 'syncStop' : 'syncOn' : Hue.canTune() ? Hue.missed() ? 'syncMissed' : 'syncStart' : 'syncOff') + (!listed() && Hue && Hue.canTune() && !Hue.starting() ? ' ' + Labels.help('syncRight') : ''); };
    row.update = function () {
      var on = !!Hue && Hue.syncing();
      row.el.hidden = !(Hue && (on || Hue.hasApp())) || (listed() && !shows('sync')); row.el.classList.toggle('idle', !on);
      text(q('.name'), row.label()); text(q('.note'), Hue && Hue.starting() ? '' : Labels.value('sync', on ? 'on' : 'off')); text(q('.pill'), Labels.name(on ? 'stop' : !Hue || !Hue.canTune() ? 'hueOpen' : Hue.starting() ? 'starting' : 'begin'));
    };
    row.steps = function () { return false; };
    row.press = function () { if (Hue.syncing()) Hue.stop(); else if (Hue.canTune()) Hue.start(); else leaveTo(TV.syncApp); };
    row.sync = true;
    row.hold = function () { if (Hue.canTune()) enterLamp('sync'); };
    return row;
  }
  /* Every color there is, for one room: a field with all colors, pale ones further down, then the whites, then the brightness.
     The light follows at once. dx and dy move the ring; with the pointer it goes where it is clicked or dragged. */
  function openPicker(row, i) {
    var r = Hue.room(i), at = r.xy ? Light.near(r.xy) : { h: .08, s: .5 }, WARM = 500, COOL = 153, way = r.ct ? (WARM - r.ct) / (WARM - COOL) : .4, bri = r.bri, run = 0, last = 0;
    openView(row, r.name); list.note = Labels.help('picker');
    function lim(x) { return Math.max(0, Math.min(1, x)); }
    function pace() { var t = Date.now(); run = t - last < 220 ? run + 1 : 0; last = t; return run > 8 ? 3 : 1; }   // held down: quicker
    function shade(cls, name, steer, point) {
      var e = el('item shade ' + cls, '<span class="name"></span><div class="area2"><i class="ring"></i></div>'), a = e.lastChild;
      text(e.firstChild, name);
      e.steer = steer; e.press = closeList;
      e.point = function (x) { var b = a.getBoundingClientRect(); point(lim((x.clientX - b.left) / b.width), lim((x.clientY - b.top) / b.height)); };
      e.addEventListener('mousedown', function (x) { e.drag = true; e.point(x); });
      e.addEventListener('mousemove', function (x) { if (e.drag && x.buttons) e.point(x); else e.drag = false; });
      e.set = function (x, y, color, on) { var g = a.firstChild.style; g.left = x * 100 + '%'; g.top = y * 100 + '%'; g.background = color; a.firstChild.hidden = !on; };
      list.box.appendChild(e);
      return e;
    }
    var field, white, light, hue = !!r.xy;
    function draw() {
      if (field) field.set(at.h, 1 - at.s, Light.css(at.h, at.s), hue);
      if (white) white.set(way, .5, '#fff', !hue && !!Hue.room(i).ct);
      if (light) light.set(bri / 100, .5, '#fff', true);
    }
    function color() { hue = true; Hue.change(i, { tint: { xy: Light.xy(at.h, at.s) } }); draw(); }
    function warmth() { hue = false; Hue.change(i, { tint: { ct: Math.round(WARM - way * (WARM - COOL)) } }); draw(); }
    function level() { Hue.change(i, { bri: bri }); draw(); }
    if (r.color) field = shade('field2', Labels.name('tint'), function (dx, dy) {
      if (dy > 0 && at.s < .06) return false;   // past the palest: on to the whites
      var p = pace();
      if (hue) { at.h = (at.h + dx * p / 60 + 1) % 1; at.s = Math.max(.05, lim(at.s - dy * p * .08)); }
      color(); return true;
    }, function (x, y) { at.h = Math.min(.999, x); at.s = Math.max(.05, 1 - y); color(); });
    if (r.white) white = shade('white2', Labels.name('whites'), function (dx) { if (!dx) return false; if (!hue) way = lim(way + dx * pace() / 30); warmth(); return true; }, function (x) { way = x; warmth(); });
    if (r.dim) light = shade('light2', Labels.name('lampBri'), function (dx) { if (!dx) return false; bri = Math.max(1, Math.min(100, bri + dx * pace() * 2)); level(); return true; }, function (x) { bri = Math.max(1, Math.round(x * 100)); level(); });
    draw(); setFocus(hue || !white ? field || white : white); drawHelp();
  }
  function makeTint() {
    var row = lampRow('tint', '<span class="name"></span><div class="dots"></div>', 'tint'), dots = row.el.lastChild, shown = '', more = false;   // more: on the last dot, which opens all colors. The light stays as it is
    function x() { return Hue && shows('room') ? Hue.room(lamps.pick) : null; }
    row.boxed = true;
    function at(r) { var n = r.tints.map(function (t) { return t.id; }).indexOf(r.tint); return more || n < 0 && (r.ct || r.xy) ? r.tints.length : n; }
    row.label = function () { return Labels.name('tint'); };
    row.help = function () { return row.el.firstChild.textContent + '. ' + Labels.help(more ? 'tintAll' : 'tint'); };
    row.update = function () {
      var r = x(), list = r && r.on && !r.busy && !r.lost ? r.tints : [], key = list.map(function (t) { return t.id; }).join();
      row.el.hidden = !list.length; row.el.parentNode.classList.toggle('duo', !!list.length);
      if (!list.length) return;
      if (more && focus !== row.el) more = false;
      text(row.el.firstChild, more ? Labels.name('tintAll') : r.tint ? Labels.value('tint', r.tint) : Labels.name(r.ct || r.xy ? 'tintOwn' : 'tint'));
      if (key !== shown) { shown = key; dots.classList.toggle('few', list.length < 9); dots.innerHTML = list.map(function (t) { return '<i class="dot2" style="background:' + t.show + '"></i>'; }).join('') + '<i class="dot2 more"></i>'; }
      [].forEach.call(dots.children, function (d, n) { d.classList.toggle('on', n === at(r)); });
    };
    row.steps = function () { return true; };
    row.nudge = function (by) {
      var r = x(), l = r.tints, was = at(r), to = was < 0 ? (by > 0 ? 0 : l.length - 1) : was + by;
      if (to < 0 || to > l.length) return;
      more = to === l.length;
      if (!more && l[to].id !== r.tint) Hue.change(lamps.pick, { tint: l[to] }); else updateAll();
    };
    row.press = function () { more = false; row.update(); openPicker(row, lamps.pick); };
    row.point = function (e) {
      var hit = [].filter.call(dots.children, function (d) { var b = d.getBoundingClientRect(); return e.clientX >= b.left - 5 && e.clientX <= b.right + 5; })[0], t = hit && x().tints[[].indexOf.call(dots.children, hit)];
      more = false;
      if (t) Hue.change(lamps.pick, { tint: t }); else row.press();
    };
    return row;
  }

  PAGES.forEach(function (p, i) {
    var tab = el('item tab', ICON[p.id]);
    tab.index = i;
    tab.press = function () { showPage(i); enterPage(); };
    rail.appendChild(tab); tabs.push(tab);
    var v = el('view', '<div class="head"><span></span><span class="where"></span></div><div class="clip"><div class="scroll"></div></div>');
    v.hidden = true;
    v.classList.add('on-' + p.id);
    if (p.id === 'lights') { v.firstChild.insertBefore(el('arrow', ICON.back), v.firstChild.lastChild); v.firstChild.press = function () { if (lamps.inside) leaveLamp(); else if (full.classList.contains('mini')) back(); }; }
    var scroll = v.querySelector('.scroll'), card;
    var rows = p.rows.map(function (s) {
      var r = s.sync ? makeSync() : s.cell !== undefined ? makeCell(s.cell) : s.lamp ? makeLamp() : s.tint ? makeTint() : makeRow(s, s.act === 'hueForget' ? 'unlink' : '');
      if (s.sync || s.cell === 'sync' || s.lamp || s.k === 'syncMode') { card = el(s.cell ? 'cells' : 'room' + (s.k ? ' duo sets' : '')); scroll.appendChild(card); }   // what belongs together is one card
      if (s.c === 'sync' || s.act === 'syncMore') r.boxed = true;
      (s.sync || s.cell !== undefined || s.lamp || s.tint || r.boxed ? card : scroll).appendChild(r.el);
      return r;
    });
    fullArea.appendChild(v);
    pages.push({ def: p, view: v, rows: rows, at: null });
  });
  var pageTimer = 0;
  function showTabs() { tabs[PAGES.map(function (p) { return p.id; }).indexOf('lights')].hidden = own.hue !== 'on' || !TV.canHue; }
  showTabs();
  function showPage(i) {
    lamps.inside = false; if (Hue) Hue.spread();
    pages[current].view.hidden = true; tabs[current].classList.remove('current');
    current = i;
    pageLook();
    pages[i].rows.forEach(function (r) { r.update(); });
    pages[i].view.hidden = false; tabs[i].classList.add('current'); drawLamps();
    drawHead();
    // Read again once the page is settled on, not for every page passed on the way.
    clearTimeout(pageTimer);
    pageTimer = setTimeout(function () {
      if (!opened || mode !== 'full' || current !== i) return;
      var id = PAGES[i].id;
      if (id === 'network') Net.read(); else if (id === 'menu') readWeather(); else if (id === 'info') readAbout(); else if (id === 'sound') readPaired(); else if (id === 'lights') Hue.read();
      read(pages[i].rows).then(updateAll);
    }, 250);
  }
  function drawHead() {
    var p = pages[current], h = p.view.firstChild;
    text(h.querySelector('span'), p.def.id === 'lights' && lamps.inside ? lamps.pick === 'sync' ? Labels.name('hueSyncing') : (Hue.room(lamps.pick) || {}).name || '' : Labels.name(p.def.id));
    text(h.lastChild, p.def.id === 'network' ? Net.summary() : p.def.perInput ? inputName() + (ctx.signal ? ' · ' + ctx.signal : '') : '');
  }
  function enterPage() {
    var p = pages[current], rows = usable(p.rows);
    if (!rows.length) return;
    zone = 'page';
    setFocus((p.at && p.at.usable() ? p.at : rows[0]).el);
  }
  var direct = false;   // opened on the full panel from outside, as from a home screen: Back leaves instead of showing the quick menu
  // It starts at the first page, with the cursor on its icon, so that any other page is a press or two away. Only who asks
  // for a page, as with the Wi-Fi icon, is taken into it.
  var straight = -1, pointing = false;   // the page that was asked for in the quick menu: Back returns there at once. pointing: the pointer was used last
  // small: the page alone, as narrow as the quick menu, like the lists of Picture and Sound
  function openFull(page, quiet, small) {
    var enter = page >= 0;
    straight = enter ? page : -1;
    full.classList.toggle('mini', !!small);
    full.hidden = false;
    $('#quick').classList.add('away'); full.classList.remove('away');
    mode = 'full'; zone = 'page';
    showPage(enter ? page : 0);
    setFocus(tabs[current]); zone = 'rail';
    if (!quiet) readFull(enter);
    moved = false;
    if (enter) enterPage();
  }
  function readFull(enter) { readAll().then(function () { if (enter && mode === 'full' && zone === 'rail' && focus === tabs[current] && !moved) enterPage(); }); }
  function closeFull() {
    if (mode !== 'full') return;
    grow();
    full.classList.add('away'); $('#quick').classList.remove('away');
    mode = 'quick';
    pageLook();
    updateAll();
    setFocus(opener);
  }

  /* ---- pins: any setting, one press away in the quick menu ---- */
  function drawPins() {
    pinRows.forEach(function (r) { main.removeChild(r.el); quickRows.splice(quickRows.indexOf(r), 1); });
    pinRows = [];
    own.pins.forEach(function (id) {
      pages.forEach(function (p) {
        p.rows.forEach(function (r) {
          if (specId(r.spec) !== id || pinRows.some(function (x) { return x.id === id; })) return;
          var n = makeRow(Object.assign({}, r.spec, { quick: true, pinned: true, big: false, when: pinWhen(r.spec) }), ICON[r.spec.k] ? r.spec.k : p.def.id);
          n.id = id;
          main.insertBefore(n.el, foot);
          pinRows.push(n); quickRows.push(n);
        });
      });
    });
  }
  var THERE = ['picture.backlight', 'picture.pictureMode', 'sound.soundMode', 'time.sleepTimer'];   // already in the quick menu
  // What the game view already shows is not repeated below it.
  function pinWhen(s) { return function (c) { return (!s.when || s.when(c)) && !(gaming() && inGame.indexOf(specId(s)) >= 0); }; }
  function canPin(s) { return !!s.k && !s.quick && !s.map && !local[s.c] && THERE.indexOf(specId(s)) < 0; }
  function pin(row) {
    var at = pinRows.indexOf(row);   // held in the quick menu itself: it goes away from under the selection
    if (at < 0 && !canPin(row.spec)) return;
    var id = specId(row.spec), i = own.pins.indexOf(id);
    if (i >= 0) own.pins.splice(i, 1); else own.pins = own.pins.concat(id).slice(-MAX_PINS);
    saveOwn(); drawPins(); updateAll();
    if (at >= 0) { setFocus((usable(pinRows.slice(at))[0] || usable(quickRows).pop()).el); }
    drawHelp();
  }

  /* ---- focus ---- */
  var focus = null, mode = 'quick', column = 0, list = null, moved = false;
  function layout() {
    if (list) return [].map.call(list.box.children, function (e) { return [e]; });
    function els(rows) { return usable(rows).map(function (r) { return [r.el]; }); }
    if (onLamps() && zone !== 'rail') {   // tiles stand side by side, and in the list the switch beside its room
      var lines = [], tiles = [], wide = full.classList.contains('mini') ? 2 : 3;
      usable(pages[current].rows).forEach(function (r) {
        var f = r.cell !== undefined && r.el.querySelector('.flick');
        if (r.cell === undefined) lines.push([r.el]); else if (listed()) lines.push(f.hidden ? [r.el] : [r.el, f]);
        else { if (tiles.length % wide === 0) lines.push([]); tiles.push(r); lines[lines.length - 1].push(r.el); }
      });
      return lines;
    }
    if (mode === 'full') return zone === 'rail' ? tabs.filter(function (t) { return !t.hidden; }).map(function (t) { return [t]; }) : els(pages[current].rows);
    var c = [].slice.call(grid.children), out = [];
    var wide = main.classList.contains('compact') ? 4 : 2;
    for (var i = 0; i < c.length; i += wide) out.push(c.slice(i, i + wide));
    if (!skyLine.hidden) out.push([skyLine]);
    return [sky.hidden ? [wifi, gear] : [stack, wifi, gear]].concat(out, els(quickRows));
  }
  function drawHelp() {
    if (mode !== 'full') return;
    var r = list ? list.row : focus && (focus.row || focus.of), id = r && r.spec.k && specId(r.spec);
    var slow = !!r && !!r.slow && r.slow(list && focus ? focus.val : undefined);
    help.classList.toggle('warn', slow);
    text(help.firstChild, slow ? Labels.help('slowLook') : list && list.note !== undefined ? list.note : r ? r.help() : '');
    text(help.lastChild, r && !list && canPin(r.spec) ? Labels.hold(own.pins.indexOf(id) >= 0) : '');
  }
  function setFocus(e) {
    if (!e || e === focus) return;
    if (focus) { focus.classList.remove('focus'); if (focus.parentNode) focus.parentNode.classList.remove('here'); if (focus.input) focus.input.blur(); }
    grow();
    focus = e;
    if (e.input) e.input.focus();   // brings up the TV's keyboard
    e.classList.add('focus');
    if (mode === 'full' && !list && e.row) pages[current].at = e.row;
    drawTip(); drawCard();
    if ((e === wifi || e === gear) && opened) { full.hidden = false; readAll(); }   // so the full panel is ready the moment it opens
    var s = e.parentNode, whole = e;
    if (s.classList.contains('room')) { s.classList.add('here'); if (!s.classList.contains('sets')) whole = s; }   // the whole card comes into view
    while (s && !s.classList.contains('scroll') && s !== bar && s !== document.body) s = s.parentNode;
    if (s && s.classList.contains('scroll')) {
      var h = s.parentNode.clientHeight, y = s.y || 0, from = s.getBoundingClientRect().top, at = whole.getBoundingClientRect(), top = Math.round(at.top - from), bottom = Math.round(at.bottom - from);
      if (whole.offsetTop < 12) top = 0;
      if (top < y) y = top; else if (bottom > y + h) y = bottom - h;
      if (y !== s.y) { s.y = y; s.style.transform = 'translate3d(0,' + -y + 'px,0)'; }
    }
    drawHelp();
    if (onLamps() && !list && !listed() && e.row) { if (e.row.cell !== undefined || e.row.sync) choose(e.row.sync ? 'sync' : e.row.cell, pointing); else clearTimeout(lamps.timer); }
  }
  // A row can stop applying while it is selected, for instance after a change of picture mode.
  function keepFocus() {
    if (list || !focus || !focus.row || focus.row.usable()) return;
    if (mode === 'quick') return setFocus(start());
    var g = layout(); if (g.length) setFocus(g[0][0]);
  }
  function move(dx, dy) {
    moved = true;
    if (list && focus && focus.steer && focus.steer(dx, dy)) return;   // a field of its own, such as the colors
    var g = layout(), r = -1, c = 0;
    g.forEach(function (line, i) { var j = line.indexOf(focus); if (j >= 0) { r = i; c = j; } });
    if (dx) {
      if (list) { if (dx < 0) closeList(); return; }
      if (mode === 'full' && zone === 'rail') { if (dx > 0) enterPage(); return; }
      if (focus.row && focus.row.nudge && focus.row.steps()) return focus.row.nudge(dx);
      if (onLamps() && r >= 0 && g[r][c + dx]) { column = c + dx; return setFocus(g[r][column]); }
      if (onLamps() && dx > 0 && focus.row && focus.row.sync && !listed()) return focus.row.hold();   // to what it is set to
      if (mode === 'full') { if (dx < 0) toRail(); return; }
      var to = r >= 0 && g[r][c + dx];
      if (to) { column = r ? c + dx : to === gear ? 1 : 0; setFocus(to); }
      return;
    }
    if (!g.length) return;
    if (r > 0 && g[r].length > 1 || mode === 'full') column = c;   // not from the bar: coming back down lands where it left
    if (dy < 0 && onLamps() && !listed() && focus.row && focus.row.boxed && g[r - 1] && !g[r - 1][0].row.boxed) return toCell();   // out of the box: to the room it is of
    var line = g[(r + dy + g.length) % g.length];   // past either end comes the other one
    setFocus(line.indexOf(gear) >= 0 ? gear : line[Math.min(column, line.length - 1)]);   // the bar is entered at the gear
    if (mode === 'full' && zone === 'rail' && !list) showPage(focus.index);
  }
  function toRail() { if (onLamps() && lamps.inside) return leaveLamp(); if (full.classList.contains('mini')) return closeFull(); zone = 'rail'; setFocus(tabs[current]); }
  function back() {
    if (list) closeList();
    else if (onLamps() && lamps.inside) leaveLamp();
    // With the pointer the icons are no step on the way: it would select the page again as soon as it moves a little.
    else if (mode === 'full') { if (zone === 'page' && !pointing && current !== straight) toRail(); else if (direct) close(); else closeFull(); }
    else close();
  }

  /* ---- the list of a setting's values ---- */
  function openView(row, title) {
    if (list) dropView();
    var under = mode === 'full' ? pages[current].view : main;
    var v = el('view', '<div class="head">' + ICON.back + '<span></span></div><div class="clip"><div class="scroll"></div></div>'), box = v.querySelector('.scroll');
    text(v.firstChild.lastChild, title);
    v.firstChild.press = closeList;
    list = { row: row, view: v, under: under, box: box, stop: null };
    under.hidden = true;
    under.parentNode.appendChild(v);
    return box;
  }
  function dropView() {
    var l = list;
    list = null;
    if (l.stop) l.stop();
    l.under.hidden = false; l.view.parentNode.removeChild(l.view);
    return l;
  }
  function option(label, press, right) {
    var e = el('item option', '<span class="name"></span><span class="ctl"></span>');
    text(e.firstChild, label);
    e.lastChild.innerHTML = right || '';
    e.press = press;
    list.box.appendChild(e);
    return e;
  }
  // Anything that cannot be taken back asks first, with Cancel selected.
  function ask(row, title, note, label, action) {
    openView(row, title); list.note = note;
    var no = option(Labels.name('cancel'), closeList);
    option(label, action);
    setFocus(no); drawHelp();
  }
  function sure(row, help, label, action) { ask(row, row.label(), Labels.help(help), Labels.name(label), action); }
  function field(place, value, done) {
    var e = el('item field', '<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false">');
    e.input = e.firstChild; e.input.placeholder = place; e.input.value = value || '';
    e.press = done;
    list.box.appendChild(e);
    return e;
  }
  function openList(row) {
    var box = openView(row, row.label()), on = null;
    row.values().forEach(function (x) {
      var e = el('item option', '<span class="name"></span>' + ICON.check);
      e.val = x;
      text(e.firstChild, row.word(x));
      if (mark(row.spec.k, x)) e.insertAdjacentHTML('afterbegin', mark(row.spec.k, x));
      if (x === row.value()) on = e;
      // The list stays open, so modes can be compared against the picture behind it.
      e.press = function () { if (x === row.value()) closeList(); else row.write(x); };
      box.appendChild(e);
    });
    drawList();
    setFocus(on || box.firstChild);
  }
  function drawList() { if (list) [].forEach.call(list.box.children, function (e) { if (e.val !== undefined) e.classList.toggle('on', e.val === list.row.value()); }); }
  function closeList() {
    if (!list) return;
    var l = dropView();
    setFocus(l.row.usable() ? l.row.el : layout()[0][0]);
  }

  function usable(rows) { return rows.filter(function (r) { return r.usable(); }); }
  function visibleRows() { return mode === 'full' ? pages[current].rows : quickRows; }
  function updateAll() {
    visibleRows().forEach(function (r) { r.update(); });   // the others are drawn when they come on screen
    if (onLamps()) drawLamps();
    if (mode === 'full') drawHead(); else drawView();
    drawList(); keepFocus(); drawHelp();
  }

  /* ---- reading the TV: on opening and after a change, nothing runs while hidden ---- */
  function read(rows) {
    var groups = {}, mine = session, now = turn;
    rows.forEach(function (r) {
      var s = r.spec;
      if (!s.k || local[s.c] || guarded(s.c)) return;   // read once it is certain: see decided
      var id = s.c + (s.app ? '@' : '');
      groups[id] = groups[id] || { c: s.c, app: s.app ? ctx.app : null, keys: [] };
      (s.needs || [s.k]).forEach(function (k) { if (groups[id].keys.indexOf(k) < 0) groups[id].keys.push(k); });
    });
    return Promise.all(Object.keys(groups).map(function (id) {
      var g = groups[id];
      if (id.slice(-1) === '@' && !g.app) return;
      return Promise.all([TV.get(g.c, g.keys, g.app), TV.describe(g.c, g.keys, g.app)]).then(function (r) {
        if (guarded(g.c) || (byMode(g.c) && now !== turn)) return;   // the input or the picture mode changed in the meantime
        var v = r[0].values, dim = r[0].dimension;
        Object.keys(v).forEach(function (k) { if (TV.busy(g.c, k === 'sleepEnds' ? 'sleepTimer' : k)) delete v[k]; });
        put(vals, g.c, v); put(desc, g.c, r[1]);
        if (g.c === 'time') drawSleep();
        if (mine === session) g.keys.forEach(function (k) { known[g.c + '.' + k] = mine; });
        if (g.c === 'picture' && !g.app) {
          ctx.input = dim.input || '';
          if (dim.dynamicRange) setRange(dim.dynamicRange);   // only some keys come with it
          if (vals.picture.pictureMode) ctx.pictureMode = vals.picture.pictureMode;
        }
      }).catch(function () {});
    }));
  }
  function everyRow(category) {
    var all = quickRows.slice();
    pages.forEach(function (p) { all = all.concat(p.rows); });
    return category ? all.filter(function (r) { return category.indexOf(r.spec.c) >= 0; }) : all;
  }
  var reading = null, allRead = -1, readAt = 0;
  function readAll() {
    // Coming from the gear it was read a moment ago: not twice, the slide to the full panel stays smooth.
    if (!reading && allRead === session && Date.now() - readAt < 5000) return Promise.resolve();
    var mine = session;
    return reading || (reading = read(everyRow()).then(function () { reading = null; allRead = mine; readAt = Date.now(); updateAll(); }));
  }
  // One setting can change others, and the TV can refuse a value: what it says afterwards is what is shown.
  var rereadTimer = 0, dirty = [];
  function rereadSoon(spec) {
    dirty.push(spec.k === 'pictureMode' ? 'all' : spec.c);
    clearTimeout(rereadTimer);
    rereadTimer = setTimeout(function () { var c = dirty; dirty = []; read((c.indexOf('all') >= 0 ? everyRow() : visibleRows().filter(function (r) { return c.indexOf(r.spec.c) >= 0; })).concat(quickRows)).then(updateAll); }, 350);
  }
  function readInput() {
    var was = ctx.app;   // another input meanwhile: the answer is older than what is known by now
    return Promise.all([TV.inputs(), TV.foreground().catch(function () { return ''; })]).then(function (r) {
      inputs = r[0];
      if (r[1] && r[1] !== ctx.app && was === ctx.app) goTo(r[1]); else drawInputs();
    }).catch(function () {});
  }
  // Every question to the TV holds this page up for a moment, and ten at once would spoil the opening. So they are
  // asked once the panel has stopped, one group per turn, what decides the view first.
  function of(c) { return read((mode === 'full' ? everyRow() : quickRows).filter(function (r) { return r.spec.k && r.spec.c === c; })); }
  function decide() { return [readInput, function () { return of('picture'); }, function () { return of('other'); }]; }
  // Nothing is remembered of this view: all of it is read, and shown in one go.
  function learn(mine) {
    return Promise.all(['picture', 'other', 'sound', 'time'].map(of)).then(function () { if (still(mine) && blind) { blind = false; updateAll(); } });
  }
  function refresh(mine) {
    // What decides the view is put on screen in one go, not piece by piece. Not certain yet: it comes by itself.
    var first = unsure ? [] : decide(), heard = [];
    var steps = first.map(function (f) { return function () {
      heard.push(f());
      return heard.length === first.length ? Promise.all(heard).then(function () { arrived(mine); }) : null;
    }; }).concat([function () { startLive(); },
      function () { return of('sound').then(updateAll); }, function () { return of('time').then(updateAll); },
      function () { return Net.status().then(readSystem); },
      function () { return Hue.read(); },
      function () { return TV.clock().then(function (r) { region = r; drawClock(); }).catch(function () {}); },
      readWeather
    ]);
    return new Promise(function (ok) {
      var all = [];
      (function next() {
        if (!still(mine)) return ok();
        if (!steps.length) return Promise.all(all).then(ok);
        all.push(steps.shift()());
        setTimeout(next, 16);
      })();
    });
  }

  /* ---- network: everything on one page, and nothing covers the picture ---- */
  var DNS = { cloudflare: ['1.1.1.1', '1.0.0.1'], quad9: ['9.9.9.9', '149.112.112.112'], adguard: ['94.140.14.14', '94.140.15.15'], google: ['8.8.8.8', '8.8.4.4'] };
  // Four numbers up to 255; the first one also not 0, not 127 (the TV itself), and not above 223 (no single device)
  var ADDRESS = /^(?!0|127\.|22[4-9]|2[3-5]\d)((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(?!$)|$)){4}$/;
  var Net = (function () {
    var st = {}, nets = [], macs = {}, joining = '', failed = '', timer = 0, searching = 0, settling = 0;
    vals.net = {}; desc.net = {};
    function link() { return st.wired && st.wired.state === 'connected' ? st.wired : st.wifi && st.wifi.state === 'connected' ? st.wifi : null; }
    function mac() { return macs[link() === st.wired ? 'wired' : 'wifi'] || ''; }
    function ssid() { var l = link(); return l && l.ssid; }
    function id(n) { return n.ssid + (n.band || ''); }
    function here(n) { return n.ssid === ssid() && !!link().ipAddress && (!n.band || n.band === TV.net.band(link().connectedFrequency)); }
    function title(n) { return n.name + (n.band ? ' · ' + n.band : ''); }
    function same(d) { var l = link() || {}; return d[0] === l.dns1; }
    function take(r) {
      st = r;
      var l = link(), dns = 'auto';
      Object.keys(DNS).forEach(function (k) { if (same(DNS[k])) dns = k; });
      if (l && dns === 'auto' && l.dns1 && l.dns1 !== l.gateway) {
        dns = l.dns1;
        // An address of one's own stays among the choices when another is picked
        var mine = [l.dns1, l.dns2].filter(Boolean);
        if (String(own.dns) !== String(mine)) { own.dns = mine; keep('quickMenu', kept()); }
      }
      // The TV may only say "not connected" after it was switched off here: then off is what it is, until it connects
      // or is switched on again. Just after switching it on, the TV can still answer with the old state.
      if (st.wifi && st.wifi.state === 'connected' && Date.now() > settling) own.wifiOff = false;
      vals.net = { wifi: own.wifiOff || (st.wifiOff && Date.now() > settling) ? 'off' : 'on' };
      desc.net = { wifi: choice(['on', 'off']) };
      if (l) {
        vals.net.fixed = l.method === 'manual' ? 'on' : 'off'; vals.net.dns = dns;
        desc.net.fixed = choice(['on', 'off']);
        desc.net.dns = choice(['auto'].concat(Object.keys(DNS), own.dns && own.dns[0] !== l.gateway ? own.dns[0] : []));
      }
      drawWifi(); updateAll();
    }
    function status() { return TV.net.status().then(take).catch(function () {}); }
    function read() {
      status();
      if (!mac()) TV.net.mac().then(function (r) {
        ['wired', 'wifi'].forEach(function (k) { macs[k] = ((r[k + 'Info'] || {}).macAddress || '').toUpperCase(); });
        updateAll();
      }).catch(function () {});
      look(5);
    }
    // The TV answers at once with what it remembers, often only the network in use, and starts to search. That takes it
    // almost five seconds, so it is asked a few times, as long as this page is there.
    function look(more) {
      clearTimeout(searching);
      if (more) searching = setTimeout(function () { if (opened && mode === 'full' && PAGES[current].id === 'network') look(more - 1); }, 1500);
      TV.net.scan().then(function (n) {
        // While one of them is selected the order stays, so OK never lands on another network.
        var was = focus && focus.row && focus.row.spec.act === 'net' ? nets.map(id) : [];
        function place(x) { var i = was.indexOf(id(x)); return i < 0 ? 99 : i; }
        // The one in use, then the saved ones, then the strongest. The bands of one network stay together.
        var of = {};
        n.forEach(function (x) { var o = of[x.ssid] = of[x.ssid] || { saved: 0, bars: 0 }; if (x.profile !== undefined) o.saved = 1; o.bars = Math.max(o.bars, x.bars); });
        nets = n.sort(function (a, b) {
          var p = of[a.ssid], q = of[b.ssid];
          return place(a) - place(b) || (b.ssid === ssid()) - (a.ssid === ssid()) || q.saved - p.saved || q.bars - p.bars || (a.ssid < b.ssid ? -1 : a.ssid > b.ssid ? 1 : 0) ||
            here(b) - here(a) || (b.profile !== undefined) - (a.profile !== undefined) || b.bars - a.bars;
        });
        updateAll();
      }).catch(function () {});
    }
    function lost(n) { joining = ''; failed = id(n); updateAll(); status(); }
    // Joining takes a few seconds: look until it is there, or say that it failed.
    function watch(n, left) {
      clearTimeout(timer);
      timer = setTimeout(function () {
        status().then(function () {
          if (here(n)) { joining = failed = ''; read(); }
          else if (left) watch(n, left - 1); else lost(n);
        });
      }, 1000);
    }
    function join(n, key) {
      joining = id(n); failed = '';
      if (list) closeList();
      updateAll();
      TV.net.join(n, key).then(function () { watch(n, 20); }, function () { lost(n); });
    }
    function password(row, n) {
      openView(row, n.name ? title(n) : Labels.name('otherNet'));
      list.note = Labels.help('password');
      var name = n.hidden && field(Labels.name('ssid'), '', function () { setFocus(key); });
      var key = field(Labels.name('password'), '', go);
      option(Labels.name('join'), go);
      function go() {
        if (name) n.ssid = name.input.value.trim();
        if (n.ssid && (key.input.value.length >= 8 || (n.hidden && !key.input.value))) join(n, key.input.value);
        else setFocus(n.ssid ? key : name);
      }
      setFocus(name || key);
    }
    function address(l) { return { method: 'manual', address: l.ipAddress, netmask: l.netmask, gateway: l.gateway, ssid: l.ssid }; }
    function send(p) {
      var l = link(), dns = [l.dns1, l.dns2].filter(Boolean);
      if (!p.ssid) delete p.ssid;
      // A fixed address does not bring name servers with it: keep the ones in use.
      return TV.net.ip(p).then(function () { if (p.method === 'manual' && dns.length) return TV.net.dns(dns, l.ssid); }).catch(function () {}).then(function () { setTimeout(read, 1500); });
    }
    return {
      read: read, status: status, link: link, password: password, take: take,
      signal: function () {
        var l = link();
        if (l && l === st.wired) return { kind: 'cable', bars: 3 };
        if (vals.net.wifi === 'off') return { kind: 'off', bars: -1 };
        return { kind: 'wifi', bars: l ? (st.bars === undefined ? 3 : st.bars) : -1 };
      },
      who: function () {
        var l = link(), wired = l && l === st.wired;
        if (!l) return { name: Labels.name('wifi'), note: vals.net.wifi === 'off' ? Labels.value('', 'off') : Labels.name('offline') };
        return { name: wired ? Labels.name('cable') : l.displayName || ssid() || Labels.name('wifi'), note: wired ? Labels.name(l.onInternet === 'yes' ? 'online' : 'noInternet') : Net.summary() };
      },
      summary: function () {
        var l = link();
        if (!l) return Labels.name('offline');
        return Labels.name(l.onInternet === 'yes' ? 'online' : 'noInternet') + ' · ' + (l === st.wired ? Labels.name('cable') : TV.net.band(l.connectedFrequency));
      },
      state: function () { return { wifi: st.wifi && { state: st.wifi.state }, wired: st.wired && { state: st.wired.state }, bars: st.bars, wifiOff: st.wifiOff }; },
      net: function (i) { return vals.net.wifi === 'on' ? nets[i] : null; },
      show: function (n) {
        var word = joining === id(n) ? 'joining' : here(n) ? 'connected' : failed === id(n) ? 'failed' : n.profile !== undefined ? 'saved' : '';
        return (n.band ? '<span class="band">' + n.band + '</span>' : '') + (word ? plain(Labels.name(word)) : n.security ? ICON.lock : '') + bars(n.bars);
      },
      press: function (n, row) {
        if (here(n) || (n.profile !== undefined && failed === id(n))) {
          ask(row, title(n), Labels.help('forget'), Labels.name('forget'), function () { closeList(); TV.net.forget(n.profile).catch(function () {}).then(read); });
        } else if (n.profile !== undefined || !n.security) join(n); else password(row, n);
      },
      mac: mac,
      editIp: function (row) {
        var l = link(); if (!l || l.method !== 'manual') return;
        openView(row, Labels.name('ip')); list.note = Labels.help('ip');
        var f = field('192.168.0.10', l.ipAddress, go);
        option(Labels.name('save'), go);
        function go() {
          var v = f.input.value.trim();
          if (!ADDRESS.test(v)) return setFocus(f);
          // The connection can be gone, or be another one, since this was opened
          if (!link() || ssid() !== l.ssid) { list.note = Labels.name('offline'); return drawHelp(); }
          closeList(); var p = address(link()); p.address = v; send(p);
        }
        setFocus(f);
      },
      write: function (k, v) {
        var l = link();
        if (k === 'wifi') {
          own.wifiOff = v === 'off'; saveOwn();
          settling = Date.now() + (v === 'on' ? 10000 : 3000); nets = []; joining = failed = '';
          TV.net.power(v === 'on').catch(function () { own.wifiOff = false; saveOwn(); settling = 0; }).then(function () {
            // Connecting again takes some seconds: look a few times.
            (v === 'on' ? [1500, 5000, 10500] : [3200]).forEach(function (ms) { setTimeout(function () { if (opened) read(); }, ms); });
          });
        }
        else if (!l) return;
        else if (k === 'fixed') send(v === 'on' ? address(l) : { method: 'dhcp', ssid: l.ssid });
        else if (k === 'dns') TV.net.dns(DNS[v] || (v === 'auto' ? [l.gateway] : own.dns), l.ssid).catch(function () {}).then(function () { setTimeout(status, 1000); });
      }
    };
  })();

  /* ---- Bluetooth sound ---- */
  var paired = [];
  function readPaired() { return TV.bt.paired().then(function (d) { paired = d; updateAll(); }).catch(function () {}); }
  function openBluetooth(row) {
    openView(row, Labels.name('bluetooth')); list.note = Labels.help('btSearch');
    var mine = list, seen = {};
    function add(d, known) {
      if (list !== mine || seen[d.address] || !d.name) return;
      seen[d.address] = true;
      var on = d.state === 'connected';
      var e = option(d.name, function () {
        e.lastChild.innerHTML = plain(Labels.name('joining'));
        TV.bt[on ? 'disconnect' : 'connect'](d.address).then(function () { return readPaired(); }).then(function () { if (list === mine) closeList(); },
          function () { e.lastChild.innerHTML = plain(Labels.name('failed')); });
      }, known ? plain(Labels.name(on ? 'connected' : 'saved')) : '');
      if (!focus || !mine.box.contains(focus)) setFocus(e);
    }
    paired.forEach(function (d) { add(d, true); });
    if (!mine.box.firstChild) { var none = option(Labels.name('searching'), closeList); setFocus(none); }
    mine.stop = TV.bt.search(function (d) { if (none) { seen = {}; none.hidden = true; } add(d); if (none && focus === none) setFocus(mine.box.lastChild); });
    drawHelp();
  }

  /* ---- about the picture and the TV ---- */
  var seenTv = { video: null, system: {} };
  function readAbout() { TV.about().then(function (a) { seenTv = a; updateAll(); }); }

  /* ---- opening and closing ---- */
  var opened = false, closing = 0, leaving = null, going = '', ticking = 0, active = 0;
  // After two minutes without a press the TV closes any menu for good, and the next opening has to load it again:
  // it goes away by itself just before, and stays ready.
  var IDLE = 108000;
  function start() {
    var first = grid.querySelector('.current') || (brightness.usable() && brightness.el);
    return first || (usable(quickRows)[0] || { el: gear }).el;
  }
  function tick() { drawClock(); if (Date.now() - active > IDLE) close(); }
  ['keydown', 'mousemove', 'mousedown', 'wheel', 'input'].forEach(function (n) { document.addEventListener(n, function () { active = Date.now(); }, true); });
  // The last things seen on each input are kept, so the menu opens complete and at once, and what changed since is
  // corrected a moment later. Nothing is changed from them: see whenKnown.
  var seen = recollect('quickMenuSeen');
  seen.by = seen.by || {}; seen.last = seen.last || {}; seen.light = seen.light || {};
  seen.tone = seen.tone || {}; seen.line = seen.line || {};   // the sound heard with a picture, and the picture last seen in a mode
  /* ---- the lights in the rooms, through the Hue Bridge ---- */
  var ROOMS = {
    bed: '<path d="M3.500 18.500v-5a2 2 0 012-2h13a2 2 0 012 2v5M3.500 16h17M6 11.500V8a2 2 0 012-2h8a2 2 0 012 2v3.500"/>', sofa: '<path d="M5.500 11V8.500a2 2 0 012-2h9a2 2 0 012 2V11M5.800 14v-1.200a1.900 1.900 0 10-2.300 1.800V18h17v-3.400a1.900 1.900 0 10-2.300-1.800V14z"/>',
    bath: '<path d="M3.500 12.500h17v1.500a4.500 4.500 0 01-4.500 4.500H8A4.500 4.500 0 013.500 14zM6 12.500V6.800a2 2 0 014 0M7.500 18.500V20M16.500 18.500V20"/>', food: '<path d="M7.500 4v6a2 2 0 01-4 0V4M5.500 12v8M5.500 4v5M17 20v-6h-2.500c0-5 .8-8.500 2.500-10z"/>',
    desk: '<rect x="3.500" y="5" width="17" height="11" rx="2"/><path d="M12 16v3.500M8.500 19.500h7"/>', lamp: '<path d="M8.500 4h7l3 7.500h-13zM12 11.500V20M8.500 20h7"/>'
  };
  function kindOf(k) { return /bed|nursery|guest/.test(k) ? 'bed' : /living|lounge|tv|recreation|man_cave/.test(k) ? 'sofa' : /bath|toilet/.test(k) ? 'bath' : /kitchen|dining/.test(k) ? 'food' : /office|studio|computer|gym/.test(k) ? 'desk' : 'lamp'; }
  // The colors to choose from: whites by their warmth (mirek), the others by their place in the color space of light.
  var TINTS = [{ id: 'candle', ct: 454, show: '#ffb066' }, { id: 'warm', ct: 366, show: '#ffd2a0' }, { id: 'neutral', ct: 250, show: '#fff1e0' }, { id: 'cool', ct: 156, show: '#dfeaff' },
    { id: 'red', xy: [.675, .322], show: '#ff3b30' }, { id: 'orange', xy: [.58, .39], show: '#ff8a1f' }, { id: 'green', xy: [.21, .66], show: '#34c759' }, { id: 'teal', xy: [.17, .37], show: '#2fd3d3' },
    { id: 'blue', xy: [.155, .08], show: '#2f6bff' }, { id: 'purple', xy: [.245, .1], show: '#9a4dff' }, { id: 'pink', xy: [.42, .2], show: '#ff4fa3' }];
  // Between a color on the screen and its place in the color space of light (CIE xy), which is what a lamp understands.
  var Light = (function () {
    function rgb(h, s) { return [0, 1, 2].map(function (n) { var k = (n === 0 ? 5 : n === 1 ? 3 : 1), x = (k + h * 6) % 6; return 1 - s * Math.max(0, Math.min(x, 4 - x, 1)); }); }
    function xy(h, s) {
      var c = rgb(h, s).map(function (v) { return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
      var X = c[0] * .664511 + c[1] * .154324 + c[2] * .162028, Y = c[0] * .283881 + c[1] * .668433 + c[2] * .047685, Z = c[0] * .000088 + c[1] * .07231 + c[2] * .986039, t = X + Y + Z;
      return [X / t, Y / t].map(function (v) { return Math.round(v * 10000) / 10000; });
    }
    function near(p) {
      var H = 0, S = 20, far = 9;
      function look(h, s) { var q = xy((h + 120) % 120 / 120, s / 20), d = Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2); if (d < far) { far = d; H = (h + 120) % 120; S = s; } }
      var h, s, a, b;
      for (h = 0; h < 120; h += 6) for (s = 2; s <= 20; s += 3) look(h, s);   // roughly first, then around the best: a TV is slow at this
      for (var again = 0; again < 2; again++) { a = H; b = S; for (h = a - 6; h <= a + 6; h++) for (s = Math.max(1, b - 3); s <= Math.min(20, b + 3); s++) look(h, s); }
      return { h: H / 120, s: S / 20 };
    }
    return { xy: xy, near: near, css: function (h, s) { return 'rgb(' + rgb(h, s).map(function (v) { return Math.round(v * 255); }).join(',') + ')'; } };
  })();
  var Hue = (function () {
    var now = seen.hue || {}, wrong = '', touched = {}, timer = 0, reading = false, sync = seen.tuned || {}, askedAt = 0, asking = false, begun = 0, miss = false, open = false, want = {}, sending = false;
    now.rooms = now.rooms || [];
    function on() { return own.hue === 'on' && TV.canHue; }
    function onPage() { return opened && mode === 'full' && PAGES[current].id === 'lights'; }
    function tints(r) { return TINTS.filter(function (t) { return t.ct ? r.white : r.color; }); }
    function nearest(r) {
      var best = '', far = 1;
      tints(r).forEach(function (t) {
        var d = t.ct ? r.ct ? Math.abs(t.ct - r.ct) / 20 : 1 : r.xy ? Math.sqrt(Math.pow(t.xy[0] - r.xy[0], 2) + Math.pow(t.xy[1] - r.xy[1], 2)) / .025 : 1;
        if (d < far) { far = d; best = t.id; }
      });
      return best;
    }
    function take(s) {
      var was = {}; wrong = '';
      now.rooms.forEach(function (r) { was[r.id] = r; });
      now = { linked: !!s.linked, sync: s.sync || '', rooms: (s.rooms || []).slice(0, 20).map(function (r) { var mine = Date.now() - (touched[r.id] || 0) < 2500 && was[r.id]; if (mine) mine.lost = r.lost; return mine || r; }) };   // what was changed a moment ago is truer than what the bridge says
      seen.hue = now; spread(); updateAll();
    }
    function failed(e) { wrong = e.why === 'refused' || e.why === 'unlinked' ? 'refused' : 'gone'; if (wrong === 'refused') now = { linked: false, rooms: [], sync: '' }; updateAll(); }
    function read() {
      clearTimeout(timer);
      if (!on() || reading) return Promise.resolve();
      reading = true;
      TV.appTitle(TV.syncApp).then(function (t) { return !!t; }, function () { return false; }).then(function (is) { if (seen.syncApp !== is) { seen.syncApp = is; spread(); updateAll(); } });
      if (onPage() && now.linked) readTuned();
      return TV.hue({ do: 'look' }).then(take, failed).then(function () { reading = false; if (onPage()) timer = setTimeout(function () { if (onPage()) read(); }, 2500); });
    }
    /* What Hue Sync is set to, and starting it: through Glasshouse, see tools/hue.js. Asked for less often than the lights. */
    function offered() { return on() && !!now.linked && !!sync.can && !!(seen.syncApp || now.sync); }
    function spread() {
      var s = sync.set || {}, back = String(s.mode) === '1' ? 'games' : 'video', v = {}, d = {}, there = offered();
      function has(k, value, what, more) { if (value === undefined) return; v[k] = value; d[k] = what; what.visible = there && shows('sync') && (!more || open || listed()); }
      function flip(x) { return x === undefined ? x : x ? 'on' : 'off'; }
      has('syncMode', s.mode === undefined ? s.mode : String(s.mode), choice(['0', '1']));
      has('syncLevel', s.level, { active: true, min: 0, max: 100 });
      has('syncPower', s.power, choice([0, 1, 2, 3]));
      has('syncBack', flip(s[back]), choice(['on', 'off']), true);
      if ((s.areas || []).length > 1) has('syncArea', s.area, choice(s.areas.map(function (a) { return a.id; })), true);
      has('syncAuto', flip(s.auto), choice(['on', 'off']), true);
      vals.sync = v; desc.sync = d;
    }
    function heard(r) { if (sending) return; sync = seen.tuned = { can: !!r.can, set: r.set || {} }; spread(); updateAll(); if (onLamps() && !list && !listed() && focus.row && focus.row.sync) choose('sync'); }
    function readTuned() {
      if (asking || sending || Date.now() - askedAt < 6000) return;
      asking = true;
      TV.hue({ do: 'tuned' }).then(heard, function () {}).then(function () { asking = false; askedAt = Date.now(); });
    }
    // One at a time, and of each only the last value: Hue Sync needs about a second for one.
    function send() {
      var k = Object.keys(want)[0], v = want[k], left;
      if (k === undefined) return;
      delete want[k]; sending = true;
      TV.hue({ do: 'tune', key: k, value: v }).catch(function () { return TV.hue({ do: 'tuned' }); }).then(function (r) { left = r; }, function () {}).then(function () { sending = false; if (Object.keys(want).length) send(); else if (left) heard(left); });
    }
    function tune(k, v) {
      var s = sync.set, key = { syncMode: 'mode', syncLevel: 'level', syncPower: 'power', syncArea: 'area', syncAuto: 'auto', syncBack: String(s.mode) === '1' ? 'games' : 'video' }[k];
      if (k === 'syncBack' || k === 'syncAuto') v = v === 'on';
      s[key] = v; want[key] = v; spread();
      if (!sending) send();
    }
    function start() {
      if (begun) return;
      var mine = begun = Date.now(); miss = false; updateAll();
      function end(bad) { if (begun !== mine) return; begun = 0; miss = bad; updateAll(); }
      TV.hue({ do: 'begin' }).then(function () {   // it runs: the bridge knows a moment later
        (function look(n) { if (begun !== mine) return; if (now.sync || !n) return end(!now.sync); read().then(function () { setTimeout(function () { look(n - 1); }, 700); }); })(8);
      }, function () { end(true); });
    }
    spread();
    function change(i, c) {
      var r = now.rooms[i], q;
      if (!r) return;
      if (c.on === undefined) c.on = true;
      r.on = c.on; q = { do: 'set', id: r.id, on: r.on };
      if (c.bri) q.bri = r.bri = c.bri;
      if (c.tint) { r.ct = c.tint.ct || 0; r.xy = c.tint.xy || null; if (r.ct) q.ct = r.ct; else q.xy = r.xy; }
      touched[r.id] = Date.now(); updateAll();
      TV.hue(q).then(function () { touched[r.id] = Date.now(); if (!c.bri && !c.tint) setTimeout(read, 2600); }, function (e) { touched[r.id] = 0; if (e.why === 'refused') failed(e); else read(); });   // it did not do it: show what is true
    }
    return {
      spread: spread,
      // The color of its light, for its tile: r,g,b
      glow: function (i) {
        var r = now.rooms[i], t = nearest(r), c = r.xy && !t ? (Light.near(r.xy)) : null, m;
        if (c) m = /(\d+)\D+(\d+)\D+(\d+)/.exec(Light.css(c.h, c.s));
        if (m) return m.slice(1).join();
        t = TINTS.filter(function (x) { return x.id === t; })[0] || TINTS[1];
        return [1, 3, 5].map(function (n) { return parseInt(t.show.substr(n, 2), 16); }).join();
      },
      tune: tune, start: start, canTune: offered, starting: function () { return !!begun; }, missed: function () { return miss; },
      more: function (flip) { if (flip) { open = !open; spread(); updateAll(); } return open; },
      area: function (id) { return ((sync.set.areas || []).filter(function (a) { return a.id === id; })[0] || {}).name || ''; },
      read: read, change: change, linked: function () { return on() && now.linked; }, syncing: function () { return on() && now.linked && !!now.sync; }, hasApp: function () { return on() && now.linked && !!seen.syncApp; },
      room: function (i) {
        var r = on() && now.linked && now.rooms[i];
        return r ? { name: r.name, icon: ROOMS[kindOf(r.kind || '')], on: r.on, dim: r.dim, bri: r.bri, busy: !!(now.sync && r.sync), lost: r.lost, color: r.color, white: r.white, ct: r.ct, xy: r.xy, tints: tints(r), tint: nearest(r) } : null;
      },
      short: function () {
        if (!on()) return null;
        var n = now.rooms.filter(function (r) { return r.on && !r.lost; }).length;
        return plain(!now.linked ? Labels.name('connect') : now.sync ? Labels.name('hueSyncing') : n ? Labels.name('lampsOn').replace('{n}', n) : Labels.name('lampsOff'));
      },
      trouble: function () { return !on() ? '' : !now.linked ? Labels.name('hueConnect') : wrong ? Labels.name('hueGone') : ''; },
      stop: function () {   // its lights go off with it
        var id = now.sync, mine = now.rooms.filter(function (r) { return r.sync; });
        now.sync = ''; mine.forEach(function (r) { r.on = false; touched[r.id] = Date.now() + 15000; }); updateAll();
        TV.hue({ do: 'stop', id: id }).catch(function () {}).then(function () { mine.forEach(function (r) { touched[r.id] = 0; }); setTimeout(read, 300); });
      },
      forget: function () { now = { linked: false, rooms: [], sync: '' }; seen.hue = now; updateAll(); TV.hue({ do: 'forget' }).catch(function () {}); },
      mend: function (row) { if (now.linked) return read(); connect(row); }
    };
    // The round button on the bridge lets in whoever asks within half a minute of it.
    function connect(row) {
      openView(row, Labels.name('hueConnect')); list.note = Labels.help('huePress');
      var mine = list, e = option(Labels.name('searching'), closeList), end = Date.now() + 120000;
      setFocus(e); drawHelp();
      (function again() {
        if (list !== mine || !opened) return;
        TV.hue({ do: 'link' }).then(function (s) { take(s); if (list === mine) { closeList(); var first = usable(pages[current].rows)[0]; if (first) setFocus(first.el); } }, function (x) {
          if (list !== mine) return;
          if (x.why === 'press') { text(e.firstChild, Labels.name('hueWaiting')); if (Date.now() < end) return setTimeout(again, 1500); }
          text(e.firstChild, Labels.name(x.why === 'none' ? 'hueNone' : x.why === 'press' ? 'hueLate' : 'failed'));
        });
      })();
    }
  })();

  /* A film in Dolby Vision has a picture mode, and a brightness, of its own. When one starts or ends, the menu would show the
     brightness of the other until the TV has been quiet for a moment (see doubt). So the last one of each is remembered, and
     shown at once. Only shown: changing it still waits for what the TV says. Not right after a change of input, when the TV
     names several modes in a row. */
  var litBy = '', cameAt = 0;
  function lightKey(mode, range) { return [ctx.app, mode, String(range || '').replace(/ALLM$/, '')].join(' '); }
  function foresee(x) {
    var key = lightKey(x.mode, x.dimension.dynamicRange), v = seen.light[key], fresh = key !== litBy;
    litBy = key;
    if (fresh && seen.line[key] && plainly()) { takeVideo(seen.line[key]); quickLine(); }
    if (!fresh || v === undefined || blind || !vals.picture || Date.now() - cameAt < LONGEST || TV.busy('picture', 'backlight')) return;
    vals.picture.backlight = v;
    updateAll();   // also while closed: it opens with what is drawn already
  }
  function slot(app) { return app + (gaming() ? ' game' : ''); }
  function remember() {
    var v = {}, d = {};
    quickRows.forEach(function (r) {
      var c = r.spec.c, k = r.spec.k;
      if (!k || local[c] || (vals[c] || {})[k] === undefined || !(desc[c] || {})[k]) return;
      (v[c] = v[c] || {})[k] = vals[c][k]; (d[c] = d[c] || {})[k] = desc[c][k];
    });
    // A timer that ran then says nothing about now
    if (v.time && vals.time.sleepEnds !== undefined) v.time.sleepTimer = 'off';
    if (ctx.app && !unsure && !blind) seen.by[seen.last[ctx.app] = slot(ctx.app)] = { vals: v, desc: d, ctx: Object.assign({}, ctx), video: live.video, vrr: live.vrr, audio: live.audio, fps: live.fps };
    // Only under what the TV said last: closed again at once, the number shown may already be that of the next film
    var lit = lightKey(ctx.pictureMode, ctx.range);
    if (ctx.app && !unsure && !blind && lit === (litBy || lit) && vals.picture && vals.picture.backlight !== undefined) seen.light[lit] = vals.picture.backlight;
    if (ctx.app && !unsure && !blind && !gaming() && lit === (litBy || lit) && live.video) {
      seen.line[lit] = live.video;
      if (live.audio) seen.tone[sort(live.video)] = live.audio;
    }
    seen.app = ctx.app; seen.inputs = inputs; seen.region = region; seen.net = Net.state();
  }
  // The input chosen here is where the next opening will be: have it drawn by then.
  function arrive() {
    remember();
    if (going) goTo(going);
    going = '';
  }
  // Never seen before, this input or this view of it: its options stay away until all of them are known, and come together.
  var blind = true;
  function goTo(app) {
    var moved = !!ctx.app;   // the very first answer is not a change: there is nothing to hold on to
    recall(app);
    if (blind) { ctx = { app: app, input: '', signal: '', pictureMode: '', range: '' }; live.video = null; live.vrr = 'off'; live.audio = ''; live.fps = 0; }
    if (moved) { cameAt = Date.now(); doubt(true); }
    document.body.classList.toggle('on-home', app === HOME);
    drawInputs(); updateAll();
    if (blind && document.body.classList.contains('open')) learn(session);
  }
  function here(x) { return String(x.dimension.input).split('_')[0] === String(ctx.app).split('.').pop(); }
  function setRange(r) { ctx.range = r; ctx.signal = Labels.signal(r.replace(/ALLM$/, '')); }
  function takeMode(x) {
    setMode(x.mode); ctx.input = x.dimension.input || ctx.input; setRange(x.dimension.dynamicRange || '');
    if (vals.picture) vals.picture.pictureMode = x.mode;
  }
  // Into or out of a game mode other options apply: the ones last seen there, or none until they are read.
  function setMode(v, chosen) {
    var was = slot(ctx.app);
    ctx.pictureMode = v;
    var now = slot(ctx.app);
    if (now === was) return;
    if (seen.by[now]) { fill(seen.by[now]); vals.picture.pictureMode = v; blind = false; }
    else if (!chosen) blind = true;   // chosen in the menu: the options stay where they are until the new ones are read
  }
  // The TV changes inputs and picture modes by itself as well: a console is turned off, a game starts.
  var said = null;
  function follow() {
    TV.watch(function (x) {
      if (x.app) { if (x.app !== ctx.app && !going) { if (ready) remember(); goTo(x.app); if (!opened || !moved) setFocus(start()); } return; }
      said = x;
      if (!here(x)) return;
      foresee(x);
      if (blind) { takeMode(x); updateAll(); }   // the first thing the TV says about it is not a change
      if (!unsure && plainly() && !/game/i.test(x.mode)) return settle(x);
      if (unsure || (x.mode !== ctx.pictureMode && !TV.busy('picture', 'pictureMode'))) doubt();
    });
  }
  /* On the same input, and with no game about, there is nothing to be in doubt about: a film has started or ended. It is
     taken at once, and what was read before it no longer counts. */
  var turn = 0;
  function settle(x) {
    if (TV.busy('picture', 'pictureMode') || (x.mode === ctx.pictureMode && (x.dimension.dynamicRange || '') === ctx.range)) return;
    turn++;
    Object.keys(known).forEach(function (k) { if (byMode(k.split('.')[0])) delete known[k]; });
    takeMode(x); updateAll();
    if (opened) read((mode === 'full' ? visibleRows() : []).concat(quickRows)).then(updateAll);
  }
  function fill(m) { Object.keys(m.vals).forEach(function (c) { put(vals, c, m.vals[c]); put(desc, c, m.desc[c]); }); drawSleep(); }
  function recall(app) {
    var m = seen.by[seen.last[app]];
    blind = !m;
    if (!m) return;
    fill(m);
    ctx = Object.assign({}, m.ctx); live.video = m.video; live.vrr = m.vrr; live.audio = m.audio; live.fps = m.fps;
  }
  // Back to how it opens. Done on the way out, so that opening has nothing left to do but to come in.
  var tidy = false;
  function rest() {
    closeList(); closeFull();
    full.hidden = true;   // one panel to wake up, not two
    column = 0;
    setFocus(start());
    tidy = true;
  }
  function open(view) {
    var mine = ++session;
    clearTimeout(closing);
    if (leaving) { TV.hide(); leaving(); arrive(); }   // reopened before the slide ended: the chosen input still has to come up
    opened = true; moved = ready = pointing = false; letGo();
    // What the TV decided while the menu was hidden is there from the first picture.
    if (unsure && calm()) { var was = ctx.pictureMode; trust(); if (was !== ctx.pictureMode) updateAll(); }
    else if (unsure) { clearTimeout(calmTimer); calmTimer = setTimeout(decided, 100); }
    active = Date.now();
    TV.show();
    if (!tidy) rest();
    tidy = false;
    direct = view === 'full';
    if (direct) { opener = gear; openFull(undefined, true); }   // read once the panel stands still
    drawClock(); drawSleep();
    clearInterval(ticking); ticking = setInterval(tick, 4000);
    // Nothing is waited for: the panel is laid out already, with what this input looked like last.
    if (loaded && !blind) come();
    else Promise.all([Promise.race([logosReady(), wait(200)]), blind && Promise.race([readInput().then(function () { return learn(mine); }), wait(400)])])
      .then(function () { loaded = true; requestAnimationFrame(come); });
    function come() {
      if (!still(mine)) return;
      var first = Themes.open();
      if (first) first.then(appear); else appear();
    }
    function appear() {
      if (!still(mine)) return;
      document.body.classList.add('open');
      settled(function () {
        // The first thing asked, once the panel stands still: a film may have changed the picture without a word from the TV.
        if (still(mine)) TV.video().then(function (v) { if (still(mine) && v && plainly()) { takeVideo(v); quickLine(); } }).catch(function () {});
        if (still(mine)) Themes.settled();
        if (direct && still(mine)) readFull();
        refresh(mine).then(function () { if (still(mine) && mode === 'quick' && !list && !moved) setFocus(start()); });
      });
    }
  }
  // When the panel has really arrived. The clock alone does not tell: after a while in the background the TV needs
  // longer for the first picture, and anything asked of it in the meantime would make that wait longer still.
  function settled(then) {
    var stage = $('#stage'), done = false, t = setTimeout(end, 600);
    function end(e) {
      if (done || (e && e.target !== stage)) return;
      done = true; clearTimeout(t); stage.removeEventListener('animationend', end);
      requestAnimationFrame(function () { requestAnimationFrame(then); });
    }
    stage.addEventListener('animationend', end);
  }
  var loaded = false;
  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function logosReady() {   // only when the page has just been loaded
    if (Themes.waiting()) return Themes.ready().then(logosReady);
    var c = [].slice.call(grid.querySelectorAll('canvas'));
    return c.every(function (x) { return x.ready || !x.parentNode; }) ? Promise.resolve() : wait(15).then(logosReady);
  }
  // The page is frozen as soon as it is hidden, so what has to be done on the way out is done before that.
  function close(action, delay) {
    if (!opened) return;
    opened = ready = false; waiting = [];
    endLive(); clearInterval(ticking); clearTimeout(counting);
    document.body.classList.remove('open'); Themes.close();
    closing = setTimeout(function () {
      // Hidden first, then the input changes, in this order: the TV throws away a menu that is still up when another
      // input comes, and the next opening would have to load it from nothing.
      if (cfg.residency !== 'close') TV.hide();
      var asked = action ? action().catch(function () {}) : Promise.resolve();
      arrive(); rest(); keep('quickMenuSeen', seen); file();
      if (cfg.residency === 'close') Promise.race([asked, wait(1500)]).then(TV.close);   // a closed page takes its calls with it
    }, delay || SLIDE_OUT + 20);
  }
  function leaveTo(appId) {
    if (appId === ctx.app) return close();
    going = appId;
    leaving = function () { leaving = null; return TV.launch(appId); };
    close(leaving);
  }

  /* ---- remote and pointer ---- */
  var held = 0;   // a timer while OK is down, -1 once it was held long enough
  function canHold(row) { return !!row && !list && (!!row.spec.k || !!row.hold) && (mode === 'full' || pinRows.indexOf(row) >= 0); }
  function letGo() { clearTimeout(held); held = 0; }
  function hold(row) { letGo(); held = setTimeout(function () { held = -1; if (opened) { if (row.hold) row.hold(); else pin(row); } }, HOLD); }
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, used = true;
    if (!opened) return;
    if (k >= KEY.LEFT && k <= KEY.DOWN) pointing = false;
    if (focus && focus.input && (k === KEY.LEFT || k === KEY.RIGHT)) return;   // moves the text cursor
    if (k === KEY.UP) move(0, -1);
    else if (k === KEY.DOWN) move(0, 1);
    else if (k === KEY.LEFT) move(-1, 0);
    else if (k === KEY.RIGHT) move(1, 0);
    else if (k === KEY.OK) {
      moved = true;
      if (e.repeat || held) return e.preventDefault();
      var row = focus.row;
      // OK acts on release where holding it does something else: it pins a setting, or removes a pinned one.
      if (canHold(row) && (mode === 'quick' || zone === 'page')) hold(row);
      else if (focus.press) focus.press(); else if (row) row.press();
    } else if (k === KEY.BACK || k === KEY.ESC) { moved = true; back(); }
    else used = false;
    if (used) e.preventDefault();
  });
  document.addEventListener('keyup', function (e) {
    if (e.keyCode !== KEY.OK || !held) return;
    var short = held > 0;
    letGo();
    if (short && opened && focus.row) focus.row.press();
  });

  function hit(t, sel) { return t.closest ? t.closest(sel) : null; }
  document.addEventListener('mousemove', function (e) {
    if (opened) pointing = true;
    var i = opened && hit(e.target, '.item');
    if (!i || i === focus || (i.row && !i.row.usable())) return;
    moved = true;
    if (held > 0) letGo();
    if (mode === 'full' && !list) zone = i.classList.contains('tab') ? 'rail' : 'page';
    setFocus(i);
  });
  document.addEventListener('mousedown', function (e) {
    var i = opened && hit(e.target, '.item');
    if (i && i.row && i.row.usable() && canHold(i.row)) hold(i.row);
  });
  // After the click, which does not come when the row under the pointer was removed.
  document.addEventListener('mouseup', function () { setTimeout(letGo, 0); });
  document.addEventListener('click', function (e) {
    var long = held === -1;
    letGo();
    if (!opened || long) return;
    if (!hit(e.target, '.panel')) return close();
    var t = hit(e.target, '.item,.head');
    if (!t) return;
    if (t.row) { if (t.row.usable()) t.row.point(e); } else if (t.steer) t.point(e); else if (t.press) t.press();
  });
  document.addEventListener('wheel', function (e) { if (opened) move(0, e.deltaY > 0 ? 1 : -1); });

  // The Settings button launches the app again while it is loaded: it opens or closes the menu.
  // Two taps in a hurry count as one: the second would close what the first has only just opened.
  var pressed = 0;
  document.addEventListener('webOSRelaunch', function (e) {
    var p = (e && e.detail) || {}, now = Date.now();
    if (p.preload || now - pressed < 350) return;
    pressed = now;
    if (opened) close(); else open(p.view);
  });

  inputs = seen.inputs || []; region = seen.region || {};
  recall(seen.app); drawPins(); drawInputs(); drawClock();
  if (seen.net) Net.take(seen.net); else drawWifi();
  updateAll();
  window.Menu = { open: open, close: close, isOpen: function () { return opened; } };
  follow();
  var asked = TV.launchParams();
  if (!asked.preload) open(asked.view);
})();
