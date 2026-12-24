// Settings of the first Glass theme, under its old names, are taken over: node test/carried.mjs   (needs playwright)
import {ok, browser, tv, load, done} from './setup.mjs';
const b=await browser(), was=async o=>{const p=await tv(b); await p.addInitScript(o=>{if(!localStorage.quickMenu)localStorage.quickMenu=JSON.stringify(o)},o); await load(p,700); const r=await p.evaluate(()=>[document.documentElement.className,JSON.parse(localStorage.quickMenu||'{}')]); await p.close(); return r};
const S={language:'en',hue:'on',pins:['sound.autoVolume'],lookMode:'same'}, L=(g,x={})=>({theme:'glass',glassStyle:g,menuColor:'none',transparency:60,...x});
let r=await was({...S,...L('side'),panelSide:'right',all:L('side')}); ok('Side panel: Solid, at the right edge',/theme-glass style-solid at-right attached/.test(r[0]),r[0]);
r=await was({...S,...L('side',{panelSide:'left',placed:true}),all:L('side',{panelSide:'left',placed:true})}); ok('or at the left one',/style-solid attached/.test(r[0])&&!/at-right/.test(r[0]),r[0]);
r=await was({...S,...L('floating',{menuColor:'blue'}),all:L('floating',{menuColor:'blue'})}); ok('Floating: Clear, with its color',/style-clear colored color-blue/.test(r[0]),r[0]);
r=await was({...S,theme:'black',glassStyle:'clear',menuColor:'none',panelSide:'left',all:{theme:'black',glassStyle:'clear',menuColor:'none'}}); ok('Black stays Black',/^theme-black$/.test(r[0]),r[0]);
r=await was({...S,lookMode:'each',...L('fade'),all:L('fade'),looks:{HDMI_1:L('side'),home:{theme:'black',glassStyle:'clear'}}}); ok('a look of an input comes along',/style-solid at-right attached/.test(r[0]),r[0]);
await b.close(); done('CARRIED');
