{
const C=window.PAGE||{},$=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* VSL: mp4 em C.video ou player (Vturb/Panda) em C.embed */
const scr=$('.scr'),snd=$('.snd');let vid=null;
/* com vídeo, saem os enfeites que ficariam por cima dele */
if(C.embed||C.video)scr.querySelectorAll('.rec,.wm,#tide,.shine').forEach(e=>e.remove());
let som=false; /* a prévia sem som não conta como vídeo assistido */
if(C.embed){scr.insertAdjacentHTML('afterbegin',C.embed);snd.hidden=true;
/* script colado por innerHTML não roda: recria para o player carregar */
scr.querySelectorAll('script').forEach(o=>{const n=document.createElement('script');for(const a of o.attributes)n.setAttribute(a.name,a.value);n.textContent=o.textContent;o.replaceWith(n)})}
else if(C.video){vid=document.createElement('video');vid.muted=true;vid.autoplay=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='metadata';vid.src=C.video;scr.prepend(vid);vid.play().catch(()=>{})}
snd.addEventListener('click',()=>{if(vid){som=true;vid.muted=false;vid.currentTime=0;vid.play().catch(()=>{})}snd.hidden=true});
/* trava da página: abre só com título e vídeo e destrava tudo de uma vez quando o vídeo ASSISTIDO chega em C.pitch.
   Quem já destravou volta com a página aberta. Prévia: ?ver=tudo abre · ?ver=video (ou ?fechada) mantém fechada */
const root=document.documentElement,full=document.querySelectorAll('.full'),P0=new URLSearchParams(location.search),ver=P0.get('ver');
const fechada=ver==='video'||P0.has('fechada'),temVideo=!!(C.video||C.embed),PITCH=+C.pitch||0;
const CH='fai-aberta:'+(location.pathname.split('/').pop()||'index').replace(/\.html$/,'');
const showFull=()=>{root.classList.remove('vsl-bloqueada');full.forEach(el=>el.hidden=false);setTimeout(()=>dispatchEvent(new Event('resize')),60)};
const tempo=()=>{if(vid)return som?vid.currentTime:NaN;
const el=scr.querySelector('vturb-smartplayer'),s=window.smartplayer,inst=s&&s.instances&&s.instances[0];if(el&&el.inSmartAutoPlay)return NaN;
const v=el&&((el.shadowRoot&&el.shadowRoot.querySelector('video'))||el.querySelector('video'));
return [el&&el.currentTime,inst&&inst.video&&inst.video.currentTime,inst&&inst.currentTime,v&&v.currentTime].find(n=>typeof n==='number'&&isFinite(n)&&n>0)??NaN};
/* o botão nasce abaixo da dobra: desce só o que falta para ele aparecer inteiro, com o vídeo ainda à vista. Só na hora em que destrava */
const desce=()=>{const b=[...document.querySelectorAll('.buy cakto-upsell-accept,.buy .btn')].find(e=>e.getClientRects().length);if(!b)return;
const falta=b.getBoundingClientRect().bottom+24-innerHeight;if(falta>0)scrollBy({top:falta,behavior:still?'auto':'smooth'})};
let guardada=false;try{guardada=localStorage.getItem(CH)==='1'}catch(e){}
if(ver==='tudo')showFull();
else if(fechada)root.classList.add('vsl-bloqueada');
else if(!temVideo)setTimeout(showFull,(+C.semVideo||0)*1000);
else if(guardada)showFull();
else{let foi=false,iv;const abre=()=>{if(foi)return;foi=true;clearInterval(iv);try{localStorage.setItem(CH,'1')}catch(e){}showFull();setTimeout(desce,400)};
iv=setInterval(()=>{if(tempo()>=PITCH)abre()},500);
addEventListener('message',e=>{const f=scr.querySelector('iframe');if(!f||e.source!==f.contentWindow)return;let d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(x){return}}if(d&&Number(d.currentTime)>=PITCH)abre()})}
for(const a of document.querySelectorAll('.prev .tg a')){const v=a.dataset.ver;if((ver||'video')===v)a.classList.add('on')}
/* origem da visita: guarda a última UTM por 30 dias, para quem sai e volta direto não chegar ao checkout sem origem */
const Q=new URLSearchParams(location.search);Q.delete('ver');Q.delete('fechada');
const OR='fai-origem',CHAVES=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','src','sck','fbclid','gclid','ttclid'];
try{if(CHAVES.slice(0,7).some(k=>Q.get(k))){const o={};for(const k of CHAVES)if(Q.get(k))o[k]=Q.get(k);localStorage.setItem(OR,JSON.stringify({t:Date.now(),o}))}
else{const g=JSON.parse(localStorage.getItem(OR)||'null');if(g&&g.o&&Date.now()-g.t<2592e6)for(const k of CHAVES)if(g.o[k]&&!Q.get(k))Q.set(k,g.o[k])}}catch(e){}
const qs=Q.toString();
/* eventos próprios da página (não são eventos padrão da Meta, para não contar em dobro com a Cakto) */
const PG=(location.pathname.split('/').pop()||'index').replace(/\.html$/,''),avisa=(n,d)=>{try{fbq('trackCustom',n,{pagina:PG,...d})}catch(e){}};
if(temVideo){const M=[['VSL_Inicio',3],['VSL_Metade',PITCH/2],['VSL_Oferta',PITCH]].filter(m=>m[1]>0),iv2=setInterval(()=>{const t=tempo();while(M.length&&t>=M[0][1])avisa(M.shift()[0]);if(!M.length)clearInterval(iv2)},1000)}
for(const a of document.querySelectorAll('[data-go]')){let u=(C.links||{})[a.dataset.go];if(!u)continue;if(qs)u+=(u.includes('?')?'&':'?')+qs;a.href=u;
if(/cakto/.test(u))a.addEventListener('click',()=>{/* o InitiateCheckout sai da própria Cakto quando o checkout abre */avisa('CliqueComprar',{produto:a.dataset.go})})}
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
