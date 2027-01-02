// The film player of a drawn lesson. The recorded voice is the clock; where a drawing needs longer, the voice waits for the hand.
// A phrase is {k,say,draw,src,a0,a1,wait}. x.clip(src) gives {d: mp3 bytes, at: where each 24 ms frame starts}
const makeFilm=x=>{const el=document.createElement("div");el.className="dw";el.innerHTML=`<div class="dwb"><div class="dwh"></div></div><p class="dwc"></p><button class="dwg" hidden></button><div class="row dwr"><button class="o" data-dw="pause">Pause</button><button class="o" data-dw="again">Watch again</button><div class="dwv" role="group"><b class="dws0"></b><span class="dwq" dir="ltr"><button class="o" data-dw="down">🐢 −</button><span class="dwm"></span><button class="o" data-dw="up">+ 🐇</button></span></div><input type="range" min="0" max="1000" value="0" aria-label="Move through this film"></div>`;
 const $=q=>el.querySelector(q),host=$(".dwh"),cap=$(".dwc"),big=$(".dwg"),bar=$("input"),au=new Audio(),SIL="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
 // The speed of the voice and the hand together, like the volume of a loudspeaker: eight steps. The choice is kept in this browser
 const SPD=[.6,.68,.76,.84,.92,1,1.12,1.25];let sp=3;try{sp=+(localStorage.getItem("film-rate")??3)}catch{}if(!SPD[sp])sp=3;
 const meter=()=>{const g=$(".dwv"),W=x.tr||(s=>s);g.setAttribute("aria-label",W("Speed"));$(".dws0").textContent=W("Speed");$("[data-dw=down]").setAttribute("aria-label",W("Slower"));$("[data-dw=up]").setAttribute("aria-label",W("Faster"));$("[data-dw=down]").disabled=!sp;$("[data-dw=up]").disabled=sp==7;$(".dwm").innerHTML=SPD.map((_,i)=>`<i data-sp="${i}" class="${i<=sp?"on":""}" style="height:${10+i*3}px"></i>`).join("")};
 const speed=n=>{sp=Math.max(0,Math.min(7,n));rate=SPD[sp];try{localStorage.setItem("film-rate",sp)}catch{}au.defaultPlaybackRate=au.playbackRate=rate;meter()};
 let P=null,run=0,url="",rate=SPD[sp],last=0,unlocked=0;const W=x.tr||(s=>s);
 // The words come onto the card one by one, as the voice says them (p.w: when each word starts). For Arabic this is worked out from the length of the words. Where the sentence has as many marks inside as the voice has pauses, each part keeps to its own time.
 // A word that stands next to a pause starts after the pause, because the voice may wait there for the hand
 let cw=[],ck="";const starts=(a,d,g=[])=>{const stop=i=>/[.,?!:;،؟؛…]["”’)]*$/.test(a[i]),S=a.map((_,i)=>i).filter(i=>i<a.length-1&&stop(i)),o=[],fit=S.length&&S.length==g.length,part=(i,j,u,v)=>{const w=a.slice(i,j+1).map((z,n)=>z.length+1.5+(!fit&&stop(i+n)?4:0)),W=w.reduce((x,y)=>x+y,0);let c=0;for(const z of w){o.push(u+(v-u)*c/W);c+=z}};
  if(fit)[...S,a.length-1].reduce((i,j,n)=>(part(i,j,n?g[n-1]:0,g[n]??d),j+1),0);else{part(0,a.length-1,0,d);for(const q of g){let i=0;o.forEach((z,n)=>{if(Math.abs(z-q)<Math.abs(o[i]-q))i=n});if(i&&Math.abs(o[i]-q)<.5&&q>o[i-1]&&q+.08<(o[i+1]??1e9))o[i]=q+.08}}return o};
 const say=(t,p,v=1e9)=>{const k=t+(p?p.s0:"");if(ck!=k){ck=k;cap.replaceChildren();const a=t.split(/\s+/).filter(Boolean),s=p?p.w?.length==a.length?p.w.map(z=>z/100):starts(a,p.s1-p.s0,p.g):[];cw=a.map((w,i)=>{const e=document.createElement("span");e.textContent=w;cap.append(i?" ":"",e);return[e,s[i]??-1,-1]})}
  cw.forEach((z,i)=>{const on=v>=z[1]-.06?(v<1e8&&!(v>=(cw[i+1]?.[1]??1e8)-.06)?2:1):0;if(z[2]!=on){z[2]=on;z[0].className=on==2?"on now":on?"on":""}})};
 const btn=()=>{const b=$("[data-dw=pause]");b.textContent=W(P?.on?"Pause":"Go on");b.disabled=!P||P.over;$("[data-dw=again]").disabled=!P};
 const show=()=>{P.B.show(P.c,P.t);{const p=P.c.ph[P.i],u=P.t-p.F-p.pre;say(p.say||"",p,P.over||p.s1-p.a0-p.dur<.02&&u>p.dur?1e9:p.a0-p.s0+Math.max(u<0?-1:0,Math.min(p.dur,u)))}if(!P.drag)bar.value=Math.min(1000,P.t/P.c.end*1000)};
 const halt=()=>{run++;try{au.pause()}catch{}if(P){P.on=0;P.snd=0;P.hold=0}x.mark?.();btn()};
 const pop=(t,f)=>{big.hidden=!t;big.textContent=W(t||"");big.onclick=f?e=>{e.stopPropagation();big.hidden=true;f()}:null};
 // Start the sentence, or a later part of it
 function voice(off=0){const p=P.c.ph[P.i],me=run;x.mark?.(p.k);const z=P.q?null:P.src[p.src];if(!z){P.sil=1;return}
  const at=p.a0+off;if(P.keep==p.src&&!au.paused&&Math.abs(au.currentTime+P.t0-at)<.3){P.snd=1;P.keep=0;return}
  const n=Math.max(0,Math.floor(at/.024)-2),u=URL.createObjectURL(new Blob([z.d.subarray(z.at[Math.min(n,z.at.length-1)])],{type:"audio/mpeg"}));P.t0=n*.024-.046;P.keep=0;au.src=u;if(url)URL.revokeObjectURL(url);url=u;au.defaultPlaybackRate=au.playbackRate=rate;au.preservesPitch=true;P.hold=1;
  au.play().then(()=>{if(me!=run)return;P.hold=0;P.snd=1},e=>{if(me!=run||e.name=="AbortError")return;P.hold=0;if(e.name=="NotAllowedError"){halt();pop("Start",()=>resume())}else P.sil=1})}
 function tick(now,me){if(me!=run||!P?.on)return;requestAnimationFrame(t=>tick(t,me));const dt=Math.min(.1,(now-last)/1000)*rate;last=now;if(P.hold)return;const p=P.c.ph[P.i],S=p.F+p.pre;P.t+=dt;
  if(P.snd){const q=S+au.currentTime+P.t0-p.a0;if(Math.abs(P.t-q)>.14)P.t=q;if(q>=S+p.dur+.04||au.ended){P.snd=0;P.said=1;const n=P.c.ph[P.i+1];if(n&&n.src==p.src&&!n.pre&&!p.wait&&Math.abs(n.F-S-p.dur-(n.a0-p.a1))<.05&&!au.ended)P.keep=p.src;else au.pause()}}
  else if(!P.said&&!P.sil&&P.t>=S){P.t=S;voice()}
  else if(P.sil&&P.t>=S+p.dur){P.sil=0;P.said=1}
  if(P.said&&P.t>=p.end-.02){if(p.wait&&!p.done){p.done=1;halt();show();pop("I have thought about it. Go on!",()=>resume());return}
   if(P.i==P.c.ph.length-1){P.t=P.c.end+9;show();P.over=1;halt();bar.value=1000;P.end?.();return}P.i++;P.said=P.sil=0}
  show()}
 const resume=()=>{if(!P)return;const me=++run;P.on=1;btn();last=performance.now();const p=P.c.ph[P.i],S=p.F+p.pre;P.keep=0;if(!P.said&&P.t>S+.05)voice(P.t-S);requestAnimationFrame(t=>tick(t,me))};
 const seek=t=>{halt();pop();P.over=0;let i=P.c.ph.findIndex(p=>t<p.end-.02);if(i<0)i=P.c.ph.length-1;const p=P.c.ph[i],S=p.F+p.pre;P.i=i;P.t=t;P.sil=0;P.said=t>S+p.dur-.25?1:0;show()};
 // base: phrases that are on the board already; hint: drawn on top; end: what to do when the film is over
 async function play(list,o={}){halt();pop();$("[data-dw=again]").textContent=W("Watch again");meter();cap.dir="auto";const me=run;if(!unlocked&&!o.quiet){unlocked=1;au.src=SIL;au.play().catch(()=>{})}
  const B=new Board(host,o.title||"");if(o.base)B.show(B.build(o.base),1e4);P={B,c:B.build(list,o.hint),t:0,i:0,q:o.quiet,src:{},end:o.end};show();btn();const tm=setTimeout(()=>{if(me==run)say(W("Getting the voice ready…"))},400);
  if(!o.quiet)await Promise.all([...new Set(list.map(p=>p.src))].map(async k=>{try{P.src[k]=await x.clip(k)}catch{}}));clearTimeout(tm);if(me!=run)return;resume()}
 el.addEventListener("click",e=>{const q=e.target.closest("[data-sp]");if(q){e.stopPropagation();return speed(+q.dataset.sp)}const d=e.target.closest("[data-dw]")?.dataset.dw;if(!d)return;e.stopPropagation();if(d=="down"||d=="up")speed(sp+(d=="up"?1:-1));else if(!P)return;else if(d=="pause"){if(P.on)halt();else{pop();resume()}}else if(d=="again"){for(const p of P.c.ph)p.done=0;seek(0);resume()}});
 bar.addEventListener("input",()=>{if(!P)return;P.was??=P.on;P.drag=1;seek(bar.value/1000*P.c.end)});bar.addEventListener("change",()=>{if(!P)return;P.drag=0;if(P.was)resume();P.was=null});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&P?.on)halt()});
 return{el,play,halt,quiet(q){if(P){P.q=q;if(q&&P.snd){au.pause();P.snd=0;P.sil=1}}},now:()=>P&&{t:P.t,i:P.i,k:P.c.ph[P.i].k,on:!!P.on,over:!!P.over,wait:!big.hidden,end:P.c.end,snd:!!P.snd,n:P.c.ph.length,ct:au.currentTime,err:Object.keys(P.src).length}}};
