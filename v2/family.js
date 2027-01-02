// The learners' names and pictures are kept in family.bin, encrypted. They open only with the key at the end of the family's own link (#family-...), which is not in this repository.
(async()=>{const m=/^#family-([\w-]{22})$/.exec(location.hash);if(!m)return;let old=[];try{old=JSON.parse(localStorage.getItem("v2-people")||"[]");if(!Array.isArray(old))old=[]}catch{}
if(old.some(w=>w.id=="l5"))return;
try{const b=new Uint8Array(await(await fetch("family.bin")).arrayBuffer()),raw=Uint8Array.from(atob(m[1].replace(/-/g,"+").replace(/_/g,"/")+"=="),c=>c.charCodeAt(0)),k=await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);
const l=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},k,b.slice(12)))).list;
localStorage.setItem("v2-people",JSON.stringify([...l,...(old.length?old:[{id:"",n:"Me"}])]));if(localStorage.getItem("v2-people"))location.reload()}catch(e){console.warn("family",e.name)}})();
