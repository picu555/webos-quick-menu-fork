/* The Hue Bridge, for the Lights page. A page cannot talk to it: every bridge, the white one and the Bridge Pro, only speaks
   HTTPS with a certificate of its own. So this does, on the TV and only while the menu needs it.
   usage: node hue.js start   makes sure it runs, prints the word the page has to know
          node hue.js quit
   It listens on this TV alone and ends by itself after ten minutes without a question. The key to the bridge is in
   state/hue.json, which only root can read; the page never gets it. Written for old TVs as well: no modern syntax. */
'use strict';
var fs = require('fs'), path = require('path'), http = require('http'), https = require('https'), crypto = require('crypto');
var STATE = process.env.HUE_STATE || path.join(__dirname, '../state'), KEPT = path.join(STATE, 'hue.json'), WORD = path.join(STATE, 'hue.word');
var PORT = Number(process.env.HUE_PORT) || 18441, TLS = Number(process.env.HUE_TLS) || 443, IDLE = Number(process.env.HUE_IDLE) || 600000;
var CLOUD = process.env.HUE_CLOUD || 'https://discovery.meethue.com/', MDNS = process.env.HUE_MDNS !== 'off';
var MADE = String(fs.statSync(__filename).mtime.getTime());   // a new version replaces one that still runs

function keep(f, text) { fs.writeFileSync(f + '.new', text, { mode: 384 }); fs.renameSync(f + '.new', f); }
function kept() { try { return JSON.parse(fs.readFileSync(KEPT, 'utf8')); } catch (e) { return {}; } }
var me = kept(), LOG = path.join(STATE, 'hue.log');
// The last things the bridge complained about, for whoever has to find out why. Never the key.
var notes = [];
function note(t) { notes = notes.concat(new Date().toISOString().slice(0, 19) + ' ' + String(t).slice(0, 300)).slice(-30); try { keep(LOG, notes.join('\n') + '\n'); } catch (e) {} }
// Only an address in a home network: whatever a search brings up, nothing outside of it is ever asked.
function home(ip) { return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|127\.)\d+(\.\d+)*$/.test(ip) && ip.split('.').length === 4; }
function fail(why) { var e = new Error(why); e.why = why; return e; }

/* ---- asking the bridge ---- */
var agent = new https.Agent({ keepAlive: true, maxSockets: 3 });
function ask(ip, method, where, body, key) {
  return new Promise(function (ok, no) {
    if (!home(ip)) return no(fail('gone'));
    var text = body ? JSON.stringify(body) : '', head = { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(text) };
    if (key) head['hue-application-key'] = key;
    // The certificate is the bridge's own, so nobody vouches for it. But it carries the bridge's number, and that has to be ours.
    var q = https.request({ host: ip, port: TLS, method: method, path: where, headers: head, agent: agent, rejectUnauthorized: false }, function (r) {
      var all = '';
      r.setEncoding('utf8');
      r.on('data', function (d) { all += d; if (all.length > 4000000) q.destroy(); });
      r.on('end', function () {
        if (r.statusCode === 403 || r.statusCode === 401) return no(fail('refused'));
        if (r.statusCode === 429 || r.statusCode === 503) return no(fail('busy'));
        var j; try { j = JSON.parse(all); } catch (e) { return no(fail('gone')); }
        ok(j);
      });
    });
    q.on('socket', function (s) {
      function look() {
        var c = s.getPeerCertificate && s.getPeerCertificate(), n = c && c.subject && String(c.subject.CN || '').toLowerCase();
        if (key && me.id && /^[0-9a-f]{16}$/.test(n) && n !== me.id) q.destroy(fail('gone'));
      }
      if (s.connecting || !s.encrypted || !s.getPeerCertificate || !s.getPeerCertificate().subject) s.once('secureConnect', look); else look();
    });
    q.setTimeout(4000, function () { q.destroy(fail('gone')); });
    q.on('error', function (e) { no(e.why ? e : fail('gone')); });
    // The key goes out only once the certificate was looked at.
    if (key) q.on('socket', function (s) { if (s.connecting) s.once('secureConnect', function () { if (!q.destroyed) q.end(text); }); else q.end(text); }); else q.end(text);
  });
}
function v2(method, what, body) {
  function go() { return ask(me.ip, method, '/clip/v2/resource/' + what, body, me.key).then(function (r) {
    if ((r.errors || []).length) note(method + ' ' + what.replace(/[0-9a-f-]{36}/, '*') + ': ' + r.errors.map(function (e) { return e.description; }).join('; '));
    if (method === 'PUT' && (r.errors || []).length && !(r.data || []).length) throw fail('not');
    return r.data || [];
  }); }
  if (!me.key) return Promise.reject(fail('unlinked'));
  // It may have another address since: looked for once, by its number.
  return go().catch(function (e) {
    if (e.why !== 'gone' || method !== 'GET') throw e;
    return find().then(function (all) {
      var b = all.filter(function (x) { return x.id === me.id; })[0];
      if (!b || b.ip === me.ip) throw e;
      me.ip = b.ip; keep(KEPT, JSON.stringify(me)); return go();
    });
  });
}

/* ---- finding it: first by asking around at home, then at Hue's own list of the bridges in this network ---- */
function around() {
  return new Promise(function (ok) {
    var found = {}, s;
    function end() { try { s.close(); } catch (e) {} ok(Object.keys(found)); }
    if (!MDNS) return ok([]);
    try {
      s = require('dgram').createSocket({ type: 'udp4', reuseAddr: true });
      s.on('error', end);
      s.on('message', function (m, from) { if (m.indexOf('\u0004_hue') >= 0 && (m[2] & 128)) found[from.address] = true; });
      // "Who is _hue._tcp.local?", and please answer to me alone
      var q = Buffer.concat([Buffer.from([0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 4]), Buffer.from('_hue'), Buffer.from([4]), Buffer.from('_tcp'), Buffer.from([5]), Buffer.from('local'), Buffer.from([0, 0, 12, 128, 1])]);
      s.bind(0, function () { [0, 400].forEach(function (ms) { setTimeout(function () { try { s.send(q, 0, q.length, 5353, '224.0.0.251', function () {}); } catch (e) {} }, ms); }); });
      setTimeout(end, 1300);
    } catch (e) { ok([]); }
  });
}
function list() {
  return new Promise(function (ok) {
    var q = (/^https/.test(CLOUD) ? https : http).get(CLOUD, function (r) {
      var all = '';
      r.on('data', function (d) { all += d; });
      r.on('end', function () { try { ok(JSON.parse(all).map(function (b) { return String(b.internalipaddress); })); } catch (e) { ok([]); } });
    });
    q.setTimeout(4000, function () { q.destroy(); }); q.on('error', function () { ok([]); });
  });
}
// Who is there? Every bridge says its number and its model without a key.
function who(ip) {
  return ask(ip, 'GET', '/api/0/config').then(function (c) { return c && c.bridgeid ? { ip: ip, id: String(c.bridgeid).toLowerCase(), model: String(c.modelid || ''), name: String(c.name || '') } : null; }, function () { return null; });
}
function find() {
  function check(ips) { return Promise.all(ips.filter(home).slice(0, 8).map(who)).then(function (all) { return all.filter(Boolean); }); }
  return around().then(check).then(function (all) { return all.length ? all : list().then(check); });
}
// One try to be let in. Works for half a minute after its round button was pressed.
var near = null;
function link() {
  return (near && near.length ? Promise.resolve(near) : find()).then(function (all) {
    near = all;
    if (!all.length) throw fail('none');
    return Promise.all(all.map(function (b) {
      return ask(b.ip, 'POST', '/api', { devicetype: 'webos_quick_menu#tv' }).then(function (r) { r = (r || [])[0] || {}; return r.success && r.success.username ? { b: b, key: r.success.username } : null; }, function () { near = null; return null; });
    }));
  }).then(function (all) {
    var got = all.filter(Boolean)[0];
    if (!got) throw fail('press');
    me = { ip: got.b.ip, id: got.b.id, model: got.b.model, key: got.key }; near = slow = null;
    keep(KEPT, JSON.stringify(me)); return look();
  });
}

/* ---- the rooms, in the bridge's order, each with one switch, one brightness and one color for all its lights ---- */
// What hardly ever changes is asked for twice a minute only.
var slow = null, slowAt = 0;
function rarely() {
  if (slow && Date.now() - slowAt < 30000) return Promise.resolve(slow);
  function soft(p) { return p.catch(function () { return []; }); }
  return Promise.all([v2('GET', 'room'), soft(v2('GET', 'entertainment'))]).then(function (r) { slowAt = Date.now(); return (slow = r); });
}
// What Hue Sync has taken over, by the number of a light and of the lamp it is in: they listen to nobody else until it stops.
function taken(sync, lights, senders) {
  var owner = {}, busy = {};
  lights.concat(senders).forEach(function (x) { owner[x.id] = (x.owner || {}).rid; });
  if (sync) (sync.light_services || []).concat((sync.channels || []).reduce(function (a, c) { return a.concat((c.members || []).map(function (m) { return m.service || {}; })); }, [])).forEach(function (x) { if (owner[x.rid]) busy[owner[x.rid]] = true; busy[x.rid] = true; });
  return function (l) { return !!(busy[l.id] || busy[(l.owner || {}).rid]); };
}
/* ---- Hue Sync itself. Only its own app starts it or changes it, and Glasshouse has a control for that app. Where Glasshouse is
   on the TV it is asked, the way its own page asks. Without it, or with its controls switched off, there is only "stop". ---- */
var GLASS = process.env.GLASSHOUSE || '/var/lib/tvweb';
var TUNE = { mode: 'sync_mode', power: 'intensity', level: 'brightness', area: 'current_ec', video: 'background_lightning_video', games: 'background_lightning_games', auto: 'auto_start' };
function glass(method, where, body, patience) {
  return new Promise(function (ok, no) {
    if (!fs.existsSync(GLASS + '/tvweb.js')) return no(fail('none'));
    var port = 8080, text = body ? JSON.stringify(body) : '', head = body ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(text) } : {};
    try { port = parseInt(JSON.parse(fs.readFileSync(GLASS + '/config.json', 'utf8')).port, 10) || port; } catch (e) {}
    var q = http.request({ host: '127.0.0.1', port: port, method: method, path: where, headers: head }, function (r) {
      var all = '';
      r.setEncoding('utf8');
      r.on('data', function (d) { all += d; if (all.length > 2000000) q.destroy(); });
      r.on('end', function () { var j; try { j = JSON.parse(all); } catch (e) { return no(fail('none')); } if (r.statusCode === 200 && j) ok(j); else no(fail('none')); });
    });
    q.setTimeout(patience || 8000, function () { q.destroy(); }); q.on('error', function () { no(fail('none')); });
    q.end(text);
  });
}
function tuned() {
  return glass('GET', '/api/stats').then(function (r) {
    var h = r.huesyncStreaming, s = h && h.settings || {}, out = {};
    if (!h || h.writable !== true) return { can: false };
    Object.keys(TUNE).forEach(function (k) { if (s[TUNE[k]] !== undefined && (s._stale || []).indexOf(TUNE[k]) < 0) out[k] = s[TUNE[k]]; });
    if (Array.isArray(s.ec_list)) out.areas = s.ec_list.map(function (a) { return { id: String(a.id), name: String(a.name) }; });
    return { can: true, on: h.streaming === true, set: out };
  }, function () { return { can: false }; });
}
function order(action, value, patience) { return glass('POST', '/api/control', { action: action, value: value }, patience).then(function (r) { if (!r.ok) { note('Hue Sync, ' + action + ': ' + r.error); throw fail('not'); } return {}; }); }

/* Once it is stopped its lights are dark, but the bridge goes on saying they are lit, until somebody switches them. So they are
   switched off for real, then everybody says the same. Only those lights: another one in the same room stays as it is. */
function stop(id) {
  function soft(p) { return p.catch(function () { return []; }); }
  function pause(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  if (!/^[0-9a-f-]{36}$/.test(id)) return Promise.reject(fail('bad'));
  function area() { return soft(v2('GET', 'entertainment_configuration')).then(function (all) { return all.filter(function (e) { return e.id === id; })[0]; }); }
  function over(tries) { return area().then(function (a) { return tries && a && a.status === 'active' ? pause(250).then(function () { return over(tries - 1); }) : null; }); }
  function off(l) { return v2('PUT', 'light/' + l.id, { on: { on: false } }); }
  return Promise.all([area(), soft(v2('GET', 'light')), rarely()]).then(function (r) {
    var is = taken(r[0], r[1], r[2][1]), mine = r[1].filter(is);
    // Its app is told first, so that it knows as well and can start again. The bridge stops it in any case.
    return order('huesync', 'off', 6000).catch(function () {}).then(area).then(function (a) { if (!a || a.status === 'active') return v2('PUT', 'entertainment_configuration/' + id, { action: 'stop' }); }).then(function () { return over(8); }).then(function () {
      return mine.reduce(function (before, l) { return before.then(function () { return off(l).catch(function () { return pause(500).then(function () { return off(l); }); }).catch(function () {}); }); }, Promise.resolve());
    });
  }).then(function () { return {}; });
}
function look() {
  function soft(p) { return p.catch(function () { return []; }); }
  return rarely().then(function (rare) {
    return Promise.all([v2('GET', 'grouped_light'), soft(v2('GET', 'light')), soft(v2('GET', 'entertainment_configuration')), soft(v2('GET', 'zigbee_connectivity'))]).then(function (r) {
      var by = {}, lost = {}, sync = r[2].filter(function (e) { return e.status === 'active'; })[0];
      r[0].forEach(function (g) { by[g.id] = g; });
      var busy = taken(sync, r[1], rare[1]);
      // Power cut at the wall: asked for every time. The bridge itself only finds out once a lamp does not answer it.
      r[3].forEach(function (z) { if (/issue|disconnected/.test(z.status)) lost[(z.owner || {}).rid] = true; });
      return { linked: true, sync: sync ? sync.id : '', rooms: rare[0].map(function (x) {
        var s = (x.services || []).filter(function (y) { return y.rtype === 'grouped_light'; })[0], g = s && by[s.rid], m = x.metadata || {}, has = {};
        if (!g) return null;
        (x.children || []).forEach(function (c) { has[c.rid] = true; });
        var mine = r[1].filter(function (l) { return has[l.id] || has[(l.owner || {}).rid]; });
        function some(f) { return mine.some(f); }
        var lit = mine.filter(function (l) { return l.on && l.on.on && (l.color || l.color_temperature); })[0], ct = lit && lit.color_temperature, xy = lit && lit.color && lit.color.xy;
        return { id: g.id, name: String(m.name || ''), kind: String(m.archetype || ''), on: !!(g.on && g.on.on), dim: !!g.dimming || some(function (l) { return l.dimming; }), bri: Math.round((g.dimming || {}).brightness || 0),
          color: some(function (l) { return l.color; }), white: some(function (l) { return l.color_temperature; }),
          ct: ct && ct.mirek && ct.mirek_valid !== false ? ct.mirek : 0, xy: xy && !(ct && ct.mirek && ct.mirek_valid !== false) ? [xy.x, xy.y] : null,
          sync: some(busy), lost: mine.length > 0 && !some(function (l) { return !lost[(l.owner || {}).rid]; }) };
      }).filter(Boolean) };
    });
  });
}
// Holding a direction sends many values. The bridge takes about one for a room each second without falling behind: one at a
// time, and then the latest.
var ways = {}, GAP = 350;
function set(id, on, bri, ct, xy) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return Promise.reject(fail('bad'));
  var w = ways[id] || (ways[id] = { busy: false, want: null, tell: [] }), body = { on: { on: !!on } };
  if (on && typeof bri === 'number') body.dimming = { brightness: Math.max(1, Math.min(100, bri)) };
  if (on && ct >= 100 && ct <= 1000) body.color_temperature = { mirek: Math.round(ct) };
  else if (on && Array.isArray(xy) && xy.length === 2 && xy.every(function (n) { return n >= 0 && n <= 1; })) body.color = { xy: { x: xy[0], y: xy[1] } };
  // What still waits is not lost: a color chosen right after a brightness goes out together with it.
  if (w.want && on) { if (body.color || body.color_temperature) { delete w.want.color; delete w.want.color_temperature; } w.want = Object.assign(w.want, body); } else w.want = body;
  return new Promise(function (ok, no) {
    w.tell.push([ok, no]);
    if (w.busy) return;
    (function next() {
      if (!w.want) { w.busy = false; return; }
      var b = w.want, tell = w.tell; w.busy = true; w.want = null; w.tell = [];
      v2('PUT', 'grouped_light/' + id, b).then(function () { tell.forEach(function (t) { t[0]({}); }); }, function (e) { tell.forEach(function (t) { t[1](e); }); }).then(function () { setTimeout(next, GAP); });
    })();
  });
}
var DO = {
  look: function () { return me.key ? look() : Promise.resolve({ linked: false }); },
  link: link,
  set: function (q) { return set(String(q.id), q.on, q.bri, q.ct, q.xy); },
  stop: function (q) { return stop(String(q.id)); },
  tuned: tuned,
  begin: function () { return order('huesync', 'on', 25000); },   // it can take three tries, of three seconds each
  tune: function (q) { return Object.prototype.hasOwnProperty.call(TUNE, q.key) ? order('huesyncSetting', { key: TUNE[q.key], value: q.value }, 12000).then(tuned) : Promise.reject(fail('bad')); },
  forget: function () { me = {}; slow = null; try { fs.unlinkSync(KEPT); } catch (e) {} return Promise.resolve({ linked: false }); }
};

/* ---- the page asks here ---- */
function serve() {
  var word = crypto.randomBytes(18).toString('hex'), last = Date.now();
  var s = http.createServer(function (q, r) {
    function say(code, o) { r.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' }); r.end(JSON.stringify(o)); }
    if (q.url === '/made') return say(200, { made: MADE });
    var body = '';
    if (q.method !== 'POST' || q.url !== '/' + word) return say(403, { error: 'word' });
    last = Date.now();
    q.on('data', function (d) { body += d; if (body.length > 2000) q.destroy(); });
    q.on('end', function () {
      var o; try { o = JSON.parse(body); } catch (e) { return say(400, { error: 'bad' }); }
      if (o.do === 'quit') { say(200, {}); return setTimeout(function () { process.exit(0); }, 50); }
      if (!Object.prototype.hasOwnProperty.call(DO, o.do)) return say(400, { error: 'bad' });
      DO[o.do](o).then(function (x) { say(200, x); }, function (e) { say(200, { error: e.why || 'gone' }); });
    });
  });
  s.on('error', function () { process.exit(1); });
  s.listen(PORT, '127.0.0.1', function () { keep(WORD, word); });
  setInterval(function () { if (Date.now() - last > IDLE) process.exit(0); }, Math.min(30000, IDLE));
}
function word() { try { return fs.readFileSync(WORD, 'utf8').trim(); } catch (e) { return ''; } }
function made(cb) {
  var q = http.get({ host: '127.0.0.1', port: PORT, path: '/made' }, function (r) { var a = ''; r.on('data', function (d) { a += d; }); r.on('end', function () { try { cb(JSON.parse(a).made); } catch (e) { cb(''); } }); });
  q.setTimeout(1000, function () { q.destroy(); }); q.on('error', function () { cb(''); });
}
function quit(cb) {
  var q = http.request({ host: '127.0.0.1', port: PORT, path: '/' + word(), method: 'POST' }, function (r) { r.resume(); r.on('end', function () { setTimeout(cb, 150); }); });
  q.on('error', function () { cb(); }); q.end('{"do":"quit"}');
}
function start(tries) {
  made(function (m) {
    if (m === MADE) return console.log(word());
    if (m && tries === 40) return quit(function () { start(39); });
    if (tries === 40 || tries === 39 && !m) require('child_process').spawn(process.execPath, [__filename, 'serve'], { detached: true, stdio: 'ignore', cwd: '/' }).unref();
    if (tries > 0) return setTimeout(function () { start(Math.min(tries, 39) - 1); }, 80);
    process.exit(1);
  });
}
if (process.argv[2] === 'serve') serve(); else if (process.argv[2] === 'start') start(40); else if (process.argv[2] === 'quit') quit(function () {});
