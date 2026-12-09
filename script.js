(function(){
document.documentElement.classList.add('js');
const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P=[
{e:'🚗',n:'New car',pre:'$',suf:'',a:20000,b:.8,N:6,t:'year',vn:'Value',obj:'a new car that costs',y:'Value of the car (dollars)'},
{e:'📱',n:'Phone',pre:'$',suf:'',a:1000,b:.7,N:6,t:'year',vn:'Value',obj:'a new phone that costs',y:'Value of the phone (dollars)'},
{e:'☢️',n:'Radioactive sample',pre:'',suf:' g',a:800,b:.5,N:8,t:'day',vn:'Amount left',obj:'a radioactive sample that weighs',y:'Amount left (grams)'}];
const D={a:20000,b:.8,N:6,p:0,cy:0,grid:1,lab:0};
let an=1,timer=null,shown=0,tw=0,QK=3,score=0;
const C=()=>P[D.p],val=x=>D.a*Math.pow(D.b,x),cap=s=>s[0].toUpperCase()+s.slice(1);
const num=(v,d)=>String(parseFloat(v.toFixed(d)));
function fmt(n){const c=C(),r=Math.round(n),s=Math.abs(n-r)<1e-9?r.toLocaleString('en-US'):n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});return c.pre+s+c.suf}
function ns(v){const p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function fill(sel,max,def){const o=sel.value===''?null:+sel.value;sel.innerHTML='';for(let i=0;i<=max;i++)sel.add(new Option(i,i));sel.value=(o!==null&&o<=max)?o:def}

function graph(m,n){
  const W=640,H=420,L=84,R=26,T=26,B=64,N=D.N,c=C(),st=ns(D.a/4),ym=st*Math.ceil(D.a/st);
  const sx=x=>L+x/N*(W-L-R),sy=y=>H-B-y/ym*(H-T-B);let s='';
  for(let g=0;g<=ym+1e-9;g+=st){s+=(D.grid?`<line x1="${L}" x2="${W-R}" y1="${sy(g)}" y2="${sy(g)}" stroke="var(--rule)" stroke-width="1.5"/>`:'')+`<text x="${L-8}" y="${sy(g)+4}" text-anchor="end" font-size="14" fill="var(--mut)">${c.pre}${Math.round(g).toLocaleString('en-US')}${c.suf}</text>`}
  for(let i=0;i<=N;i++)s+=(D.grid?`<line x1="${sx(i)}" x2="${sx(i)}" y1="${T}" y2="${H-B}" stroke="var(--rule)" stroke-width="1.5"/>`:'')+`<text x="${sx(i)}" y="${H-B+20}" text-anchor="middle" font-size="14" fill="var(--mut)">${i}</text>`;
  s+=`<path d="M${L} ${T}V${H-B}H${W-R}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  let d='';for(let t=0;t<=N+.001;t+=.1)d+=(t?'L':'M')+sx(t).toFixed(1)+' '+sy(val(t)).toFixed(1);
  s+=`<path class="curve${an?' draw':''}" pathLength="1" d="${d}" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>`;
  for(let i=0;i<=N;i++)s+=`<circle class="pt${an?' fade':''}" data-x="${i}" cx="${sx(i)}" cy="${sy(val(i))}" r="6" fill="var(--blue)"${an?` style="animation-delay:${(.9+i*.08).toFixed(2)}s"`:''}/>`;
  const keys=D.lab?[...Array(N+1).keys()]:[...new Set([0,n,m>n?m:0])];
  keys.forEach(k=>{const r=sx(k)>W*.62;s+=`<text x="${sx(k)+(D.lab?0:r?-9:10)}" y="${sy(val(k))-12}" font-size="${D.lab?12:14}" font-weight="700" fill="var(--ink)" text-anchor="${D.lab?'middle':r?'end':'start'}">${D.lab?fmt(val(k)):`(${k}, ${fmt(val(k))})`}</text>`});
  s+=`<line x1="${sx(D.cy)}" x2="${sx(D.cy)}" y1="${sy(val(D.cy))}" y2="${H-B}" stroke="var(--ink)" stroke-dasharray="4 4"/><circle class="ring" cx="${sx(D.cy)}" cy="${sy(val(D.cy))}" r="11"/>`;
  s+=`<text x="${(L+W-R)/2}" y="${H-14}" text-anchor="middle" font-size="17" fill="var(--ink)">Time (${c.t}s)</text><text transform="translate(18 ${(T+H-B)/2}) rotate(-90)" text-anchor="middle" font-size="17" fill="var(--ink)">${c.y}</text>`;
  $('svg').innerHTML=s;
}
function tween(to){cancelAnimationFrame(tw);if(RM){shown=to;$('big').textContent=fmt(to);return}
  const f0=shown,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/450),e=1-Math.pow(1-k,3);shown=f0+(to-f0)*e;$('big').textContent=fmt(shown);if(k<1)tw=requestAnimationFrame(f)})(t0)}

function render(){
  const c=C(),a=D.a,b=D.b,N=D.N,t=c.t,A=a.toLocaleString('en-US'),Bs=num(b,2),pct=num((1-b)*100,0),keep=num(b*100,0),pc=an?' pop':'';
  if(D.cy>N)D.cy=N;
  $('oa').textContent=fmt(a);$('ob').textContent=Bs;$('on').textContent=N+' '+t+'s';$('sc').max=N;$('sc').value=D.cy;
  $('scenario').innerHTML=`We looked at ${c.obj} ${fmt(a)}. Every ${t} it keeps ${keep}% of what it had the ${t} before, so it loses ${pct}% each ${t}. This is exponential decay because we keep multiplying by the same number.`;
  $('th1').textContent=cap(t)+' (x)';$('th2').textContent=c.vn+' (y)';
  let h='';for(let i=0;i<=N;i++)h+=`<tr class="${pc}" style="animation-delay:${i*60}ms"><td>${i}</td><td>${fmt(val(i))}</td><td>${i?fmt(val(i-1))+' × '+Bs:'Starting value'}</td></tr>`;
  $('tbl').querySelector('tbody').innerHTML=h;
  $('fn').innerHTML=`y = ${A} (${Bs})<sup>x</sup>`;
  $('fnText').innerHTML=`<b>a = ${A}</b> is the starting value. It is the amount when x = 0. <b>b = ${Bs}</b> is the decay factor. It is less than 1, so the amount goes down. We get it from 1 − ${num(1-b,2)} = ${Bs}.`;
  fill($('m'),N,Math.min(5,N));fill($('n'),N,2);
  const m=+$('m').value,n=+$('n').value,w=$('work'),k=m-n,dl=i=>`style="animation-delay:${i*130}ms"`;
  if(m<=n){w.innerHTML='<li>Pick a later time that is bigger than the earlier time.</li>';$('answer').textContent=''}
  else{const r=Math.pow(b,k),vm=val(m),vn=val(n);
    w.innerHTML=[`Our two points are (${n}, ${fmt(vn)}) and (${m}, ${fmt(vm)}).`,
     `Divide the later value by the earlier value:<span class="m">y<sub>${m}</sub> ÷ y<sub>${n}</sub> = ${A}(${Bs})<sup>${m}</sup> ÷ ${A}(${Bs})<sup>${n}</sup></span>`,
     `The ${A} is on the top and the bottom, so it cancels:<span class="m">${Bs}<sup>${m}</sup> ÷ ${Bs}<sup>${n}</sup></span>`,
     `The bases are the same, so we subtract the exponents:<span class="m">${Bs}<sup>${m} − ${n}</sup> = ${Bs}<sup>${k}</sup></span>`,
     `Work it out:<span class="m">${Bs}<sup>${k}</sup> = ${num(r,4)}</span>`,
     `Check with the real values:<span class="m">${fmt(vm)} ÷ ${fmt(vn)} = ${num(vm/vn,4)}. It matches!</span>`].map((x,i)=>`<li class="${pc}" ${dl(i)}>${x}</li>`).join('');
    $('answer').innerHTML=`At ${t} ${m} there is ${num(r*100,2)}% of what there was at ${t} ${n}. That is ${k} ${t}${k>1?'s':''} later.`}
  graph(m,n);
  const rt=val(D.cy)/a;$('mfill').style.width=rt*100+'%';
  $('mlabel').textContent=`${cap(t)} ${D.cy}`;tween(val(D.cy));
  let hf=-1;for(let i=0;i<=N;i++)if(val(i)<=a/2){hf=i;break}
  $('chips').innerHTML=[[hf<0?'not yet':cap(t)+' '+hf,'It is half or less by'],[fmt(a-val(N)),`Lost in ${N} ${t}s`],[fmt(a-a*b),`Biggest drop in one ${t}`]].map((x,i)=>`<div class="chip${pc}" ${dl(i)}><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
  $('learn1').textContent=`It starts at ${fmt(a)} and after ${N} ${t}s it is only ${fmt(val(N))}. It loses less each ${t} (${fmt(a-val(1))} in the first ${t} and ${fmt(val(N-1)-val(N))} in ${t} ${N}), but it always keeps ${keep}% of the ${t} before.`;
  $('learn2').textContent=`The quotient rule makes comparing easy. When we divide two values, the starting value cancels, so we only subtract the exponents. We do not need to find both values first. The answer does not depend on the starting value, so try moving that slider and watch the percent stay the same.`;
  if(QK>N)QK=N;$('qtext').textContent=`What will the ${c.vn.toLowerCase()} be at ${t} ${QK}? Hint: multiply by ${Bs} once for each ${t}.`;
  an=0;
}
function stopP(){clearInterval(timer);timer=null;$('play').textContent='▶ Play';$('play').classList.remove('on')}
function boom(el){if(RM)return;const r=el.getBoundingClientRect(),cols=['#d9382f','#2447c9','#ffe45e','#2e9e5b','#ff8fd0'];
  for(let i=0;i<40;i++){const d=document.createElement('i'),g=Math.random()*6.28,s=80+Math.random()*180;d.className='conf';
    d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top}px;background:${cols[i%5]};--dx:${Math.cos(g)*s}px;--dy:${Math.sin(g)*s-60+160}px;--r:${Math.random()*720}deg`;
    document.body.appendChild(d);setTimeout(()=>d.remove(),1500)}}
function newQ(){QK=2+Math.floor(Math.random()*(D.N-1));$('qin').value='';$('qmsg').textContent='';render()}
function read(){D.a=+$('sa').value;D.b=+$('sb').value;D.N=+$('sn').value;render()}
function pick(i){stopP();const c=P[i];D.p=i;D.a=c.a;D.b=c.b;D.N=c.N;D.cy=0;$('sa').value=c.a;$('sb').value=c.b;$('sn').value=c.N;$('m').innerHTML='';$('n').innerHTML='';
  
  document.querySelectorAll('#pre button').forEach((b,j)=>b.classList.toggle('on',j===i));an=1;QK=Math.min(QK,c.N);$('qmsg').textContent='';render()}

$('pre').innerHTML=P.map((c,i)=>`<button class="btn" type="button" data-i="${i}">${c.n}</button>`).join('');
$('pre').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)});
['sa','sb','sn'].forEach(i=>$(i).addEventListener('input',read));
$('m').addEventListener('change',()=>{an=1;render()});$('n').addEventListener('change',()=>{an=1;render()});
$('sc').addEventListener('input',()=>{stopP();D.cy=+$('sc').value;render()});
$('g1').addEventListener('change',e=>{D.grid=e.target.checked?1:0;render()});$('g2').addEventListener('change',e=>{D.lab=e.target.checked?1:0;render()});
$('reset').addEventListener('click',()=>pick(D.p));
$('replay').addEventListener('click',()=>{stopP();D.cy=0;an=1;render()});
$('play').addEventListener('click',()=>{if(timer){stopP();return}if(D.cy>=D.N)D.cy=0;$('play').textContent='⏸ Pause';$('play').classList.add('on');render();
  timer=setInterval(()=>{if(D.cy>=D.N){stopP();return}D.cy++;render()},850)});
$('svg').addEventListener('pointerover',e=>{const x=e.target.dataset&&e.target.dataset.x;if(x!==undefined){const v=val(+x);$('read').textContent=`${cap(C().t)} ${x}: ${fmt(v)} (${num(v/D.a*100,1)}% of the start)`}});
$('svg').addEventListener('click',e=>{const x=e.target.dataset&&e.target.dataset.x;if(x!==undefined){stopP();D.cy=+x;render()}});
$('qcheck').addEventListener('click',()=>{const v=val(QK),g=parseFloat($('qin').value.replace(/[^0-9.\-]/g,''));
  if(isNaN(g)){$('qmsg').textContent='Type a number first.';return}
  if(Math.abs(g-v)<=Math.max(v*.01,.5)){score++;$('qscore').textContent='Score: '+score;$('qmsg').textContent=`Yes! It is ${fmt(v)}.`;boom($('qcheck'))}
  else $('qmsg').textContent=g>v?'Too high. Try again.':'Too low. Try again.'});
$('qshow').addEventListener('click',()=>{$('qmsg').textContent=`${fmt(D.a)} × ${num(D.b,2)}^${QK} = ${fmt(val(QK))}`});
$('qnext').addEventListener('click',newQ);
$('qin').addEventListener('keydown',e=>{if(e.key==='Enter')$('qcheck').click()});
$('tg').addEventListener('click',()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=d?'light':'dark'});
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.rv').forEach(x=>io.observe(x))}
else document.querySelectorAll('.rv').forEach(x=>x.classList.add('in'));
pick(0);
})();
