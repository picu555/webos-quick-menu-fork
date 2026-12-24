// The line at the bottom is right the moment the menu opens: node test/line.mjs   (needs playwright)
import {ok, browser, tv, load, done} from './setup.mjs';
const b=await browser(), p=await tv(b); await p.addInitScript(()=>{if(!localStorage.quickMenu)localStorage.quickMenu='{"language":"en"}'}); await load(p,1200);
const set=(mode,range,hdr,hz,audio,tell=true)=>p.evaluate(([m,r,h,z,a,t])=>{DEMO.settings.picture.pictureMode.v=m;DEMO.range=r;DEMO.video.videoInfo.hdrType=h;DEMO.video.frameRate=z;DEMO.audio='AUDIO_CODEC_'+a;if(t)DEMO.told.forEach(f=>f())},[mode,range,hdr,hz,audio,tell]);
const close=async()=>{await p.evaluate(()=>Menu.close()); await p.waitForTimeout(400)};
// Every line on the screen from the opening on, with when it came
const shown=async()=>{await p.evaluate(()=>{window.T=[];window.T0=performance.now();(function f(){const e=document.querySelector('#quick .size').parentNode,v=[...e.children].map(c=>c.textContent||c.querySelector('img').alt).join(' ');if(!T.length||v!==T[T.length-1][0])T.push([v,Math.round(performance.now()-T0)]);window.R=requestAnimationFrame(f)})();Menu.open()}); await p.waitForTimeout(3200); return p.evaluate(()=>{cancelAnimationFrame(R);return T})};
const SDR='4K 60Hz SDR PCM', FILM='4K 24Hz Dolby Vision Dolby Audio', last=t=>t[t.length-1];
const film=()=>set('dolbyHdrCinema','dolbyHdr','dolbyvision',23.976,'AC3'), home=()=>set('expert1','sdr','none',60,'PCM'); let t;
await p.waitForTimeout(6000); await close(); await home(); await p.waitForTimeout(100); await shown(); await close();
await film(); await p.waitForTimeout(100); t=await shown(); ok('a film, for the first time: the picture within 0.3 s',(t.find(x=>/^4K 24Hz Dolby Vision/.test(x[0]))||[0,9e9])[1]<300&&last(t)[0]===FILM,t); await close();
await home(); await p.waitForTimeout(100); t=await shown(); ok('back: right at once',t.length===1&&t[0][0]===SDR,t); await close();
await film(); await p.waitForTimeout(100); t=await shown(); ok('the film again: right at once, sound too',t.length===1&&t[0][0]===FILM,t); await close();
await home(); await p.waitForTimeout(100); await shown(); await close();
await set('expert1','sdr','none',24,'AC3',false); t=await shown(); ok('only the rate has changed: right within 0.3 s',(t.find(x=>/^4K 24Hz SDR/.test(x[0]))||[0,9e9])[1]<300&&last(t)[0]==='4K 24Hz SDR Dolby Audio',t); await close();
await set('expert1','sdr','none',60,'PCM',false); await shown(); await close(); await set('expert1','sdr','none',24,'AC3',false); t=await shown(); ok('and the second time with its sound, in one step',t.length===2&&t[1][0]==='4K 24Hz SDR Dolby Audio'&&t[1][1]<300,t); await close();
await set('expert1','sdr','none',24,'PCM',false); t=await shown(); ok('another sound than last time: corrected',last(t)[0]==='4K 24Hz SDR PCM',t);
// The rest of the menu comes along: every change of the whole menu, from the opening on
const whole=async()=>{await p.evaluate(()=>{window.T=[];window.T0=performance.now();(function f(){const v=[...document.querySelectorAll('#quick .row:not([hidden])')].map(e=>e.innerText.replace(/\s+/g,' ')).join('|');if(!T.length||v!==T[T.length-1][0])T.push([v,Math.round(performance.now()-T0)]);window.R=requestAnimationFrame(f)})();Menu.open()}); await p.waitForTimeout(3200); return p.evaluate(()=>{cancelAnimationFrame(R);return T})};
const light=v=>p.evaluate(v=>{DEMO.settings.picture.backlight.v=v},v);
await close(); await light(100); await set('dolbyHdrCinemaBright','dolbyHdr','dolbyvision',24,'AC3'); await p.waitForTimeout(100); t=await whole(); ok('a mode never seen: name at once, its brightness within 0.5 s',!/ISF/.test(t[0][0])&&last(t)[1]<500&&/100/.test(last(t)[0]),t); await close();
await light(80); await home(); await p.waitForTimeout(100); t=await whole(); ok('and back: the whole menu at once',t.length===1&&/80.*ISF/.test(t[0][0]),t);
await light(100); await set('dolbyHdrCinemaBright','dolbyHdr','dolbyvision',24,'AC3'); await p.waitForTimeout(250); ok('a film starts with the menu open: all of it within 0.25 s',await p.evaluate(()=>/100/.test(document.querySelector('#quick .row.big').innerText)&&!/ISF/.test(document.querySelector('#quick').innerText)));
await p.evaluate(()=>{DEMO.settings.picture.pictureMode.v='game';DEMO.told.forEach(f=>f())}); await p.waitForTimeout(500); ok('a game: still waits until the TV is sure',await p.evaluate(()=>!document.querySelector('#quick .game')));
await p.waitForTimeout(2200); ok('and then its view',await p.evaluate(()=>!!document.querySelector('#quick .game')||document.querySelector('#quick').classList.contains('game')));
await home(); await p.waitForTimeout(2600);
await film(); await p.waitForTimeout(400); ok('a change while the menu is open',await p.evaluate(()=>/24Hz/.test(document.querySelector('#quick .size').textContent)));
ok('nothing left listening after closing',(await close(),await p.evaluate(()=>DEMO.open))===0);
await b.close(); done('LINE');
