/* The Hue lights in the rooms: a page of their own, and a row in the quick menu that opens it. "Hue lights" in This menu is its switch:
   while that is off, nothing here runs and nothing on the network is asked. A page cannot ask the Hue Bridge itself, so tools/hue.js
   does. menu.js calls what is returned at the end, and hands over what this needs of it: m. */
(function (root) {
  'use strict';
  var SYNC = '<circle cx="12" cy="12" r="2.200"/><path d="M12 4.500a7.500 7.500 0 017.300 9M17 17.600A7.500 7.500 0 015 14.700M4.700 10.500A7.500 7.500 0 018.500 5.400"/>';
  ICON.sync = icon(SYNC);
  ICON.unlink = icon('<path d="M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1M4 4l16 16"/>');
  root.Lights = { page: function (m) {
  var own = m.own, seen = m.seen, el = m.el, text = m.text, plain = m.plain, choice = m.choice, ask = m.ask, option = m.option, closeList = m.closeList, setFocus = m.setFocus, updateAll = m.updateAll;
  var mine = [], scroll = null, marked = null, pointing = false;   // the rows of the page, what holds them, the card that is framed; pointing: the pointer was used last
  own.hue = own.hue === 'on' ? 'on' : 'off'; own.lampLook = own.lampLook === 'list' ? 'list' : 'tiles';
  document.addEventListener('keydown', function (e) { if (e.keyCode >= 37 && e.keyCode <= 40) pointing = false; }, true);
  document.addEventListener('mousemove', function () { if (own.pointer !== 'off') pointing = true; }, true);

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
  function onLamps() { return m.mode === 'full' && m.page === 'lights'; }
  function shows(what) { return listed() ? lamps.inside && (lamps.pick === 'sync') === (what === 'sync') : (lamps.pick === 'sync') === (what === 'sync'); }
  // With the pointer only where it rests: on the way down to the box it passes over other rooms.
  function choose(p, wait) {
    clearTimeout(lamps.timer);
    if (p === lamps.pick || (p === 'sync' && !Hue.canTune())) return;
    function go() { lamps.pick = p; Hue.spread(); updateAll(); }
    if (wait) lamps.timer = setTimeout(function () { if (onLamps() && !m.list) go(); }, 300); else go();
  }
  function rowOf(f) { return mine.filter(function (r) { return r.usable() && f(r); })[0]; }
  function enterLamp(p) {   // the page of one, or in tiles the box
    clearTimeout(lamps.timer);
    lamps.pick = p; lamps.inside = listed(); Hue.spread(); updateAll();
    var r = rowOf(function (r) { return lamps.inside || r.boxed; });
    if (r) setFocus(r.el);
  }
  function leaveLamp() { lamps.inside = false; Hue.spread(); updateAll(); toCell(); }
  function toCell() { var p = lamps.pick, r = rowOf(function (r) { return r.cell === p; }) || rowOf(function (r) { return r.sync; }) || mine.filter(function (r) { return r.usable(); })[0]; if (r) setFocus(r.el); }
  function drawLamps() {   // what holds the rows goes with them
    var s = scroll, n = mine.filter(function (r) { return typeof r.cell === 'number' && !r.el.hidden; }).length;
    s.classList.toggle('listed', listed()); s.classList.toggle('tiled', !listed()); s.classList.toggle('many', n > 6);
    m.full.classList.toggle('inside', lamps.inside && onLamps());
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
    row.help = function () { var r = x() || {}; return Labels.help(i === 'sync' ? 'cellSync' : r.busy ? 'lampSync' : r.lost ? 'lampLost' : listed() ? m.focus === flick ? 'lampSwitch' : 'cellOpen' : 'cellTile'); };
    row.update = function () {
      var r = i === 'sync' ? listed() && Hue && (Hue.syncing() || Hue.hasApp()) && { sync: true, on: Hue.syncing(), icon: SYNC } : x(), c;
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
    row.press = function () { if (Hue.syncing()) Hue.stop(); else if (Hue.canTune()) Hue.start(); else m.leaveTo(TV.syncApp); };
    row.sync = true;
    row.hold = function () { if (Hue.canTune()) enterLamp('sync'); };
    return row;
  }
  // The values of a setting side by side: a click takes one, left and right go through them
  function makeSeg(spec) {
    var row = { spec: spec, el: el('item row seg', '<span class="name"></span><div class="ctl"></div>') }, ctl = row.el.lastChild, shown = '', k = spec.k;
    row.el.row = row;
    function values() { return m.desc.sync[k].values; }
    function value() { return m.vals.sync[k]; }
    function write(v) { if (v !== undefined && v !== value()) { Hue.tune(k, v); updateAll(); } }
    function at() { return values().indexOf(value()); }
    row.label = function () { return Labels.name(k); };
    row.help = function () { return Labels.help(k); };
    row.usable = function () { return !row.el.hidden; };
    row.steps = function () { return true; };
    row.nudge = function (by) { write(values()[at() + by]); };
    row.press = function () { write(values()[(at() + 1) % values().length]); };
    row.point = function (e) { var n = [].indexOf.call(ctl.children, e.target); if (n >= 0) write(values()[n]); };
    row.update = function () {
      var d = m.desc.sync[k];
      row.el.hidden = !d || !d.visible;
      if (row.el.hidden) return;
      text(row.el.firstChild, row.label());
      var words = d.values.map(function (x) { return Labels.value(k, x); }), key = words.join('|');
      if (shown !== key) { shown = key; ctl.innerHTML = ''; words.forEach(function (w) { var e = document.createElement('i'); e.textContent = w; ctl.appendChild(e); }); }
      [].forEach.call(ctl.children, function (e, n) { e.classList.toggle('on', n === at()); });
    };
    return row;
  }

  /* Every color there is, for one room: a field with all colors, pale ones further down, then the whites, then the brightness.
     The light follows at once. dx and dy move the ring; with the pointer it goes where it is clicked or dragged. */
  function openPicker(row, i) {
    var r = Hue.room(i), at = r.xy ? Light.near(r.xy) : { h: .08, s: .5 }, WARM = 500, COOL = 153, way = r.ct ? (WARM - r.ct) / (WARM - COOL) : .4, bri = r.bri, run = 0, last = 0;
    m.view(row, r.name, Labels.help('picker'));
    function lim(x) { return Math.max(0, Math.min(1, x)); }
    function pace() { var t = Date.now(); run = t - last < 220 ? run + 1 : 0; last = t; return run > 8 ? 3 : 1; }   // held down: quicker
    function shade(cls, name, steer, point) {
      var e = el('item shade ' + cls, '<span class="name"></span><div class="area2"><i class="ring"></i></div>'), a = e.lastChild;
      text(e.firstChild, name);
      e.steer = steer; e.press = closeList;
      e.point = function (x) { var b = a.getBoundingClientRect(); point(lim((x.clientX - b.left) / b.width), lim((x.clientY - b.top) / b.height)); };
      e.addEventListener('mousedown', function (x) { if (own.pointer === 'off') return; e.drag = true; e.point(x); });
      e.addEventListener('mousemove', function (x) { if (e.drag && x.buttons) e.point(x); else e.drag = false; });
      e.set = function (x, y, color, on) { var g = a.firstChild.style; g.left = x * 100 + '%'; g.top = y * 100 + '%'; g.background = color; a.firstChild.hidden = !on; };
      m.list.box.appendChild(e);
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
    if (r.color) field = shade('field2', Labels.name('lampColor'), function (dx, dy) {
      if (dy > 0 && at.s < .06) return false;   // past the palest: on to the whites
      var p = pace();
      if (hue) { at.h = (at.h + dx * p / 60 + 1) % 1; at.s = Math.max(.05, lim(at.s - dy * p * .08)); }
      color(); return true;
    }, function (x, y) { at.h = Math.min(.999, x); at.s = Math.max(.05, 1 - y); color(); });
    if (r.white) white = shade('white2', Labels.name('whites'), function (dx) { if (!dx) return false; if (!hue) way = lim(way + dx * pace() / 30); warmth(); return true; }, function (x) { way = x; warmth(); });
    if (r.dim) light = shade('light2', Labels.name('lampBri'), function (dx) { if (!dx) return false; bri = Math.max(1, Math.min(100, bri + dx * pace() * 2)); level(); return true; }, function (x) { bri = Math.max(1, Math.round(x * 100)); level(); });
    draw(); setFocus(hue || !white ? field || white : white); m.drawHelp();
  }
  function makeTint() {
    var row = lampRow('tint', '<span class="name"></span><div class="dots"></div>', 'lampColor'), dots = row.el.lastChild, shown = '', more = false;   // more: on the last dot, which opens all colors. The light stays as it is
    function x() { return Hue && shows('room') ? Hue.room(lamps.pick) : null; }
    row.boxed = true;
    function at(r) { var n = r.tints.map(function (t) { return t.id; }).indexOf(r.tint); return more || n < 0 && (r.ct || r.xy) ? r.tints.length : n; }
    row.label = function () { return Labels.name('lampColor'); };
    row.help = function () { return row.el.firstChild.textContent + '. ' + Labels.help(more ? 'tintAll' : 'lampColor'); };
    row.update = function () {
      var r = x(), list = r && r.on && !r.busy && !r.lost ? r.tints : [], key = list.map(function (t) { return t.id; }).join();
      row.el.hidden = !list.length; row.el.parentNode.classList.toggle('duo', !!list.length);
      if (!list.length) return;
      if (more && m.focus !== row.el) more = false;
      text(row.el.firstChild, more ? Labels.name('tintAll') : r.tint ? Labels.value('lampColor', r.tint) : Labels.name(r.ct || r.xy ? 'tintOwn' : 'lampColor'));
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
    function onPage() { return m.opened && onLamps(); }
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
      m.vals.sync = v; m.desc.sync = d;
    }
    function heard(r) { if (sending) return; sync = seen.tuned = { can: !!r.can, set: r.set || {} }; spread(); updateAll(); if (onLamps() && !m.list && !listed() && m.focus.row && m.focus.row.sync) choose('sync'); }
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
      on: on, spread: spread,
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
      m.view(row, Labels.name('hueConnect'), Labels.help('huePress'));
      var open = m.list, e = option(Labels.name('searching'), closeList), end = Date.now() + 120000;
      setFocus(e); m.drawHelp();
      (function again() {
        if (m.list !== open || !m.opened) return;
        TV.hue({ do: 'link' }).then(function (s) { take(s); if (m.list === open) { closeList(); var first = mine.filter(function (r) { return r.usable(); })[0]; if (first) setFocus(first.el); } }, function (x) {
          if (m.list !== open) return;
          if (x.why === 'press') { text(e.firstChild, Labels.name('hueWaiting')); if (Date.now() < end) return setTimeout(again, 1500); }
          text(e.firstChild, Labels.name(x.why === 'none' ? 'hueNone' : x.why === 'press' ? 'hueLate' : 'failed'));
        });
      })();
    }
  })();

  /* ---- the page, and what menu.js asks ---- */
  function fill(view, makeRow) {
    var card, head = view.firstChild;
    scroll = view.querySelector('.scroll'); view.classList.add('on-lights');
    head.insertBefore(el('arrow', ICON.back), head.lastChild);
    head.press = function () { if (lamps.inside) leaveLamp(); else if (m.full.classList.contains('mini')) m.back(); };
    return mine = PAGES.filter(function (p) { return p.id === 'lights'; })[0].rows.map(function (s) {
      var r = s.sync ? makeSync() : s.cell !== undefined ? makeCell(s.cell) : s.lamp ? makeLamp() : s.tint ? makeTint() : s.seg ? makeSeg(s) : makeRow(s, s.act === 'hueForget' ? 'unlink' : '');
      if (s.k === 'syncArea') r.word = function (v) { return Hue.area(v); };
      if (s.wide) r.el.classList.add('wide');
      if (s.sync || s.cell === 'sync' || s.lamp || s.k === 'syncMode') { card = el(s.cell ? 'cells' : 'room' + (s.k ? ' duo sets' : '')); scroll.appendChild(card); }   // what belongs together is one card
      if (s.c === 'sync' || s.act === 'syncMore') r.boxed = true;
      (s.sync || s.cell !== undefined || s.lamp || s.tint || r.boxed ? card : scroll).appendChild(r.el);
      return r;
    });
  }
  // Tiles stand side by side, and in the list the switch beside its room
  function lines() {
    var out = [], tiles = 0, wide = m.full.classList.contains('mini') ? 2 : 3;
    mine.forEach(function (r) {
      if (!r.usable()) return;
      var f = r.cell !== undefined && r.el.querySelector('.flick');
      if (r.cell === undefined) out.push([r.el]);
      else if (listed()) out.push(f.hidden ? [r.el] : [r.el, f]);
      else { if (tiles++ % wide === 0) out.push([]); out[out.length - 1].push(r.el); }
    });
    return out;
  }
  // An arrow key, where it does something else here than on the other pages. g, r, c: the lines, and where the focus is
  function move(dx, dy, g, r, c) {
    var row = m.focus && m.focus.row;
    if (m.list) return !!(m.focus && m.focus.steer && m.focus.steer(dx, dy));   // a field of its own, such as the colors
    if (!onLamps() || m.zone === 'rail' || r < 0) return false;
    if (dx && g[r][c + dx]) { setFocus(g[r][c + dx]); return true; }
    if (dx > 0 && row && row.sync && !listed()) { row.hold(); return true; }   // to what it is set to
    if (dy < 0 && !listed() && row && row.boxed && g[r - 1] && !g[r - 1][0].row.boxed) { toCell(); return true; }   // out of the box: to the room it is of
    return false;
  }
  function focused(e) {
    if (marked) marked.classList.remove('here');
    marked = null;
    if (!onLamps() || m.list || !scroll.contains(e)) return;
    var s = e.parentNode, whole = e, r = e.row;
    if (s.classList.contains('room')) { marked = s; s.classList.add('here'); if (!s.classList.contains('sets')) whole = s; }   // the whole card comes into view
    var h = scroll.parentNode.clientHeight, y = scroll.y || 0, from = scroll.getBoundingClientRect().top, at = whole.getBoundingClientRect(), top = Math.round(at.top - from), bottom = Math.round(at.bottom - from);
    if (whole.offsetTop < 12) top = 0;
    if (top < y) y = top; else if (bottom > y + h) y = bottom - h;
    if (y !== scroll.y) { scroll.y = y; scroll.style.transform = 'translate3d(0,' + -y + 'px,0)'; }
    if (listed() || !r) return;
    if (r.cell !== undefined || r.sync) choose(r.sync ? 'sync' : r.cell, pointing); else clearTimeout(lamps.timer);
  }
  Hue.spread();
  return {
    on: Hue.on, read: Hue.read, tune: Hue.tune, fill: fill, here: onLamps, lines: lines, move: move, focused: focused, draw: drawLamps,
    // One step back inside the page: from a room to all of them
    leave: function () { if (!onLamps() || !lamps.inside) return false; leaveLamp(); return true; },
    title: function () { return !lamps.inside ? Labels.name('lights') : lamps.pick === 'sync' ? Labels.name('hueSyncing') : (Hue.room(lamps.pick) || {}).name || ''; },
    acts: {
      lights: { show: Hue.short, press: function (s, row) { m.openLights(row.el); } },
      hueState: { title: Hue.trouble, show: function () { return Hue.trouble() ? '' : null; }, press: function (s, row) { Hue.mend(row); } },
      syncMore: { title: function () { return Labels.name(Hue.more() ? 'syncLess' : 'syncMore'); }, show: function () { return Hue.canTune() && lamps.pick === 'sync' && !listed() ? '' : null; }, press: function () { Hue.more(true); } },
      hueForget: { show: function () { return Hue.linked() && !lamps.inside && !m.full.classList.contains('mini') ? '' : null; }, press: function (s, row) { m.sure(row, 'hueForget', 'hueForgetNow', function () { closeList(); Hue.forget(); }); } }
    }
  };
  } };
})(window);
