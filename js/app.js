(()=>{const D=window.CATALOG,$=s=>document.querySelector(s),S=v=>"S/ "+(Number.isInteger(v)?v:v.toFixed(2)),N=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const esc=t=>String(t).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const img=g=>"img/p"+String(g).padStart(3,"0")+".webp",PAGE=24,cats=[...new Set(D.map(d=>d.c))],st={c:"",q:"",s:"",n:PAGE},idx=D.map(d=>N(d.t+" "+d.c+" "+d.v.map(v=>v.n+" "+v.id).join(" ")));
const prices=d=>d.v.filter(v=>v.p!=null).map(v=>v.p),lo=d=>{const p=prices(d);return p.length?Math.min(...p):null};
$("#cats").innerHTML=cats.filter(c=>c!="Destacados").map(c=>`<a href="#catalogo" data-c="${esc(c)}">${esc(c)}</a>`).join("");
$("#chips").innerHTML=["",...cats].map(c=>`<button class="chip" data-c="${esc(c)}" aria-pressed="${c==""}">${c||"Todo"}</button>`).join("");
function priceHTML(d){const p=prices(d);if(!p.length)return`<span class="na">Precio en el catálogo, pág. ${d.g}</span>`;
const same=new Set(p).size==1,v=d.v.find(v=>v.p==p[0]);return(same?"":'<span class="from">Desde</span>')+`<span class="price">${S(Math.min(...p))}</span>`+(same&&v.o?`<span class="was">${S(v.o)}</span>`:"")}
function draw(){let r=D.map((d,i)=>[d,i]).filter(([d,i])=>(!st.c||d.c==st.c)&&(!st.q||idx[i].includes(st.q))).map(x=>x[0]);
if(st.s)r=[...r].sort((a,b)=>(lo(a)==null)-(lo(b)==null)||(st.s=="asc"?lo(a)-lo(b):lo(b)-lo(a)));
$("#grid").innerHTML=r.slice(0,st.n).map(d=>`<button class="card" data-g="${d.g}" aria-label="${esc(d.t)}"><div class="im"><img src="${img(d.g)}" alt="" loading="lazy" decoding="async"></div><div class="tx"><span class="k">${esc(d.c)}</span><span class="nm">${esc(d.t)}</span>${d.v.length>1?`<span class="opt">${d.v.length} opciones</span>`:""}<div class="pr">${priceHTML(d)}</div></div></button>`).join("");
const total=r.reduce((a,d)=>a+d.v.length,0);$("#count").textContent=r.length+" productos · "+total+" opciones";$("#title").textContent=st.c||"Todo el catálogo";$("#empty").hidden=r.length>0;$("#more").hidden=r.length<=st.n;
document.querySelectorAll(".chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c==st.c))}
const go=()=>{st.n=PAGE;draw()};
$("#q").addEventListener("input",e=>{st.q=N(e.target.value.trim());go()});
$("#sort").addEventListener("change",e=>{st.s=e.target.value;go()});
$("#more").addEventListener("click",()=>{st.n+=PAGE;draw()});
const dl=$("#dlg");let cur;
function pick(i){const v=cur.v[i];$("#dn").textContent=cur.v.length>1?v.n:cur.t;$("#dp").textContent=v.p==null?"Consulta el precio en el catálogo":S(v.p);$("#do").textContent=v.o?"Precio normal "+S(v.o):"";$("#dk").textContent=v.id;
document.querySelectorAll(".op").forEach((b,j)=>b.setAttribute("aria-checked",j==i))}
function open(d){cur=d;$("#di").src=img(d.g);$("#dc").textContent=d.c+(d.v.length>1?" · "+d.t:"");$("#dg").textContent="Página "+d.g;
const m=st.q&&d.v.findIndex(v=>N(v.n+" "+v.id).includes(st.q));
$("#ops").hidden=d.v.length<2;$("#ops").innerHTML=d.v.length<2?"":d.v.map((v,i)=>`<button class="op" role="radio" data-i="${i}" aria-checked="false">${esc(v.n)}</button>`).join("");
pick(m>0?m:0);dl.showModal()}
document.addEventListener("click",e=>{const c=e.target.closest("[data-c]");if(c){st.c=c.dataset.c;go();return}
const k=e.target.closest(".card");if(k)return open(D.find(d=>d.g==k.dataset.g));
const o=e.target.closest(".op");if(o)pick(+o.dataset.i);
if(e.target===dl||e.target.closest(".x"))dl.close()});draw()})();
