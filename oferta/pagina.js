/* Blocos dinâmicos da página completa. Sem bibliotecas. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1 · Quem é você: troca o "hoje" e o "ponto B" pelo perfil */
const P=window.PERFIS||{};
const ab=$('#ab');
const fill=k=>{const d=P[k];if(!d||!ab)return;
  ab.querySelector('[data-f=hoje]').innerHTML=d.hoje.map(x=>`<li>${x}</li>`).join('');
  ab.querySelector('[data-f=b]').innerHTML=d.b.map(x=>`<li>${x}</li>`).join('');
  ab.querySelector('[data-f=first]').textContent=d.first;
  ab.classList.remove('swap');void ab.offsetWidth;ab.classList.add('swap')};
$$('#perfis .chip').forEach(c=>c.addEventListener('click',()=>{$$('#perfis .chip').forEach(x=>x.setAttribute('aria-pressed',x===c));fill(c.dataset.k)}));
const first=$('#perfis .chip');if(first)fill(first.dataset.k);

/* 2 · Conversa: as linhas aparecem quando o bloco entra na tela */
const term=$('#term');
if(term){const ls=[...term.querySelectorAll('.ln')];
  const play=()=>{if(still){ls.forEach(l=>l.classList.add('on'));return}ls.forEach((l,i)=>setTimeout(()=>l.classList.add('on'),400+i*900))};
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){play();o.disconnect()}}),{threshold:.35}).observe(term)}

/* 3 · Ponto B: a linha enche com a rolagem e acende cada etapa */
const road=$('#pbroad');
if(road){const f=road.querySelector('.fill'),sts=[...road.querySelectorAll('.pbst')];
  const tick=()=>{const r=road.getBoundingClientRect(),vh=innerHeight,p=Math.max(0,Math.min(1,(vh*.62-r.top)/r.height));f.style.height=(p*(r.height-20))+'px';
    sts.forEach(s=>{const sr=s.getBoundingClientRect();s.classList.toggle('on',sr.top<vh*.62)})};
  addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick()}

/* 4 · Objeções: escolher a dúvida mostra a resposta */
const O=window.OBJECOES||[],oa=$('#obj-a');
const showO=i=>{const d=O[i];if(!d||!oa)return;
  oa.innerHTML=`<span class="say">você pode estar pensando: "${d.q}"</span><h3>${d.h}</h3><p>${d.p}</p><div class="proof"><svg class="ic" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span>${d.prova}</span></div>`;
  oa.classList.remove('swap');void oa.offsetWidth;oa.classList.add('swap')};
$$('#obj-q .q').forEach((b,i)=>b.addEventListener('click',()=>{$$('#obj-q .q').forEach(x=>x.setAttribute('aria-selected',x===b));showO(i)}));
showO(0);

/* 5 · Mesa do Conselho: escolher a decisão faz os 9 votarem */
const M=window.MESA||[],seats=$$('.seat9'),ata=$('#ata');
const vote=i=>{const d=M[i];if(!d||!ata)return;
  seats.forEach(s=>{s.classList.remove('yes','vno');s.querySelector('.v').textContent='analisando…'});
  d.votos.forEach((v,k)=>setTimeout(()=>{const s=seats[k];s.classList.add(v?'yes':'vno');s.querySelector('.v').textContent=v?'a favor':'contra'},still?0:250+k*220));
  setTimeout(()=>{const y=d.votos.filter(Boolean).length;
    ata.querySelector('.score').textContent=`${y} de 9`;
    ata.querySelector('[data-f=tema]').textContent=d.tema;
    ata.querySelector('[data-f=rec]').textContent=d.rec;
    ata.querySelector('[data-f=porque]').textContent=d.porque},still?0:250+9*220)};
$$('#decs .chip').forEach((c,i)=>c.addEventListener('click',()=>{$$('#decs .chip').forEach(x=>x.setAttribute('aria-pressed',x===c));vote(i)}));
if(seats.length){const run1=()=>vote(0);const m=$('#mesa');m?new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){run1();o.disconnect()}}),{threshold:.3}).observe(m):run1()}
}
