/* The weather Glasshouse has, for the top of the quick menu. A page cannot ask Glasshouse, which only answers its own pages,
   so this does, on the TV itself. It asks nobody outside: Glasshouse already knows, from Open-Meteo or Home Assistant.
   usage: node weather.js   prints {"there":false} without Glasshouse, {"there":true,"now":{...}} with its weather,
                            "now":null where no weather is set up, and no "now" at all when Glasshouse does not answer.
   Written for old TVs as well: no modern syntax. */
'use strict';
var fs = require('fs'), http = require('http'), HOME = process.env.GLASSHOUSE || '/var/lib/tvweb', said = false;
function say(o) { if (!said) { said = true; console.log(JSON.stringify(o)); process.exit(0); } }
if (!fs.existsSync(HOME + '/tvweb.js')) say({ there: false });
else {
  var port = 8080;
  try { port = parseInt(JSON.parse(fs.readFileSync(HOME + '/config.json', 'utf8')).port, 10) || port; } catch (e) {}
  var q = http.get({ host: '127.0.0.1', port: port, path: '/api/home/weather' }, function (r) {
    var all = '';
    r.setEncoding('utf8');
    r.on('data', function (d) { all += d; if (all.length > 20000) say({ there: true }); });
    r.on('end', function () {
      var w; try { w = JSON.parse(all); } catch (e) { return say({ there: true }); }
      if (!w || typeof w.ok !== 'boolean' || w.error) return say({ there: true });
      if (!w.ok || typeof w.temp !== 'number') return say({ there: true, now: null });
      say({ there: true, now: { sky: w.condition, temp: w.temp, city: w.city, high: w.high, low: w.low, rain: w.rain, from: w.source } });
    });
  });
  q.on('error', function () { say({ there: true }); });
  setTimeout(function () { say({ there: true }); }, 4000);
}
