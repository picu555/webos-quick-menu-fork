// The arrows of a setting with the pointer: a click on one or right beside it steps, anywhere else opens the list: node test/arrows.mjs   (needs playwright)
import {ok, browser, tv, load, done} from './setup.mjs';
const b=await browser(), p=await tv(b); await p.addInitScript(()=>{localStorage.quickMenu='{"language":"en","menuBrightness":70}'}); await load(p,900);
await p.evaluate(()=>document.querySelector('.gear').press()); await p.waitForTimeout(500);
const row=(k,s)=>p.evaluate(([k,s])=>{const r=[...document.querySelectorAll('#full .row')].find(e=>e.row.spec.k===k),q=(s?r.querySelector(s):r).getBoundingClientRect();return {x:q.left,y:q.top+q.height/2,w:q.width,v:String(r.row.value()),list:!!document.querySelector('#full .option')}},[k,s]);
const click=async(k,s,dx)=>{const a=await row(k); await p.mouse.move(a.x+30,a.y); await p.waitForTimeout(80); const q=await row(k,s); await p.mouse.move(q.x+q.w/2+dx,q.y); await p.waitForTimeout(60); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(250); const r=await row(k); if(r.list){await p.keyboard.press('Escape');await p.waitForTimeout(200)} return [q.v,r.v,r.list]};
for(const dx of [0,-8,8,14,20]){ const [a,z,l]=await click('pictureMode','.step:last-child',dx); ok('next, '+dx+' px off: one further',a!==z&&!l,[a,z,l]); const [c,d,m]=await click('pictureMode','.step:first-child',-dx); ok('previous, '+-dx+' px off: one back',c===z&&d===a&&!m,[c,d,m]); }
{ const [a,z,l]=await click('pictureMode','.name',0); ok('on the name: the list',a===z&&l,[a,z,l]); }
{ const [a,z]=await click('contrast','.step:last-child',12); ok('a number: one more',Number(z)===Number(a)+1||a===z&&Number(a)===100,[a,z]); const [c,d]=await click('contrast','.track',0); ok('the middle of its slider: half',Math.abs(Number(d)-50)<=1,[c,d]); }
await b.close(); done('ARROWS');
