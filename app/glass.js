/* The Glass theme: everything about it that is not in glass.css. With the Black theme nothing in here runs.
   menu.js calls it in a few places; it knows nothing about the TV's settings. */
(function (root) {
  var html = document.documentElement, on = false, blur = false;
  function each(list, f) { [].forEach.call(list, f); }
  function clamp(x, low, high) { return Math.max(low, Math.min(high, x)); }

  /* ---- the colored icons: [color, drawing], or the name of one the menu has already ---- */
  var B = '#0a70e0', R = '#d92d4f', V = '#5856d6', S = '#6b6d76', O = '#c25a00', G = '#1d8a45', T = '#0b7f8f', P = '#9a3fc4';
  var CLOCK = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', STAIRS = '<path d="M4 19v-4h5v-5h5V6h6"/>', EYE = '<path d="M2.8 12C5.2 7.7 8.4 5.8 12 5.8s6.8 1.9 9.2 6.2c-2.4 4.3-5.6 6.2-9.2 6.2S5.2 16.3 2.8 12z"/><circle cx="12" cy="12" r="2.6"/>';
  var FILM = '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3.5 12H8M16 12h4.5"/>', POWER = '<path d="M12 3.5V11M7.3 6.5a7.5 7.5 0 109.4 0"/>', SPEAKER = '<rect x="6" y="3.5" width="12" height="17" rx="2.5"/><circle cx="12" cy="14" r="3"/><path d="M12 7.5h.01"/>';
  var LINK = '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>', POINTER = '<path d="M6 4l12.5 7.5-5.5 1.5-2.5 5.5z"/>', WAVE = '<path d="M4 12h2l2-6 4 12 3-9 1.5 3H20"/>', GLOBE = '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c4.5 5 4.5 12 0 17M12 3.5c-4.5 5-4.5 12 0 17"/>';
  var LOOK = {
    pictureMode: [B, 'picture'], backlight: [O, 'backlight'], contrast: [S, 'blackStabilizer'], brightness: [V, 'sleepTimer'], color: [R, 'tone'], sharpness: [T, '<path d="M12 4.5L20 19H4z"/>'],
    colorTemperature: [O, '<path d="M14 13.5V6a2 2 0 00-4 0v7.5a4 4 0 104 0z"/>'], hdrDynamicToneMapping: [O, 'hdrDynamicToneMapping'], arcPerApp: [B, '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M6.5 11V9H9M17.5 13v2H15"/>'],
    energySaving: [G, 'inputOptimization'], eyeComfortMode: [V, EYE], filmMakerMode: [S, FILM],
    soundMode: [R, 'sound'], soundOutput: [B, SPEAKER], bluetooth: [B, '<path d="M7 8l10 8-5 4.5v-17L17 8 7 16"/>'], audioBalance: [T, 'menu'], autoVolume: [G, WAVE], volumeControl: [O, STAIRS], avSync: [V, LINK], avSyncSpeaker: [V, CLOCK], inputAudioFormat: [S, 'hdmi'], soundOutputDigital: [S, 'hdmi'], eArcSupport: [S, 'hdmi'], tvSetupConfiguration: [B, 'tv'], tvPowerSound: [G, POWER],
    wifi: [B, 'network'], net: [B, 'network'], fixed: [G, 'lock'], dns: [V, GLOBE], ip: [S, 'cable'], mac: [S, 'cable'], wolwowlOnOff: [G, POWER],
    gameOptimization: [G, WAVE], gameOptimizationPort: [G, 'gaming'], uhdDeepColor: [R, 'tone'], inputOptimization: [V, 'inputOptimization'], enableALLM: [V, CLOCK], gameGenre: [G, 'gaming'], blackStabilizer: [S, 'blackStabilizer'], whiteStabilizer: [O, 'backlight'], darkMode: [V, 'sleepTimer'], fpsCounter: [R, 'fpsCounter'], qmsVrr: [B, FILM],
    peakBrightness: [O, 'backlight'], dynamicContrast: [S, 'blackStabilizer'], gamma: [B, 'hdrDynamicToneMapping'], gammaLevel: [B, 'hdrDynamicToneMapping'], motionProOLED: [B, 'tv'], realCinema: [S, FILM], justScan: [B, '<path d="M4 9V5.5A1.5 1.5 0 015.5 4H9M15 4h3.5A1.5 1.5 0 0120 5.5V9M20 15v3.5a1.5 1.5 0 01-1.5 1.5H15M9 20H5.5A1.5 1.5 0 014 18.5V15"/>'],
    sleepTimer: [V, 'sleepTimer'], screenSaverTimer: [V, CLOCK], simplinkEnable: [B, LINK], simplinkAutoPowerOn: [G, POWER], quickStartMode: [O, 'inputOptimization'], autoOff15Min: [R, POWER], standByLight: [O, 'backlight'], pointerSpeed: [T, POINTER], pointerSize: [T, POINTER],
    theme: [R, 'blackStabilizer'], transparency: [B, '<rect x="4" y="4" width="11" height="11" rx="2.5"/><rect x="9" y="9" width="11" height="11" rx="2.5" fill="currentColor" fill-opacity=".45"/>'], blur: [V, 'tone'],
    menuBrightness: [O, 'backlight'], shrink: [V, '<path d="M19.5 4.5L14 10M14 5.5V10h4.5M4.5 19.5L10 14M10 18.5V14H5.5"/>'], brightnessStep: [T, STAIRS], language: [G, GLOBE],
    screenOff: [S, POWER], restart: [O, POWER], usage: [V, CLOCK], cleanPixels: [T, 'tv']
  };
  var PAGE = { picture: B, sound: R, network: B, gaming: G, tone: R, motion: T, calibration: P, tv: B, theme: V, menu: S, info: S };
  // Rows of the quick menu have an icon already and only get its color; those of the full panel get both.
  function dress(row, page, ICON, icon) {
    var s = row.spec, x = LOOK[s.k] || LOOK[s.name] || LOOK[s.act], first = row.el.firstChild;
    row.el.style.setProperty('--tile', x ? x[0] : PAGE[page] || S);
    if (/\bicon\b/.test(first.getAttribute('class') || '')) return first.setAttribute('class', 'icon tile');
    var svg = x ? ICON[x[1]] || icon(x[1]) : ICON[page];
    if (svg) row.el.insertAdjacentHTML('afterbegin', svg.replace('class="icon"', 'class="icon tile only-glass"'));
  }

  // Neighbouring rows stand on one plate: the first and the last visible one get its round corners.
  function group(box) {
    if (!on || !box) return;
    var last = null;
    function end() { if (last) last.classList.add('last'); last = null; }
    each(box.children, function (e) {
      if (e.hidden) return;
      var row = e.classList.contains('row') && !e.classList.contains('big');
      if (!row || e.classList.contains('gap')) end();
      if (!row) return;
      e.classList.toggle('first', !last); e.classList.remove('last');
      last = e;
    });
    end();
  }

  /* ---- the picture behind the glass ----
     A page on the TV cannot blur the video under it. So with Blur on, while the menu is open, the TV is asked for a small
     picture of the video a few times a second, and that is drawn blurred. There is only ever one, it is deleted at once,
     and without one (the home, a TV that refuses) the glass is simply see-through. */
  var W = 192, H = 108, PAUSE = 100, RETRY = 400, GIVE_UP = 6, LATER = 3000, backs = [], turn = 0, timer = 0, failed = 0, playing = false, active = false;
  var ground = document.createElement('canvas'); ground.width = W; ground.height = H;
  function build() {
    if (backs.length) return;
    each(document.querySelectorAll('.panel'), function (p) {
      var d = document.createElement('div'); d.className = 'behind'; d.innerHTML = '<canvas></canvas><canvas></canvas>';
      each(d.children, function (c) { c.width = W; c.height = H; });
      p.insertBefore(d, p.firstChild); backs.push(d);
    });
  }
  function draw(img) {
    var g = ground.getContext('2d', { willReadFrequently: true });
    g.filter = 'blur(3px) saturate(1.4)';
    g.drawImage(img, -8, -5, W + 16, H + 10);   // a little larger: the blur fades out at the edges
    g.filter = 'none';
    // White text has to stay readable: what is bright is held back, what is dark stays as it is.
    var d = g.getImageData(0, 0, W, H), p = d.data;
    for (var i = 0; i < p.length; i += 4) {
      var l = .2126 * p[i] + .7152 * p[i + 1] + .0722 * p[i + 2];
      if (l > 92) { var k = (92 + (l - 92) * .25) / l; p[i] *= k; p[i + 1] *= k; p[i + 2] *= k; }
    }
    g.putImageData(d, 0, 0);
    // The front one fades in over the back one, and out again when that has the newer picture.
    turn = 1 - turn;
    backs.forEach(function (b) { b.children[turn].getContext('2d').drawImage(ground, 0, 0); b.classList.toggle('front', turn === 1); });
    html.classList.add('blurred');
  }
  function clear() { html.classList.remove('blurred'); }
  function wanted() { return on && blur && active && !playing && !!root.TV.picture; }
  function next(ms) { clearTimeout(timer); timer = setTimeout(look, ms); }
  var asking = false;
  function look() {
    if (!wanted() || asking) return;
    asking = true;
    root.TV.picture().then(function (src) {
      return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
    }).then(function (img) { asking = false; failed = 0; if (wanted()) { draw(img); next(PAUSE); } }, function () {
      asking = false;   // the TV refuses now and then: one missed picture is not seen
      if (++failed >= GIVE_UP) clear();
      next(failed >= GIVE_UP ? LATER : RETRY);
    });
  }
  function run() { if (wanted()) { build(); next(0); } else { clearTimeout(timer); clear(); } }

  /* ---- the name of the network, after resting on its icon ---- */
  var REST = 2000, tip = null, tipTimer = 0;
  function rest(at, what) {
    clearTimeout(tipTimer);
    if (tip) tip.classList.remove('shown');
    if (!on || !at) return;
    tipTimer = setTimeout(function () {
      var w = what();
      if (!tip) { tip = document.createElement('div'); tip.id = 'tip'; tip.innerHTML = '<span class="tile"></span><div><b></b><i></i></div>'; document.querySelector('#quick').appendChild(tip); }
      tip.firstChild.innerHTML = at.innerHTML;
      tip.querySelector('b').textContent = w.title; tip.querySelector('i').textContent = w.note; tip.querySelector('i').hidden = !w.note;
      tip.classList.add('shown');
    }, REST);
  }

  root.Glass = {
    on: function () { return on; },
    // From the menu's own settings. Clear glass over a sharp picture is hard to read, so without the blur it stays darker.
    apply: function (own) {
      on = own.theme === 'glass'; blur = own.blur === 'on';
      var t = clamp(Number(own.transparency) / 100, 0, 1);
      html.classList.toggle('glass', on);
      html.style.setProperty('--tint', String(Math.round((1 - t * .75) * 100) / 100));
      html.style.setProperty('--tint-blur', String(Math.round((1 - t * .9) * 100) / 100));
      run();
    },
    dress: dress, group: group, rest: rest,
    game: function (is) { if (is !== playing) { playing = is; run(); } },   // nothing extra to do for the TV while playing
    open: function () { active = true; failed = 0; run(); },
    close: function () { active = false; clearTimeout(timer); rest(null); }
  };
})(window);
