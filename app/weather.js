/* The weather that Glasshouse has, where the owner wants it: under the time, beside it, or on a line of its own below the inputs.
   Without Glasshouse there is nothing of it, not even the setting. What is older than three hours is not shown. See tools/weather.js.
   menu.js calls what is returned at the end, and hands over what this needs of it: m. */
(function (root) {
  'use strict';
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
  root.Weather = { page: function (m) {
  var own = m.own, seen = m.seen, el = m.el, text = m.text, OLD = 3 * 3600000, cardTimer = 0;
  // The time and the weather are one: selected, they tell more about it.
  var stack = el('stack', '<span class="time"></span>'), sky = el('sky'), skyLine = el('item sky'), card = el('');
  card.id = 'card'; skyLine.id = 'sky'; stack.appendChild(sky); sky.hidden = skyLine.hidden = true;
  document.getElementById('quick').appendChild(card);
  if (['off', 'under', 'beside', 'line'].indexOf(own.weather) < 0) own.weather = 'under';
  function weather() { var w = seen.weather; return TV.canWeather && w && w.now && Date.now() - w.at < OLD ? w.now : null; }
  function degrees(n) { return String(Math.round(n)).replace('-', '\u2212') + '°'; }
  function given(n) { return typeof n === 'number'; }
  // Where it is right now. A line of its own only where there is room for one, and beside the time only without a countdown.
  function place() {
    var at = weather() && !m.arranging ? own.weather : 'off';
    return (at === 'line' && m.crowded()) || (at === 'beside' && m.counting()) ? 'under' : at;
  }
  function draw() {
    var w = weather(), at = place(), inBar = at === 'under' || at === 'beside', html = '', word = w && SKY[w.sky] ? Labels.value('sky', w.sky) : '';
    offerWeather();
    if (w) html = icon(SKY[w.sky] || DEGREES) + '<b>' + degrees(w.temp) + '</b>' + (word ? '<i>' + word + '</i>' : '');
    if (w && at === 'line') html += '<span>' + [given(w.high) ? icon(UP) + degrees(w.high) : '', given(w.low) ? icon(DOWN) + degrees(w.low) : ''].join('') + '</span>';
    var e = at === 'line' ? skyLine : sky;
    if (e.html !== html) { e.html = html; e.innerHTML = html; }
    sky.hidden = !inBar; skyLine.hidden = at !== 'line';
    stack.className = 'stack' + (inBar ? ' item ' + at : '') + (m.focus === stack ? ' focus' : '');
    if (m.opened && m.mode === 'quick' && !m.list && ((m.focus === stack && !inBar) || (m.focus === skyLine && at !== 'line'))) m.setFocus(at === 'line' ? skyLine : inBar ? stack : m.gear);
  }
  function offerWeather() { m.desc.menu.weather.visible = !!(TV.canWeather && seen.weather && seen.weather.there); }
  function readWeather() {
    var w = seen.weather || {}, age = Date.now() - (w.asked || 0);
    // Glasshouse has a new one every half an hour. A TV without it is not asked every time.
    if (!TV.canWeather || (own.weather === 'off' && w.there) || (age >= 0 && age < (m.mode === 'full' && !w.now ? 5000 : w.there === false && m.mode !== 'full' ? 3600000 : 600000))) return;
    w.asked = Date.now(); seen.weather = w;
    return TV.weather().then(function (r) {
      w.there = !!r.there;
      if (!r.there) w.now = null; else if (r.now !== undefined) { w.now = r.now; w.at = Date.now(); }
      offerWeather(); m.updateAll();
    }).catch(function () {});
  }
  // More about it, while it is selected
  function drawCard() {
    clearTimeout(cardTimer);
    card.classList.remove('shown');
    if (!m.focus || (m.focus !== stack && m.focus !== skyLine) || !m.opened) return;
    cardTimer = setTimeout(function () {
      var w = weather(), day = [];
      if (!w) return;
      if (given(w.high)) day.push(icon(UP) + Labels.name('high') + ' ' + degrees(w.high));
      if (given(w.low)) day.push(icon(DOWN) + Labels.name('low') + ' ' + degrees(w.low));
      if (given(w.rain)) day.push(icon(DROP) + Labels.name('rain') + ' ' + Math.round(w.rain) + '%');
      card.innerHTML = '<div class="now">' + icon(SKY[w.sky] || DEGREES) + '<b>' + degrees(w.temp) + '</b><p><span></span><i></i></p></div>' + (day.length ? '<div class="day"><span>' + day.join('</span><span>') + '</span></div>' : '') + (w.from === 'internet' ? '<small>Weather data by Open-Meteo.com</small>' : '');
      var words = card.querySelector('p'), word = SKY[w.sky] ? Labels.value('sky', w.sky) : '';
      text(words.firstChild, word || w.city || ''); text(words.lastChild, word ? w.city || '' : '');
      if (!m.focus) return;
      card.style.top = m.focus.getBoundingClientRect().bottom - document.getElementById('quick').getBoundingClientRect().top + 8 + 'px';
      card.classList.add('shown');
    }, 150);
  }
  return { stack: stack, line: skyLine, time: stack.firstChild, inBar: function () { return !sky.hidden; }, read: readWeather, draw: draw,
    help: function () { return Labels.help(!weather() ? 'weatherNone' : seen.weather.now.from === 'internet' ? 'weatherFrom' : 'weather'); }, focused: drawCard };
  } };
})(window);
