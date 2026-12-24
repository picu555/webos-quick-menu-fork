/* The Glass theme: everything about it that is not in glass.css. With the Black theme nothing in here runs.
   menu.js calls it in a few places; it knows nothing about the TV's settings. */
(function (root) {
  var html = document.documentElement, on = false, style = 'clear', STYLES = ['clear', 'smoke', 'floating', 'fade', 'light', 'side'], TONES = ['silver', 'blue', 'green', 'red', 'violet'], tone = '';
  // What there is to choose with each style. The settings show only this, so nothing is offered that would change nothing.
  var CHOICES = { side: ['menuColor'] }, USUAL = ['menuColor', 'transparency'];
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
    theme: [R, 'blackStabilizer'], transparency: [B, 'blackStabilizer'], glassStyle: [V, '<rect x="4" y="4" width="11" height="11" rx="2.5"/><rect x="9" y="9" width="11" height="11" rx="2.5" fill="currentColor" fill-opacity=".45"/>'],
    hue: ['#a86a00', 'lights'], lights: ['#a86a00', 'lights'], hueState: ['#a86a00', 'lights'], hueSync: [V, 'tv'], hueForget: [S, 'cable'], menuColor: [R, 'tone'], lookMode: [G, '<rect x="3.5" y="5" width="17" height="11" rx="2"/><path d="M9 19.5h6"/><path d="M12 5v11"/>'], lookFor: [B, 'hdmi'], lookReset: [S, '<path d="M5 12a7 7 0 107-7H7M10 2L7 5l3 3"/>'], panelSide: [T, '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M14 5v14"/>'], menuBrightness: [O, 'backlight'], shrink: [V, '<path d="M19.5 4.5L14 10M14 5.5V10h4.5M4.5 19.5L10 14M10 18.5V14H5.5"/>'], brightnessStep: [T, STAIRS], language: [G, GLOBE],
    screenOff: [S, POWER], restart: [O, POWER], usage: [V, CLOCK], cleanPixels: [T, 'tv']
  };
  var PAGE = { picture: B, sound: R, network: B, gaming: G, tone: R, motion: T, calibration: P, tv: B, theme: V, lights: '#a86a00', menu: S, info: S };
  // Rows of the quick menu have an icon already and only get its color; those of the full panel get both.
  function dress(row, page, ICON, icon) {
    var s = row.spec, x = LOOK[s.k] || LOOK[s.name] || LOOK[s.act], first = row.el.firstChild;
    row.el.style.setProperty('--tile', x ? x[0] : PAGE[page] || S);
    if (/\bicon\b/.test(first.getAttribute('class') || '')) return first.setAttribute('class', 'icon tile');
    var svg = x ? ICON[x[1]] || icon(x[1]) : ICON[page];
    if (svg) row.el.insertAdjacentHTML('afterbegin', svg.replace('class="icon"', 'class="icon tile only-glass"'));
  }

  /* ---- the name of the network, as soon as its icon is selected ---- */
  var REST = 150, tip = null, tipTimer = 0;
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
    styles: STYLES, tones: TONES,
    /* From the menu's own settings. There is no blurred style on purpose: a page on the TV cannot blur the video under it, and
       asking the TV for pictures of the video instead was followed by a crash of an LG C6 (power on reason "cpuAbnormal"). */
    apply: function (own, color) {
      on = own.theme === 'glass';
      if (STYLES.indexOf(own.glassStyle) < 0) own.glassStyle = 'clear';   // one that is gone
      delete own.blur;
      style = own.glassStyle;
      STYLES.forEach(function (x) { html.classList.toggle('glass-' + x, on && x === style); });
      var t = clamp(Number(own.transparency) / 100, 0, 1);
      html.classList.toggle('glass', on);
      // Where it stands, in every theme. Until somebody chooses, the side panel stands on the right and all the others on the left.
      if (!own.placed) own.panelSide = on && style === 'side' ? 'right' : 'left';
      html.classList.toggle('at-left', own.panelSide !== 'right'); html.classList.toggle('at-right', own.panelSide === 'right');
      tone = on && TONES.indexOf(color) >= 0 ? color : '';
      TONES.forEach(function (x) { html.classList.toggle('tone-' + x, x === tone); });
      html.classList.toggle('tone', !!tone);
      function tint(name, x) { html.style.setProperty(name, String(Math.round(clamp(x, 0, 1) * 100) / 100)); }
      tint('--tint', 1 - t * .75); tint('--tint-dense', 1.3 - t * .75); tint('--tint-thin', 1 - t * 1.4);
      tint('--tint-tile', 1.02 - t * .6); tint('--tint-light', 1 - t * .5);
    },
    tone: function () { return tone; },
    has: function (k) { return on && (CHOICES[style] || USUAL).indexOf(k) >= 0; },
    side: function () { return on && style === 'side'; },   // it has the date as well
    light: function () { return on && style === 'light'; },   // dark writing on white glass
    dress: dress, rest: rest,
    close: function () { rest(null); }
  };
})(window);
