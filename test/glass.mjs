// The Glass theme: node test/glass.mjs   (needs playwright; SHOTS=folder saves pictures)
import {ok, browser, tv, load, files} from './setup.mjs';
const b=await browser(), start=async(own,ms=400)=>{const p=await tv(b); await p.addInitScript(o=>{if(!localStorage.quickMenu)localStorage.quickMenu=JSON.stringify(Object.assign({language:'en'},o))},own); await load(p,ms); return p};
const K=async(p,...k)=>{for(const x of k){await p.keyboard.press(x);await p.waitForTimeout(60)}}, has=(p,c)=>p.evaluate(c=>document.documentElement.classList.contains(c),c), pics=p=>p.evaluate(()=>DEMO.pictures||0);
const F=p=>p.evaluate(()=>document.querySelector('.focus .name')?.textContent), V=p=>p.evaluate(()=>document.querySelector('.focus .ctl')?.textContent.trim());
const toPage=async(p,id)=>{for(let i=0;i<14&&!(await p.evaluate(()=>document.querySelector('.focus').classList.contains('gear')));i++)await K(p,'ArrowUp'); await K(p,'Enter'); await p.waitForTimeout(250); await K(p,'Escape'); for(let i=0;i<14&&(await p.evaluate(()=>PAGES[document.querySelector('.focus').index].id))!==id;i++)await K(p,'ArrowDown'); await K(p,'ArrowRight')};
const shot=(p,n)=>process.env.SHOTS&&p.screenshot({path:`${process.env.SHOTS}/glass-${n}.png`,clip:{x:0,y:0,width:900,height:1080}});
const rows=p=>p.evaluate(()=>[...document.querySelectorAll('#full .view:not([hidden]) .row:not([hidden]) .name')].map(e=>e.textContent));

let p=await start({});
ok('Black is what everybody has',!(await has(p,'glass')));
await toPage(p,'theme'); ok('Black has no glass settings',(await rows(p)).join()==='Theme',await rows(p));
await K(p,'ArrowRight'); ok('switched to Glass at once',await has(p,'glass')&&(await V(p))==='Glass',await V(p)); ok('its settings appear',(await rows(p)).join()==='Theme,Glass style,Transparency',await rows(p));
const tint=()=>p.evaluate(()=>Number(document.documentElement.style.getPropertyValue('--tint'))), was=await tint();
await K(p,'ArrowDown','ArrowDown','ArrowRight'); ok('more transparency, less tint',(await tint())<was,[was,await tint()]);
await p.evaluate(()=>{Menu.close()}); await p.waitForTimeout(300); await p.evaluate(()=>Menu.open()); await p.waitForTimeout(400); ok('kept for the next time',await has(p,'glass')&&/"theme":"glass"/.test((await files(p)).pop()||''));
ok('no pictures in the other styles',(await pics(p))===0);
await toPage(p,'theme'); await K(p,'ArrowUp'); for(let i=0;i<4&&(await F(p))!=='Theme';i++)await K(p,'ArrowDown'); await K(p,'ArrowLeft'); ok('and back to Black',!(await has(p,'glass'))&&(await rows(p)).join()==='Theme',await rows(p)); await p.close();

p=await start({theme:'glass'},600); await shot(p,'quick');
ok('four inputs in one line, with names',await p.evaluate(()=>{const e=[...document.querySelectorAll('.input')];return new Set(e.map(x=>x.offsetTop)).size===1&&e.every(x=>x.children[1].offsetHeight&&x.children[1].scrollWidth<=x.children[1].clientWidth)}),await p.evaluate(()=>[...document.querySelectorAll('.input .name')].map(e=>e.textContent)));
await K(p,'ArrowRight'); ok('right goes to the next input',(await F(p))==='PS5',await F(p));
await K(p,'ArrowUp','ArrowLeft'); await p.waitForTimeout(1000); const tip=()=>p.evaluate(()=>{const t=document.querySelector('#tip.shown');return t?[t.querySelector('b').textContent,t.querySelector('i').textContent]:null}); ok('no name yet after a second',!(await tip()));
await p.waitForTimeout(1400); ok('the name of the network after two',(await tip())?.join()==='Living room,Online · 5 GHz',await tip()); await shot(p,'wifi'); await K(p,'ArrowRight'); ok('gone when moving on',!(await tip())); await p.close();

p=await start({theme:'glass',blur:'on'},1600); ok('the first name of the setting still counts',await has(p,'glass-frosted')); ok('a picture behind the glass',await has(p,'blurred')&&(await pics(p))>1,await pics(p)); await shot(p,'blur');
ok('it is drawn',await p.evaluate(()=>[...document.querySelector('#quick .behind canvas').getContext('2d').getImageData(20,20,1,1).data].slice(0,3).some(x=>x>20)));
await p.evaluate(()=>{DEMO.noPicture=true}); await p.waitForTimeout(250); ok('a missed picture is not seen',await has(p,'blurred')); await p.waitForTimeout(3200); ok('without any: plain glass',!(await has(p,'blurred')));
await p.evaluate(()=>{DEMO.noPicture=false}); await p.waitForTimeout(3300); ok('and back again',await has(p,'blurred'));
await p.evaluate(()=>{DEMO.settings.picture.pictureMode.v='game';DEMO.told.forEach(f=>f())}); await p.waitForTimeout(3500); const g=await pics(p); await p.waitForTimeout(700); ok('no pictures while playing',(await pics(p))===g&&!(await has(p,'blurred')),[g,await pics(p)]);
await p.evaluate(()=>{DEMO.settings.picture.pictureMode.v='cinema';DEMO.told.forEach(f=>f())}); await p.waitForTimeout(3500); ok('again after the game',await has(p,'blurred'));
await p.evaluate(()=>Menu.close()); await p.waitForTimeout(400); const c=await pics(p); await p.waitForTimeout(900); ok('none while the menu is closed',(await pics(p))===c); await p.close();

for(const s of ['smoke','midnight','ribbed']){ p=await start({theme:'glass',glassStyle:s}); ok(s+' is drawn, not asked for',(await p.evaluate(()=>getComputedStyle(document.querySelector('#quick')).backgroundImage)).includes('gradient')&&(await pics(p))===0); await p.close(); }
p=await start({theme:'glass'}); await toPage(p,'picture'); const cut=await p.evaluate(()=>[...document.querySelectorAll('#full .view:not([hidden]) .row:not([hidden])')].map(e=>[e.classList.contains('first'),e.classList.contains('last')])); ok('the picture page is one plate, OLED brightness too',cut.filter(x=>x[0]).length===1&&cut.filter(x=>x[1]).length===1&&cut[0][0]&&cut[cut.length-1][1],cut); await p.close();
p=await start({theme:'glass',glassStyle:'frosted'},1400); await toPage(p,'theme'); ok('the full panel has the picture at once',await p.evaluate(()=>[...document.querySelectorAll('#full .behind canvas')].some(c=>c.getContext('2d').getImageData(20,20,1,1).data[3]))); await p.close();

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
