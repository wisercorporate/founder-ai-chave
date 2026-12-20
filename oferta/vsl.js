{
const C=window.PAGE||{},$=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* VSL: mp4 em C.video ou player (Vturb/Panda) em C.embed */
const scr=$('.scr'),snd=$('.snd');let vid=null;
if(C.embed){scr.insertAdjacentHTML('afterbegin',C.embed);snd.hidden=true}
else if(C.video){vid=document.createElement('video');vid.muted=true;vid.autoplay=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='metadata';vid.src=C.video;scr.prepend(vid);vid.play().catch(()=>{})}
snd.addEventListener('click',()=>{if(vid){vid.muted=false;vid.currentTime=0;vid.play().catch(()=>{})}snd.hidden=true});
/* botão aparece depois de C.reveal segundos */
const buy=$('.buy'),R=+C.reveal||0;
if(R>0){buy.hidden=true;const t0=Date.now();const k=()=>{const s=vid?vid.currentTime:(Date.now()-t0)/1000;s>=R?buy.hidden=false:setTimeout(k,500)};k()}
/* página completa: aparece depois de C.pagina segundos de vídeo. Prévia: ?ver=tudo mostra já; ?ver=video esconde */
const full=document.querySelectorAll('.full'),F=+C.pagina||0,ver=new URLSearchParams(location.search).get('ver');
const showFull=()=>full.forEach(el=>el.hidden=false);
if(full.length){if(ver==='tudo')showFull();else if(ver!=='video'){if(F<=0)showFull();else{const t1=Date.now();const k2=()=>{const s=vid?vid.currentTime:(Date.now()-t1)/1000;s>=F?showFull():setTimeout(k2,500)};k2()}}}
for(const a of document.querySelectorAll('.prev .tg a')){const v=a.dataset.ver;if((ver||'video')===v)a.classList.add('on')}
const Q=new URLSearchParams(location.search);Q.delete('ver');const qs=Q.toString();
for(const a of document.querySelectorAll('[data-go]')){let u=(C.links||{})[a.dataset.go];if(!u)continue;if(qs)u+=(u.includes('?')?'&':'?')+qs;a.href=u;
if(/cakto/.test(u))a.addEventListener('click',()=>{try{fbq('track','InitiateCheckout',{content_name:a.dataset.go})}catch(e){}})}
/* constelação */
const st=$('#stars');if(st){let r=7,P=[],s='';const rnd=()=>(r=(r*9301+49297)%233280)/233280;
for(let i=0;i<36;i++)P.push([((i%9)+.15+rnd()*.7)*111,(Math.floor(i/9)+.15+rnd()*.7)*150]);
for(let i=0;i<P.length;i++)for(let k=i+1;k<P.length;k++){const d=Math.hypot(P[i][0]-P[k][0],P[i][1]-P[k][1]);if(d<150)s+=`<path d="M${P[i][0].toFixed(0)} ${P[i][1].toFixed(0)}L${P[k][0].toFixed(0)} ${P[k][1].toFixed(0)}" stroke="#3DF5A0" stroke-opacity="${(.22-d/900).toFixed(2)}" stroke-width=".6"/>`}
P.forEach((p,i)=>s+=`<circle${i%4?'':` class="tw" style="animation-delay:${(i*.21).toFixed(2)}s"`} cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${i%4?1.2:2.2}" fill="${i%4?'#D6FFE9':'#3DF5A0'}" fill-opacity="${i%4?.35:.8}"/>`);st.innerHTML=s}
/* maré dentro do aparelho */
const c=$('#tide');if(c){const x=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1);let W,H,t=0,last=0;
const size=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d};const ro=new ResizeObserver(size);ro.observe(c);size();
const draw=()=>{x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);for(let i=0;i<9;i++){const p=i/8,y0=H*(.18+.72*p*p),a=4+16*p;x.beginPath();for(let X=0;X<=W+8;X+=8){const y=y0+Math.sin(X*.012*(1.4-p*.6)+t*(.5+p*.7)+i*1.7)*a+Math.sin(X*.026+t*.9+i)*a*.35;X?x.lineTo(X,y):x.moveTo(X,y)}x.strokeStyle=p>.6?`rgba(214,255,233,${.15+.35*p})`:`rgba(61,245,160,${.12+.5*p})`;x.lineWidth=.8+1.3*p;x.stroke()}};
const loop=ts=>{requestAnimationFrame(loop);if(document.hidden||ts-last<33)return;last=ts;t+=.02;draw()};still?draw():requestAnimationFrame(loop)}
/* números que contam */
const fmt=(v,dec)=>v.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec});
const run=el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),pre=el.dataset.pre||'',suf=el.dataset.suf||'';if(still){el.textContent=pre+fmt(to,dec)+suf;return}let t0;const tk=t=>{t0??=t;const p=Math.min(1,(t-t0)/1400);el.textContent=pre+fmt(to*(1-(1-p)**3),dec)+suf;if(p<1)requestAnimationFrame(tk)};requestAnimationFrame(tk)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);io.unobserve(e.target)}}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));
}
