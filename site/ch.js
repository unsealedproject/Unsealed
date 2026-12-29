// Shared number and chart pieces for the map and the dashboard. No outside files.
window.CH=(()=>{const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:v%1&&d?d:0});
const f=(v,u)=>u==='%'?N(v,1)+'%':(u[0]==='$'?'$':'')+(Math.abs(v)<100&&v%1?N(v,2):N(Math.round(v)));
const s=(v,u)=>{if(u==='%')return N(v,0)+'%';const d=u[0]==='$'?'$':'',a=Math.abs(v);if(a>=9995e5)return d+(+(v/1e9).toPrecision(3))+'B';if(a>=999500)return d+(+(v/1e6).toPrecision(3))+'M';if(a>=1e4)return d+N(v/1e3)+'K';return d+(a<20&&v%1?N(v,2):N(Math.round(v)))};
const y=p=>{const Y=String(p).match(/(?:19|20)\d\d/g);return Y?Y[Y.length-1]:''};
const ax=p=>/^\d{4}( to |–)\d{4}$/.test(p)?p.replace(' to ','–'):y(p)||p;
// one number with its years as bars. L: [[period,value,href,source title,where],...] oldest first
function card(t,L,u,o={}){const i=o.i??L.length-1;const id='h'+(card.n=(card.n||0)+1);card.d[id]={L,u};const mx=Math.max(...L.map(x=>x[1]),0)||1,b=L.length>1?`<div class="bars${L.length>24?' thin':''}" data-b="${id}" tabindex="0" role="slider" aria-label="${E(t)}, by year" aria-valuemin="0" aria-valuemax="${L.length-1}" aria-valuenow="${i}" aria-valuetext="${E(L[i][0]+', '+f(L[i][1],u))}">${L.map((x,k)=>`<span class="${k===i?'on':''}"><i style="height:${Math.max(x[1]/mx*100,x[1]>0?1.5:0).toFixed(1)}%"></i></span>`).join('')}</div><div class="ax"><span>${E(ax(L[0][0]))}</span><span>${E(ax(L[L.length-1][0]))}</span></div>`:'';
return`<div class="cd${o.big?' bg':''}" id="${id}"><h3>${E(t)}</h3><p class="rv"${o.big&&L.length>2?" hidden":""}>${rv(L[i],u,o.big)}</p>${b}<p class="so">${so(L[i])}</p></div>`}
card.d={};const rv=(x,u,b)=>`<strong class="amt">${b&&x[1]>=1e6?s(x[1],u):f(x[1],u)}</strong> <span>${E(x[0])}</span>`,so=x=>x[2]?`<a href="${E(x[2])}" rel="noreferrer noopener">${E(x[3])}</a>${x[4]?', '+E(x[4]):''}`:E(x[4]||'');
function set(b,k,cb){const d=card.d[b.dataset.b];if(!d||k<0||k>=d.L.length)return;const c=b.closest('.cd'),x=d.L[k];b.querySelector('.on')?.classList.remove('on');b.children[k].classList.add('on');c.querySelector('.rv').hidden=false;c.querySelector('.rv').innerHTML=rv(x,d.u,c.classList.contains('bg'));c.querySelector('.so').innerHTML=so(x);b.setAttribute('aria-valuenow',k);b.setAttribute('aria-valuetext',x[0]+', '+f(x[1],d.u))}
const at=(b,e)=>{const r=b.getBoundingClientRect();return Math.max(0,Math.min(b.children.length-1,Math.floor((e.clientX-r.left)/r.width*b.children.length)))};
['pointermove','pointerdown'].forEach(n=>document.addEventListener(n,e=>{const b=e.target.closest&&e.target.closest('[data-b]');if(b)set(b,at(b,e))}));
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('[data-b]');if(!b)return;const k=+b.getAttribute('aria-valuenow')+({ArrowLeft:-1,ArrowRight:1}[e.key]||0);if(/Arrow(L|R)/.test(e.key)){e.preventDefault();set(b,k)}});
// ranked list. A: [[name, value, attr, extra],...]
function rank(A,u,n=8,w=''){A=[...A].sort((a,b)=>b[1]-a[1]);const mx=A.length?A[0][1]||1:1,r=(x,h)=>`<li${h?' hidden':''}><${x[2]?'button '+x[2]:'span'} class="rk"><span class="nm">${E(x[0])}</span><b>${s(x[1],u)}${w?' '+(x[1]===1?w.replace(/s$/,''):w):''}</b><i style="width:${Math.max(x[1]/mx*100,.6).toFixed(1)}%"></i></${x[2]?'button':'span'}></li>`;return`<ol class="rank">${A.map((x,i)=>r(x,i>=n)).join('')}</ol>${A.length>n?`<button class="lk" data-more>Show all ${A.length}</button>`:''}`}
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('[data-more]');if(m){m.previousElementSibling.querySelectorAll('[hidden]').forEach(x=>x.hidden=false);m.remove()}});
return{E,N,f,s,y,card,rank}})();
