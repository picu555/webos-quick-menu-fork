// The Glass theme: node test/glass.mjs   (needs playwright; SHOTS=folder saves pictures)
import {ok, browser, tv, load, files} from './setup.mjs';
const b=await browser(), start=async(own,ms=1000)=>{const p=await tv(b); await p.addInitScript(o=>{if(!localStorage.quickMenu)localStorage.quickMenu=JSON.stringify(Object.assign({language:'en'},o))},own); await load(p,ms); return p};
const K=async(p,...k)=>{for(const x of k){await p.keyboard.press(x);await p.waitForTimeout(60)}}, has=(p,c)=>p.evaluate(c=>document.documentElement.classList.contains(c),c);
const F=p=>p.evaluate(()=>document.querySelector('.focus .name')?.textContent), V=p=>p.evaluate(()=>document.querySelector('.focus .ctl')?.textContent.trim());
const toPage=async(p,id)=>{for(let i=0;i<14&&!(await p.evaluate(()=>document.querySelector('.focus').classList.contains('gear')));i++)await K(p,'ArrowUp'); await K(p,'Enter'); await p.waitForTimeout(250); if(await p.evaluate(()=>!document.querySelector('.focus').classList.contains('tab')))await K(p,'Escape'); for(let i=0;i<14&&(await p.evaluate(()=>PAGES[document.querySelector('.focus').index].id))!==id;i++)await K(p,'ArrowDown'); await K(p,'ArrowRight')};
const shot=(p,n)=>process.env.SHOTS&&p.screenshot({path:`${process.env.SHOTS}/glass-${n}.png`,clip:{x:0,y:0,width:900,height:1080}});
const rows=p=>p.evaluate(()=>[...document.querySelectorAll('#full .view:not([hidden]) .row:not([hidden]) .name')].map(e=>e.textContent));

let p=await start({});
ok('Black is what everybody has',!(await has(p,'glass')));
await toPage(p,'theme'); ok('Black has no glass settings',(await rows(p)).join()==='Look for each input,Theme,Menu position',await rows(p));
await K(p,'ArrowDown','ArrowRight'); ok('switched to Glass at once',await has(p,'glass')&&(await V(p))==='Glass',await V(p)); ok('its settings appear',(await rows(p)).join()==='Look for each input,Theme,Glass style,Menu color,Transparency,Menu position',await rows(p));
const tint=()=>p.evaluate(()=>Number(document.documentElement.style.getPropertyValue('--tint'))), was=await tint();
await K(p,'ArrowDown','ArrowDown','ArrowDown','ArrowRight'); ok('more transparency, less tint',(await tint())<was,[was,await tint()]);
await p.evaluate(()=>{Menu.close()}); await p.waitForTimeout(300); await p.evaluate(()=>Menu.open()); await p.waitForTimeout(400); ok('kept for the next time',await has(p,'glass')&&/"theme":"glass"/.test((await files(p)).pop()||''));
await toPage(p,'theme'); await K(p,'ArrowUp'); for(let i=0;i<4&&(await F(p))!=='Theme';i++)await K(p,'ArrowDown'); await K(p,'ArrowLeft'); ok('and back to Black',!(await has(p,'glass'))&&(await rows(p)).join()==='Look for each input,Theme,Menu position',await rows(p)); await p.close();

p=await start({theme:'glass'},600); await shot(p,'quick');
ok('four inputs in one line, with names',await p.evaluate(()=>{const e=[...document.querySelectorAll('.input')];return new Set(e.map(x=>x.offsetTop)).size===1&&e.every(x=>x.children[1].offsetHeight&&x.children[1].scrollWidth<=x.children[1].clientWidth)}),await p.evaluate(()=>[...document.querySelectorAll('.input .name')].map(e=>e.textContent)));
await K(p,'ArrowRight'); ok('right goes to the next input',(await F(p))==='PS5',await F(p));
await K(p,'ArrowUp','ArrowLeft'); const tip=()=>p.evaluate(()=>{const t=document.querySelector('#tip.shown');return t?[t.querySelector('b').textContent,t.querySelector('i').textContent]:null}); await p.waitForTimeout(250); ok('the name of the network almost at once',(await tip())?.join()==='Living room,Online · 5 GHz',await tip()); await p.waitForTimeout(200); await shot(p,'wifi'); await K(p,'ArrowRight'); ok('gone when moving on',!(await tip())); await p.close();

// A style that is gone: Frosted asked the TV for pictures of the video, and that never happens again
for(const o of [{glassStyle:'frosted'},{blur:'on'}]){ p=await start({theme:'glass',...o},1500); ok('gone, so Clear: '+JSON.stringify(o),await has(p,'glass-clear')&&!(await has(p,'glass-frosted'))); ok('nothing is captured',!(await p.evaluate(()=>DEMO.calls.some(c=>/capture/.test(JSON.stringify(c)))))&&!(await p.evaluate(()=>TV.picture))); await p.close(); }
for(const s of ['smoke','floating','fade','light','side']){ p=await start({theme:'glass',glassStyle:s}); ok(s+' is there',await has(p,'glass-'+s)&&(await p.evaluate(()=>getComputedStyle(document.querySelector('#quick')).backgroundColor!==''))); await toPage(p,'picture');
  // The selected row has the shape and the size of every other one
  const shape=await p.evaluate(()=>[...document.querySelectorAll('#full .view:not([hidden]) .row:not([hidden])')].map(e=>{const c=getComputedStyle(e);return [c.borderRadius,e.offsetWidth,e.offsetHeight].join()})); ok(s+': all rows have one shape, the selected one too',new Set(shape).size===1&&shape.length>5,shape); await p.close(); }

// Everything fits, in every language, also with three pinned settings during a game
for(const l of ['en','pt','de']){
  p=await start({theme:'glass',language:l},500);
  await p.addStyleTag({content:'html{background:linear-gradient(120deg,#e8b070,#7a4a68 45%,#23405e)!important}'});
  const over=()=>p.evaluate(()=>[...document.querySelectorAll('.row:not([hidden]) .name,.row:not([hidden]) .value,#help p,.option .name,.head span')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow==='hidden').map(e=>e.textContent));
  for(const id of await p.evaluate(()=>PAGES.map(x=>x.id))){ await p.evaluate(()=>{Menu.close()}); await p.waitForTimeout(150); await p.evaluate(()=>Menu.open()); await p.waitForTimeout(200); await toPage(p,id); await p.waitForTimeout(150); const bad=new Set(await over()); const n=await p.evaluate(()=>document.querySelectorAll('.view:not([hidden]) .row:not([hidden])').length); for(let i=0;i<n;i++){await p.keyboard.press('ArrowDown');(await over()).forEach(x=>bad.add(x))} ok(l+' '+id+' fits',!bad.size,[...bad]); await shot(p,l+'-'+id); }
  await p.close();
  p=await start({theme:'glass',language:l,pins:['picture.contrast','sound.autoVolume','picture.energySaving']},400);
  await p.evaluate(()=>{DEMO.settings.picture.pictureMode.v='game';DEMO.range='hdrALLM';DEMO.vrr='VRR';DEMO.video.videoInfo.hdrType='HDR10';DEMO.told.forEach(f=>f())}); await p.waitForTimeout(3800);
  const h=await p.evaluate(()=>{const q=document.querySelector('#quick').getBoundingClientRect(),l=document.querySelector('#line').getBoundingClientRect();return [Math.round(q.bottom),Math.round(l.bottom),document.querySelector('#hero').hidden]}); ok(l+' the longest game view stays on the screen',h[0]<=1062&&h[1]<=h[0]-20&&!h[2],h); await shot(p,l+'-long'); await p.close();
}
await b.close();
const {done}=await import('./setup.mjs'); done('GLASS');
