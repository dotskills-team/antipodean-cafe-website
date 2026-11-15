const $=(s,r=document)=>[...r.querySelectorAll(s)],nav=$('.nav')[0],mn=$('.menu')[0],bg=$('.burger')[0];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
bg.onclick=()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'};
$('[data-split]').forEach(el=>{let i=0;const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const w=document.createElement('span');w.className='w';w.style.setProperty('--i',i++);w.innerHTML='<span>'+t+'</span>';f.append(w)});c.replaceWith(f)}else walk(c)});walk(el)});
const lits=$('.lit').map(el=>{const t=el.textContent.trim().split(/\s+/);el.innerHTML=t.map(x=>'<span>'+x+'</span>').join(' ');return[el,$('span',el)]});
let pend=$('.rv,.fade,[data-split]:not([data-now])');
$('[data-now]').forEach(e=>setTimeout(()=>e.classList.add('in'),200));
const pars=$('[data-par]'),rows=$('[data-row]'),hs=$('.hs')[0],tr=hs&&$('.track',hs)[0],bar=hs&&$('.bar i',hs)[0];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function frame(){const h=innerHeight;nav.classList.toggle('solid',scrollY>40);
 pend=pend.filter(e=>{const r=e.getBoundingClientRect();if(r.top<h*.9){e.classList.add('in');return false}return true});
 if(!rm){pars.forEach(p=>{const r=p.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<h)p.style.transform=`translateY(${(r.top+r.height/2-h/2)*-p.dataset.par}px)`});
  rows.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<h)e.style.transform=`translateX(${(r.top-h/2)*e.dataset.row*.9}px)`});
  if(hs){const r=hs.getBoundingClientRect(),p=clamp(-r.top/(r.height-h),0,1),max=tr.scrollWidth-innerWidth;tr.style.transform=`translateX(${-p*max}px)`;bar.style.width=p*100+'%'}}
 lits.forEach(([el,sp])=>{const r=el.getBoundingClientRect(),p=clamp((h*.85-r.top)/(r.height+h*.35),0,1);sp.forEach((s,i)=>s.classList.toggle('on',i/sp.length<p*1.05))})}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;frame()})}},{passive:true});addEventListener('resize',frame);addEventListener('load',frame);frame();setTimeout(frame,400);
if(rm)$('.hero video').forEach(v=>{v.pause();v.removeAttribute('autoplay')});
const dy=$('.day>article');dy.forEach((a,i)=>{if(!i)a.classList.add('on');a.onclick=a.onfocus=()=>{dy.forEach(x=>x.classList.toggle('on',x===a))}});
const mq=$('#mq')[0],vg=$('#veg')[0],me=$('#mempty')[0],ml=$('#menu-list')[0];let cat='all';
const runF=()=>{const q=mq?mq.value.trim().toLowerCase():'',v=vg&&vg.getAttribute('aria-pressed')==='true';let any=false;
 $('.mg').forEach(g=>{const okc=cat==='all'||g.dataset.c===cat;let n=0;
  if(okc)$('.dish,.bi',g).forEach(i=>{const ok=(!q||i.dataset.s.includes(q))&&(!v||i.dataset.v);i.hidden=!ok;if(ok)n++});
  g.hidden=!okc||!n;if(!g.hidden){any=true;$('.cnt',g)[0].textContent=n+(n===1?' item':' items')}});
 if(me)me.hidden=any};
const toTop=()=>{if(!ml)return;const y=ml.getBoundingClientRect().top+scrollY-(nav.offsetHeight+80);if(scrollY>y)scrollTo({top:y,behavior:rm?'auto':'smooth'})};
$('.tab').forEach(t=>t.onclick=()=>{$('.tab').forEach(x=>x.setAttribute('aria-pressed',x===t));cat=t.dataset.c;runF();toTop()});
if(mq)mq.oninput=runF;
if(vg)vg.onclick=()=>{vg.setAttribute('aria-pressed',vg.getAttribute('aria-pressed')!=='true');runF()};
const setNav=()=>document.documentElement.style.setProperty('--navh',nav.offsetHeight+'px');setNav();addEventListener('resize',setNav);addEventListener('scroll',setNav,{passive:true});addEventListener('load',setNav);

const pv=$('.pv')[0];if(pv)$('.mr').forEach(r=>{if(!r.dataset.img)return;r.onmouseenter=()=>{pv.src='assets/'+r.dataset.img+'.jpg';pv.classList.add('show')};r.onmouseleave=()=>pv.classList.remove('show');r.onmousemove=e=>{pv.style.left=e.clientX+'px';pv.style.top=e.clientY+'px'}});
const lb=$('.lb')[0];if(lb){const li=$('img',lb)[0];$('.grid figure').forEach(f=>f.onclick=()=>{li.src=$('img',f)[0].src;lb.classList.add('open')});lb.onclick=()=>lb.classList.remove('open');addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('open'))}
if(!rm)$('.tk').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`};c.onmouseleave=()=>c.style.transform=''});
const f=$('form')[0];if(f)f.onsubmit=e=>{e.preventDefault();$('.ok')[0].classList.add('show');f.reset()};
const cv=$('#cv')[0],sn=$('.snd')[0];if(cv&&sn)sn.onclick=()=>{cv.muted=!cv.muted;sn.setAttribute('aria-pressed',!cv.muted);sn.textContent=cv.muted?'Sound on':'Sound off'};
