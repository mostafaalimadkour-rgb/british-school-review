// One recorded voice for everything that is not a lesson: questions, words, stories and reading texts.
// Each clip is a small sound inside a pack. Longer texts are put together from clips. SAYX is the list of clips, in sayx.js
const SAYM={"?":"question mark",".":"full stop","!":"exclamation mark",",":"comma",":":"colon",";":"semicolon","“ ”":"speech marks","’":"apostrophe","<":"less than",">":"greater than","=":"equals","+":"plus","−":"minus","×":"times","÷":"divided by"};
const sayClean=t=>isAr(t)?arSay(t):String(t).replace(/\*\*/g,"").replace(/[a-z]+_+[a-z]*|_+[a-z]+/gi," ").replace(/(?:_ ?)+/g," blank ").replace(/[“”"]/g,"").replace(/[‘’]/g,"'").replace(/…/g,".").replace(/\s*\n+\s*/g," \n ").replace(/([.?!,])\.(?=\s|$)/g,"$1").replace(/[ \t]+/g," ").trim();
const sayKey=t=>isAr(t)?arSay(t).replace(/\s+/g," ").replace(/[.!,;:،؛؟\s]+$/,""):SAYM[String(t).trim()]||sayClean(t).toLowerCase().replace(/\n/g," ").replace(/\s+/g," ").replace(/[.!,;:\s]+$/,"").trim();
// A number, with its money sign, unit, fraction or time, or one sign of a sum
const SAYN=/£?\d[\d,]*(?:\.\d+)?(?:\/\d+|:\d\d)?(?:\s?(?:cm²|m²|cm³|cm|mm|km|kg|ml|p|m|g|l|°|%)(?![\w²³]))?|[+−×÷=<>]/g;
const sayParts=t=>sayClean(t).split(/(?<=[.?!؟])\s+|\s*\n\s*/).map(z=>z.trim()).filter(z=>sayKey(z)||SAYM[z]);
// Turns a text into clip names, or null when one part has no recording. need collects what is missing, for the recorder
function sayPlan(t,has,need){const whole=k=>has(k)?[k]:null,k0=sayKey(t);if(!k0)return null;const w0=whole(k0);if(w0)return w0;
 const num=n=>{const k=sayKey(n);if(has(k))return[k];let m=n.replace(/,/g,"").match(/^(\d+)$/);if(m){const v=+m[1];if(v<=1000)return need?(need(n,k),[k]):null;if(v<1e6){const a=num(String(Math.floor(v/1000))),r=v%1000;if(!a)return null;const c=r?(r<100?"thousand and":"thousand"):"thousand",q=r?num(String(r)):[];need&&!has(c)&&need(c,c);return q&&(has(c)||need)?[...a,c,...q]:null}if(v==1e6){need?.("1 million","1000000");return need||has("1000000")?["1000000"]:null}}
   if(need)return need(n,k),[k];return null};
 const bit=s=>{const k=sayKey(s);if(!k)return[];if(has(k))return[k];if(!/\d|[+−×÷=<>]/.test(s))return need?(need(s,k),[k]):null;
  const out=[];let i=0;const words=z=>{z=z.replace(/^[\s,.]+|[\s,.]+$/g,"");if(!z)return 1;if(/^\?+$/.test(z)){const e=/[+−×÷=]/.test(s);if(!e)return 1;if(!has("what")&&!need)return 0;need&&!has("what")&&need("what","what");out.push("what");return 1}const q=/^\? /.test(z)&&/[+−×÷=]/.test(s);if(q)z="what "+z.slice(2);const y=sayKey(z);if(!y)return 1;if(!has(y)){if(!need)return 0;need(z,y)}out.push(y);return 1};
  for(const m of s.matchAll(SAYN)){if(!words(s.slice(i,m.index)))return null;const g=SAYM[m[0]];if(g){if(!has(g)){if(!need)return null;need(g,g)}out.push(g)}else{const n=num(m[0]);if(!n)return null;out.push(...n)}i=m.index+m[0].length}
  return words(s.slice(i))?out:null};
 const out=[],P=sayParts(t);for(const[j,p]of P.entries()){if(j)out.push("~");const o=p.split(/, (?:or )?(?=\S)/),list=/, or /.test(p)&&!/^Listen/.test(p)&&o.length>1?p.split(/, or /):[p];for(const[i,z]of list.entries()){if(i){out.push("~");if(i==list.length-1){if(!has("or")){if(!need)return null;need("or","or")}out.push("or")}}const b=SAYM[z.replace(/[.](?=.)/,"").trim()]?whole(SAYM[z.trim()]||"")||bit(z):bit(z);if(!b)return null;out.push(...b)}}
 return out.length?out:null}
const SAY=(()=>{let au,run=0,end=null,url="";const packs={},hit=k=>k=="~"||Object.hasOwn(SAYX,k);
 const pack=n=>packs[n]??=fetch("voice/p"+n+".mp3",{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete packs[n];throw e});
 const stop=()=>{run++;try{au?.pause()}catch{}const e=end;end=null;e?.()};
 async function play(keys){stop();const me=run;au??=new Audio();if(!au.src){au.src=SILENT;au.play().catch(()=>{})}
  const parts=await Promise.all(keys.map(async k=>{const[p,o,l]=SAYX[k];return new Uint8Array(await pack(p),o,l)}));if(me!=run)return;const u=URL.createObjectURL(new Blob(parts,{type:"audio/mpeg"}));au.src=u;if(url)URL.revokeObjectURL(url);url=u;
  await new Promise((ok,no)=>{end=ok;au.onended=()=>{end=null;ok()};au.onerror=()=>no(new Error("sound"));au.play().catch(e=>me==run?no(e):ok())})}
 return{plan:t=>sayPlan(t,hit),can:t=>!!sayPlan(t,hit),stop,
  // raw is the voice used only for words made up on the spot, such as the live teacher
  wrap:(raw,fix=t=>t)=>({raw:()=>!!raw(),async speak(t,o){raw()?.stop?.();const p=sayPlan(t,hit);if(p){const me=run+1;try{return await play(p)}catch(e){if(me!=run)return}}stop();const r=raw();if(!r)throw{code:"unavailable"};return r.speak(fix(t),o)},stop(){stop();raw()?.stop?.()}})}})();
