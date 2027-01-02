// Years 3 and 5 hold the lessons of the school books and nothing else. Lists, games, stories, tests and tasks of other lessons are taken out here, before the app starts
for(const y of[3,5]){const V=LV[y],B=new Set(BOOKS[y].flatMap(b=>b.u.flatMap(u=>u[1].flatMap(r=>r[2])))),has=i=>B.has(i)&&!!LSN[y]?.[i],id=z=>/^\d?[A-Z][a-z]?\d+$/.test(z),cut=(a,f)=>a&&a.splice(0,a.length,...a.filter(f));
 if(!LSN[y])continue;
 for(const k in V.MAPS){const u=V.MAPS[k].map(([n,t,l])=>[n,t,l.filter(o=>has(o[0])).map(o=>[o[0],o[1],o[2].filter(n=>!id(n)||has(n)),y])]).filter(u=>u[2].length);if(u.length)V.MAPS[k]=u;else delete V.MAPS[k]}
 for(const a of[SORT[y],ROW[y],TRUE[y]])cut(a,z=>has(z[0]));cut(SIMS[y],z=>has(z.o));cut(LABS[y],z=>has(z.o));const sets={scisort:SORT[y],sciorder:ROW[y],scitrue:TRUE[y]};
 for(const k in MORE){const M=MORE[k][y];if(!M)continue;if(!V.MAPS[k]){delete MORE[k][y];continue}for(const p of["sort","order","true"]){cut(M[p],z=>has(z[0]));sets[k+p]=M[p]}cut(M.do,z=>has(z.o))}
 for(const k in V.GAMES){const g=V.GAMES[k],s=sets[k];if(!V.MAPS[g.s]||s&&s.length<3||!s&&!has(g.o))delete V.GAMES[k];else if(s)g.o=s[0][0]}
 for(const k in V.FILMS)if(!has(V.FILMS[k].o))delete V.FILMS[k];
 for(const s in V.TEST)V.TEST[s]=V.TEST[s].filter(q=>has(q[0]));
 for(const t of V.TEXTS){for(const q of t.qs)if(!has(q[0]))q[0]="";if(t.open&&!has(t.open[0]))t.open[0]=""}
 for(const k in V.KINDS)V.KINDS[k].o=V.KINDS[k].o.filter(has);
 if(!has(V.def))V.def=y==3?"3R3":"R3";delete V.note;
 COVER[y]=COVER[y].map(([s,a,t,i])=>[s,a,t,(i.match(/[!^]/g)||[]).join("")+i.replace(/[!^~]/g,"").split(",").filter(has).join(",")]).filter(z=>/\w/.test(z[3]))}
