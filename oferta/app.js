/* Founder AI · player das demos do aplicativo. Cada capítulo é uma cena com passos no tempo.
   Dados de exemplo, os mesmos do protótipo do painel. Sem bibliotecas. */
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=(r,s)=>r.querySelector(s),qa=(r,s)=>[...r.querySelectorAll(s)];
const on=el=>el&&el.classList.add('on');
const NAV=['Início','Mapa','Mineração','Equipe','Números','CEO','Conselho'];

/* escreve um texto letra por letra */
const typeIn=(el,txt,ms=38)=>{el.classList.add('typing');let i=0;const t=setInterval(()=>{el.textContent=txt.slice(0,++i);if(i>=txt.length){clearInterval(t);el.classList.remove('typing')}},still?0:ms);return t};
/* leva o cursor até um elemento e "clica" */
const clickOn=(st,el,cb)=>{const c=q(st,'.cursor');if(!c||!el)return cb&&cb();const a=st.getBoundingClientRect(),b=el.getBoundingClientRect();
  c.style.left=(b.left-a.left+b.width*.6)+'px';c.style.top=(b.top-a.top+b.height*.55)+'px';c.classList.add('on');
  setTimeout(()=>{if(!el.isConnected)return;el.classList.add('press');setTimeout(()=>{if(!el.isConnected)return;el.classList.remove('press');cb&&cb()},220)},still?0:950)};

/* ---------- cenas do Founder AI ---------- */
const OF=[["A",92,64,1],["B",58,41,1],["C",47,33,0],["D",140,118,1],["E",45,30,0],["F",61,12,0],["G",20,52,0],["H",110,22,0]];
const X=d=>34+d/160*256,Y=a=>178-a/130*164;
const FOUNDER=[
 {t:'A conversa',nav:0,d:9500,cap:'Começa no seu Claude. O <b>Guia</b> faz uma pergunta por vez.',
  h:`<div class="sc"><h4>Guia</h4><p class="sub">no seu Claude</p><div class="chat">
   <div class="msg ai hide" data-s="1"><b>Guia</b>Você já sabe o que quer vender, ou quer descobrir comigo?</div>
   <div class="msg me hide" data-s="2"><span data-ty="Quero descobrir. Tenho uma agência pequena e quero um produto meu."></span></div>
   <div class="msg ai hide" data-s="3"><b>Guia</b><span class="dots"><i></i><i></i><i></i></span></div>
   <div class="msg ai hide" data-s="4"><b>Guia</b>Combinado. Abri o seu Mapa e pedi ao Minerador as ofertas que já vendem no seu mercado.</div></div></div>`,
  s:[[300,r=>on(q(r,'[data-s="1"]'))],[1500,r=>{on(q(r,'[data-s="2"]'));typeIn(q(r,'[data-ty]'),q(r,'[data-ty]').dataset.ty)}],[5200,r=>on(q(r,'[data-s="3"]'))],[6900,r=>{q(r,'[data-s="3"]').remove();on(q(r,'[data-s="4"]'))}]]},
 {t:'O Mapa',nav:1,d:9000,cap:'O <b>Mapa</b> mostra o que você declarou e o que já provou. O comprovado é o que vale.',
  h:`<div class="sc"><h4>Você está na fase 2 de 8: Mercado e público</h4><div class="leg"><span><i style="background:#2B4A40"></i>declarado</span><span><i style="background:#3DF5A0"></i>comprovado</span></div><div class="fases">${
   [["Fundação",100,100],["Mercado e público",60,35],["Oferta",20,0],["Produto",0,0],["Aquisição",0,0],["Operação",0,0],["Finanças e estrutura",0,0],["Escala",0,0]].map((f,i)=>`<div class="fase${i==1?' now':''}" data-dv="${f[1]}" data-cv="${f[2]}"><span class="n">0${i+1}</span><div class="bar"><i class="d"></i><i class="c"></i><span>${f[0]}</span></div><span class="p">0%</span></div>`).join('')
  }</div><div class="card2 hide" data-s="n"><span class="chipa">próximo passo</span><p style="margin:8px 0 0;font-weight:600">Escolher o produto para testar</p></div></div>`,
  s:[[400,r=>qa(r,'.fase').forEach((f,i)=>setTimeout(()=>{q(f,'.d').style.width=f.dataset.dv+'%';q(f,'.c').style.width=f.dataset.cv+'%';q(f,'.p').textContent=f.dataset.cv+'%'},still?0:i*180))],[5600,r=>on(q(r,'[data-s="n"]'))]]},
 {t:'O garimpo',nav:2,d:11500,cap:'O <b>Minerador</b> lê a biblioteca de anúncios e só traz oferta que cumpre os 5 critérios.',
  h:`<div class="sc"><h4>Mineração</h4><p class="sub">ofertas por dias no ar e anúncios ativos</p><div class="mina"><div class="card2" style="padding:8px"><svg class="plot" viewBox="0 0 300 200" aria-label="Gráfico de exemplo: 8 ofertas, 3 passam na regra">
   <rect class="zone" x="${X(45)}" y="${Y(130)}" width="${X(160)-X(45)}" height="${Y(30)-Y(130)}"/>
   <line class="ax" x1="34" y1="178" x2="292" y2="178"/><line class="ax" x1="34" y1="10" x2="34" y2="178"/>
   <line class="rule" x1="${X(45)}" y1="10" x2="${X(45)}" y2="178"/><line class="rule" x1="34" y1="${Y(30)}" x2="292" y2="${Y(30)}"/>
   <text x="${X(45)+3}" y="20">45 dias</text><text x="38" y="${Y(30)-4}">30 anúncios</text><text x="240" y="194">dias no ar</text>
   ${OF.map(o=>`<circle class="pt" data-ok="${o[3]}" cx="${X(o[1])}" cy="${Y(o[2])}" r="6"/><text class="lb" x="${X(o[1])+9}" y="${Y(o[2])+3}">${o[0]}</text>`).join('')}
  </svg></div><div class="crit">${[["anúncios ativos","64 · regra 30+"],["dias no ar","92 · regra 45+"],["novos em 7 dias","9 · regra 5+"],["cópias do vencedor","18 · regra 10+"],["página e checkout","no ar"]].map(c=>`<div><span>${c[0]}</span><b>${c[1]}</b></div>`).join('')}</div></div>
  <div class="card2 hide" data-s="r" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center"><span><b>3 ofertas escaladas.</b> 5 descartadas, com o motivo anotado.</span><span class="chipa">oferta A · 5 de 5</span></div></div>`,
  s:[[300,r=>qa(r,'.pt').forEach((p,i)=>setTimeout(()=>p.classList.add('on'),still?0:i*160))],[2200,r=>{qa(r,'.rule').forEach(on);on(q(r,'.zone'))}],
     [3600,r=>{qa(r,'.pt').forEach(p=>p.classList.add(p.dataset.ok==1?'ok':'no'));qa(r,'.lb').forEach(on)}],
     [5000,r=>qa(r,'.crit div').forEach((c,i)=>setTimeout(()=>on(c),still?0:i*420))],[8000,r=>on(q(r,'[data-s="r"]'))]]},
 {t:'A equipe',nav:3,d:11000,cap:'As <b>8 áreas</b> trabalham ao mesmo tempo. Só o que cai em <b>Espera o seu ok</b> depende de você.',
  h:`<div class="sc"><h4>Quadro de atividades</h4><p class="sub">os cartões andam sozinhos</p><div class="kb">${[["fila","Na fila"],["fz","IA fazendo"],["ok","Espera o seu ok"],["ft","Feito"]].map(c=>`<div class="kcol ${c[0]}"><small>${c[1]}</small></div>`).join('')}</div></div>`,
  s:(()=>{const C=[["Ficha da oferta","Oferta"],["Página de vendas","Página"],["3 criativos em vídeo","Criativos"],["Mensagens de recuperação","Atendimento"]];
    const card=(r,i,col,bar)=>{if(!q(r,'.kcol.'+col))return;const old=q(r,`[data-k="${i}"]`);old&&old.remove();const d=document.createElement('div');d.className='kc';d.dataset.k=i;d.innerHTML=`${C[i][0]}<em>${C[i][1]}</em>${bar?'<div class="kp"><i></i></div>':''}`;q(r,'.kcol.'+col).appendChild(d);if(bar)setTimeout(()=>q(d,'.kp i').style.width='100%',60)};
    const S=[[200,r=>C.forEach((_,i)=>card(r,i,'fila'))]];
    C.forEach((_,i)=>{S.push([900+i*1700,r=>card(r,i,'fz',1)]);S.push([2700+i*1700,r=>card(r,i,i==2?'ok':'ft')])});
    S.push([9300,r=>{const b=document.createElement('span');b.className='btnok';b.textContent='Dar o ok';b.style.cssText='font-size:12px;padding:6px 10px;margin-top:2px';q(r,'.kcol.ok .kc').appendChild(b);clickOn(r,b,()=>card(r,2,'ft'))}]);return S})()},
 {t:'Os números',nav:4,d:9000,cap:'Cada número tem fonte, data e o botão <b>Como cheguei nesse número</b>.',
  h:`<div class="sc"><h4>Números</h4><p class="sub">depois da primeira venda · exemplo</p><div class="kpis">
   <div class="kpi hi"><small>Faturamento</small><b data-n="12480" data-p="R$ ">R$ 0</b></div><div class="kpi"><small>Custo por venda</small><b data-n="38" data-p="R$ ">R$ 0</b></div><div class="kpi"><small>Venda para cada R$ 1</small><b data-n="3.1" data-p="R$ " data-dec="1">R$ 0</b></div></div>
   <div class="card2"><svg class="line" viewBox="0 0 300 110"><path class="g" d="M5 95 L45 90 L85 88 L125 84 L165 82 L205 80 L245 78 L295 76"/><path class="f" d="M5 98 L45 92 L85 80 L125 84 L165 62 L205 50 L245 38 L295 18"/></svg>
   <div class="leg"><span><i style="background:#3DF5A0"></i>faturamento</span><span><i style="background:#8E9C99"></i>gasto em anúncio</span></div></div>
   <span class="how hide" data-s="h">▸ Como cheguei nesse número: gasto em anúncio dividido pelas vendas de anúncio. Fonte: checkout e conta de anúncio.</span></div>`,
  s:[[300,r=>on(q(r,'.line'))],[500,r=>qa(r,'[data-n]').forEach(b=>{const n=+b.dataset.n,dec=+(b.dataset.dec||0),t0=performance.now(),D=still?1:1800;const f=t=>{const p=Math.min(1,(t-t0)/D),v=n*(1-Math.pow(1-p,3));b.textContent=b.dataset.p+v.toLocaleString('pt-BR',{minimumFractionDigits:dec,maximumFractionDigits:dec});p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)})],[4600,r=>on(q(r,'[data-s="h"]'))]]}
];

/* ---------- cenas do CEO AI ---------- */
const CEO=[
 {t:'Resumo da manhã',nav:5,d:9000,cap:'Todo dia, às 8h, o <b>CEO</b> junta o que aconteceu e diz o que pede a sua atenção.',
  h:`<div class="sc"><div class="notif hide" data-s="1"><span class="av">CEO</span><div><b>Resumo da manhã</b><p class="sub" style="margin:2px 0 0">hoje, 08:00 · 2 pedidos em andamento, 1 espera o seu ok</p></div></div>
   <div class="att">${[["A promessa nova ficou pronta e foi para os Criativos.","g"],["O Financeiro achou o anúncio que puxou o custo para cima.",""],["Pausar o anúncio founder_ad04: espera o seu ok.",""]].map((a,i)=>`<div class="hide ${a[1]}" data-i="${i}">${a[0]}</div>`).join('')}</div></div>`,
  s:[[300,r=>on(q(r,'[data-s="1"]'))],[1600,r=>qa(r,'[data-i]').forEach((d,i)=>setTimeout(()=>on(d),still?0:i*900))]]},
 {t:'Você diz o objetivo',nav:5,d:10500,cap:'Você diz o objetivo. O <b>CEO</b> quebra em etapas e distribui para cada área.',
  h:`<div class="sc"><h4>Entregar o pedido ao CEO</h4><div class="inp"><span data-ty="Baixar o custo por venda desta semana"></span></div>
   <div class="steps3">${[["Achar o anúncio mais caro","Financeiro"],["Pausar o anúncio mais caro","Tráfego"],["Fazer 2 variações do melhor anúncio","Criativos"]].map((s,i)=>`<div class="step3 hide" data-i="${i}"><span class="k">0${i+1}</span><span>${s[0]}</span><span class="chipa">${s[1]}</span></div>`).join('')}</div></div>`,
  s:[[300,r=>typeIn(q(r,'[data-ty]'),q(r,'[data-ty]').dataset.ty,45)],[2600,r=>qa(r,'.step3').forEach((d,i)=>setTimeout(()=>on(d),still?0:i*1100))]]},
 {t:'A equipe anda',nav:3,d:9500,cap:'O <b>CEO</b> acompanha e cobra. Você não precisa lembrar quem faz o quê.',
  h:FOUNDER[3].h,
  s:(()=>{const C=[["Achar o anúncio mais caro","Financeiro"],["Pausar o anúncio ad04","Tráfego"],["2 variações do ad01","Criativos"]];
    const card=(r,i,col,bar)=>{if(!q(r,'.kcol.'+col))return;const o=q(r,`[data-k="${i}"]`);o&&o.remove();const d=document.createElement('div');d.className='kc';d.dataset.k=i;d.innerHTML=`${C[i][0]}<em>${C[i][1]}</em>${bar?'<div class="kp"><i></i></div>':''}`;q(r,'.kcol.'+col).appendChild(d);if(bar)setTimeout(()=>q(d,'.kp i').style.width='100%',60)};
    const S=[[200,r=>C.forEach((_,i)=>card(r,i,'fila'))]];C.forEach((_,i)=>{S.push([900+i*1800,r=>card(r,i,'fz',1)]);S.push([2700+i*1800,r=>card(r,i,i==1?'ok':'ft')])});return S})()},
 {t:'Só o seu ok',nav:5,d:8500,cap:'O CEO nunca aprova no seu lugar. <b>Nada vai ao ar, gasta ou publica sem o seu ok.</b>',
  h:`<div class="sc"><h4>Espera o seu ok</h4><div class="okrow"><div><b>Pausar o anúncio founder_ad04</b><p>Tem o custo por venda mais alto entre os anúncios no ar.</p></div><span class="btnok">Aprovar</span></div>
   <div class="card2 hide" data-s="d"><span class="done">✓ Aprovado por você. O Tráfego pausou o anúncio.</span></div></div>`,
  s:[[1600,r=>clickOn(r,q(r,'.btnok'),()=>{q(r,'.btnok').textContent='Aprovado';on(q(r,'[data-s="d"]'))})]]}
];

/* ---------- cenas do Conselho AI ---------- */
const CAD=[["Atlas","Estratégia"],["Ceres","Oferta"],["Hermes","Vendas"],["Íris","Marketing"],["Prometeu","Produto"],["Plutus","Finanças"],["Dédalo","Operações"],["Atena","Pessoas"],["Fênix","Crescimento"]];
const CONS=[
 {t:'Os 9 conselheiros',nav:6,d:7500,cap:'Nove conselheiros, um por área do negócio. Pergunta rápida vai para um. <b>Decisão grande pede uma mesa.</b>',
  h:`<div class="sc"><h4>Conselho</h4><p class="sub">consulte um, abra uma mesa ou releia as atas</p><div class="cad">${CAD.map(c=>`<div><b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}</div></div>`,
  s:[[200,r=>qa(r,'.cad div').forEach((d,i)=>setTimeout(()=>on(d),still?0:i*350))]]},
 {t:'Abra a mesa',nav:6,d:9000,cap:'Você leva a pergunta. Até <b>4 conselheiros</b> sentam na mesma mesa.',
  h:`<div class="sc"><div class="inp"><span data-ty="Subo o preço de R$ 397 para R$ 497?"></span></div><div class="cad">${CAD.map(c=>`<div class="on"><b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}</div>
   <div class="card2 hide" data-s="m"><span class="chipa">mesa aberta</span> <span style="margin-left:6px">Ceres, Plutus e Fênix</span></div></div>`,
  s:[[300,r=>typeIn(q(r,'[data-ty]'),q(r,'[data-ty]').dataset.ty,45)],[2600,r=>[1,5,8].forEach((k,i)=>setTimeout(()=>qa(r,'.cad div')[k].classList.add('pick'),still?0:i*700))],[5200,r=>on(q(r,'[data-s="m"]'))]]},
 {t:'O contraponto',nav:6,d:10500,cap:'Um faz contraponto ao outro. <b>É o olhar que você não teria sozinho.</b>',
  h:`<div class="sc"><h4>Subo o preço de R$ 397 para R$ 497?</h4>
   <div class="par hide" data-i="0"><span class="av">C</span><div class="bx"><small>Ceres · Oferta</small>Subir só junto com um bônus novo.</div></div>
   <div class="par vs hide" data-i="1"><span class="av">F</span><div class="bx"><small>Fênix · Crescimento · contraponto</small>E quem já é cliente, fica? Teste em metade do tráfego antes.</div></div>
   <div class="par hide" data-i="2"><span class="av">P</span><div class="bx"><small>Plutus · Finanças</small>A margem melhora, se a venda não cair. Falta esse número.</div></div></div>`,
  s:[[400,r=>qa(r,'.par').forEach((d,i)=>setTimeout(()=>on(d),still?0:i*2200))]]},
 {t:'A ata e a sua decisão',nav:6,d:10000,cap:'A ata chega conferida. <b>Quem decide é você.</b> Com o CEO, a decisão vira pedido com um clique.',
  h:`<div class="sc"><div class="ata2 hide" data-s="a"><div class="h"><span>ata · hoje, 08:30</span><span>exemplo</span></div><div class="dec">Testar R$ 497 em metade do tráfego por 7 dias, com o bônus novo.</div><span class="cf">✓ Conferida: sem número inventado.</span>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px"><span class="btnok">Mandar ao CEO para virar pedido</span></div></div>
   <div class="card2 hide" data-s="p"><span class="done">✓ Você aprovou. O CEO criou o pedido para a Oferta e o Tráfego.</span></div></div>`,
  s:[[300,r=>on(q(r,'[data-s="a"]'))],[3000,r=>clickOn(r,q(r,'.btnok'),()=>on(q(r,'[data-s="p"]')))]]}
];

const SOLO=CONS.slice(0,3).concat([{...CONS[3],cap:'A ata chega conferida. <b>Quem decide é você.</b> A decisão vai para a equipe com um clique.',
  h:CONS[3].h.replace('Mandar ao CEO para virar pedido','Levar para a equipe').replace('O CEO criou o pedido para a Oferta e o Tráfego.','A decisão foi para a Oferta e o Tráfego.')}]);
/* ---------- o player ---------- */
const PLAY='<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',PAUSE='<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const SETS={founder:FOUNDER,ceo:CEO,conselho:CONS,'conselho-solo':SOLO};
document.querySelectorAll('.app[data-app]').forEach(app=>{
  const S=SETS[app.dataset.app];if(!S)return;
  const lockNav=app.dataset.app==='founder';
  app.innerHTML=`<div class="app-bar"><i></i><i></i><i></i><span class="t">Founder <b>[AI]</b></span><span class="where"></span><span class="ex">exemplo</span></div>
   <div class="app-body"><nav class="app-nav" aria-hidden="true">${NAV.map((n,i)=>`<span class="${lockNav&&i>4?'lock':''}">${n}</span>`).join('')}</nav><div class="app-stage" aria-live="polite"></div></div>
   <div class="app-cap"></div><div class="app-chw"><button class="app-pp" type="button" aria-label="Pausar">${PAUSE}</button><div class="app-ch">${S.map((s,i)=>`<button type="button" data-c="${i}"><small>${String(i+1).padStart(2,'0')} · ${s.t}</small><span class="pr"><i></i></span></button>`).join('')}</div></div>`;
  const st=q(app,'.app-stage'),capb=q(app,'.app-cap'),wh=q(app,'.where'),nav=qa(app,'.app-nav span'),chs=qa(app,'[data-c]'),pp=q(app,'.app-pp');
  let cur=-1,timers=[],playing=false,started=false,userPaused=false,t0=0,left=0,raf;
  const clear=()=>{timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf)};
  const bar=()=>{const c=chs[cur];if(!c)return;const p=playing?Math.min(1,(performance.now()-t0)/S[cur].d):null;if(p!==null)q(c,'.pr i').style.width=(p*100)+'%';raf=requestAnimationFrame(bar)};
  const go=i=>{clear();cur=(i+S.length)%S.length;const s=S[cur];
    chs.forEach((c,k)=>{c.classList.toggle('on',k===cur);c.classList.toggle('done',k<cur);q(c,'.pr i').style.width=k<cur?'100%':'0'});
    nav.forEach((n,k)=>n.classList.toggle('on',k===s.nav));wh.textContent=NAV[s.nav];const cc=chs[cur],box=cc.parentElement;box.scrollTo({left:Math.max(0,cc.offsetLeft-56),behavior:still?'auto':'smooth'});
    st.innerHTML=s.h+`<div class="cursor"></div>`;capb.classList.remove('on');capb.innerHTML=s.cap;
    s.s.forEach(([ms,fn])=>timers.push(setTimeout(()=>fn(st),still?0:ms)));
    timers.push(setTimeout(()=>on(capb),still?0:500));
    t0=performance.now();left=s.d;if(playing&&!still)timers.push(setTimeout(()=>go(cur+1),s.d));bar()};
  const setPlay=v=>{playing=v;pp.innerHTML=v?PAUSE:PLAY;pp.setAttribute('aria-label',v?'Pausar':'Continuar')};
  pp.addEventListener('click',()=>{if(playing){userPaused=true;setPlay(false);left=S[cur].d-(performance.now()-t0);timers.forEach(clearTimeout);}else{userPaused=false;setPlay(true);go(cur)}});
  chs.forEach((c,i)=>c.addEventListener('click',()=>{userPaused=false;setPlay(!still);go(i)}));
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!started){started=true;setPlay(!still);go(0)}else if(!e.isIntersecting&&started&&playing){setPlay(false);clear()}else if(e.isIntersecting&&started&&!playing&&!still&&!userPaused){setPlay(true);go(cur)}}),{threshold:.35}).observe(app);
});
}
