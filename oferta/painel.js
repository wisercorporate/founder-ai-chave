/* Variante "vim do painel" das páginas de oferta do CEO AI e do Conselho AI.
   Quem abre a página pelo painel do Founder AI (?origem=painel) já é cliente e não está no meio de uma compra.
   Aqui troca só o que fala com quem acabou de comprar: o título, a legenda do preço e o botão de 1 clique,
   que só funciona logo depois da compra. No lugar dele entra o botão do checkout normal, em outra janela.
   Sem ?origem=painel este arquivo não faz nada: o funil de pós-compra continua igual. */
(function(){
var Q=new URLSearchParams(location.search);
if(Q.get('origem')!=='painel')return;
var R=document.documentElement;R.classList.add('do-painel');
/* textos por página. null = fica como está */
var T={
 'ceo':{titulo:'CEO AI',h1:['Sua equipe já trabalha.','Agora coloque um CEO no comando.'],botao:'Quero o CEO AI na minha chave',link:'ceo',
        fim:'Licença anual, renovação pelo mesmo preço. O Founder AI que você já tem continua igual.'},
 'conselho-upsell':{titulo:'Conselho AI',h1:null,botao:'Quero o Conselho AI na minha chave',link:'cons',fim:null},
 'conselho-downsell':{titulo:'Conselho AI',h1:['Você conduz o seu negócio.','Só não decida sozinho.'],botao:'Quero o Conselho AI na minha chave',link:'cons',fim:null,
        sub:[/^\s*Por bem menos, o /,'O ']}
}[(location.pathname.split('/').pop()||'').replace(/\.html$/,'')];
if(!T)return;
var ESCONDE='.do-painel cakto-upsell-buttons{display:none}';
var st=document.createElement('style');
st.textContent='.do-painel:not(.painel-ok) main h1,.do-painel:not(.painel-ok) main .sub,.do-painel:not(.painel-ok) .buy{visibility:hidden}'+ESCONDE+
 '.pbtn{display:flex;align-items:center;justify-content:center;width:100%;min-height:64px;padding:16px 24px;border-radius:14px;background:linear-gradient(135deg,#3DF5A0,#D6FFE9);color:#050807;font:700 18.5px Geist,system-ui,sans-serif;text-align:center;text-decoration:none;box-shadow:0 0 34px rgba(61,245,160,.35),inset 0 1px 0 rgba(255,255,255,.55)}'+
 '.pbtn:focus-visible{outline:3px solid #D6FFE9;outline-offset:3px}.pnota{margin:0;font-size:13.5px;color:#8FA39B;text-align:center}';
document.head.appendChild(st);
function pronto(){
 try{
  var C=window.PAGE||{},semVideo=!C.video&&!C.embed;
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  document.title=T.titulo;
  var h1=$('main h1');
  if(h1&&T.h1){h1.textContent=T.h1[0];var l2=document.createElement('span');l2.className='l2';l2.textContent=T.h1[1];h1.appendChild(l2)}
  var sub=$('main .sub'),ini=sub&&sub.firstChild;if(T.sub&&ini&&ini.nodeType===3)ini.nodeValue=ini.nodeValue.replace(T.sub[0],T.sub[1]);
  /* a legenda do preço: o valor fica o da página; sai só o trecho que fala "desta compra" */
  $$('.price .c').forEach(function(c){c.textContent=c.textContent.split(' · ')[0]+' · entra na sua chave, pela atualização'});
  /* o botão: checkout normal, em outra janela, com a origem da visita */
  var u=(C.links||{})[T.link]||'',q=[];
  Q.forEach(function(v,k){if(k==='origem'||/^utm_/.test(k))q.push(encodeURIComponent(k)+'='+encodeURIComponent(v))});
  if(u&&q.length)u+=(u.indexOf('?')<0?'?':'&')+q.join('&');
  if(!u)st.textContent=st.textContent.replace(ESCONDE,'');
  else $$('cakto-upsell-buttons').forEach(function(b){
   var a=document.createElement('a');a.className='pbtn';a.href=u;a.target='_blank';a.rel='noopener';a.textContent=T.botao;
   a.addEventListener('click',function(){try{fbq('trackCustom','CliqueComprar',{pagina:'painel',produto:T.link})}catch(e){}});
   var n=document.createElement('p');n.className='pnota';n.textContent='O pagamento abre em outra janela.';
   b.parentNode.insertBefore(a,b);b.parentNode.insertBefore(n,b.nextSibling)});
  if(T.fim)$$('.full .lead').forEach(function(p){if(/acabou de comprar/.test(p.textContent))p.textContent=T.fim});
  var rec=$('.rec');if(rec)rec.textContent=rec.textContent.replace(/^VSL · /,'Vídeo ');
  /* enquanto o vídeo não está na página: nada de "seu vídeo já começou", e a explicação aparece inteira */
  if(semVideo){var snd=$('.snd');if(snd)snd.hidden=true;$$('.full').forEach(function(el){el.hidden=false})}
 }finally{R.classList.add('painel-ok')}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pronto);else pronto();
setTimeout(function(){R.classList.add('painel-ok')},4000);
})();
