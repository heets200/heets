const s=[...document.querySelectorAll('.slide')],d=[...document.querySelectorAll('.dot')];let i=0;
const show=n=>{i=(n+s.length)%s.length;s.forEach((x,k)=>x.classList.toggle('on',k===i));d.forEach((x,k)=>x.classList.toggle('on',k===i));};
d.forEach((x,k)=>x.onclick=()=>show(k));
document.querySelector('.prev').onclick=()=>show(i-1);
document.querySelector('.next').onclick=()=>show(i+1);
setInterval(()=>show(i+1),6000);

const _f=document.querySelector('.frame'),_t=document.querySelector('.sbtoggle');
_t.onclick=()=>_f.classList.toggle('mini');

/* rates */
const ICO={
  ETH:'<path d="M12 2 5.5 12.3 12 16l6.5-3.7z"/><path d="M12 17.6 5.5 13.9 12 22l6.5-8.1z"/>',
  TRX:'<path d="M12 4 20 20H4z"/>',
  ADA:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2"/>',
  XRP:'<path d="M5 5l14 14M19 5 5 19"/>',
  BNB:'<path d="M12 3 8.5 6.5 12 10l3.5-3.5z"/><path d="M12 14l-3.5 3.5L12 21l3.5-3.5z"/><path d="M6 9.5 3 12l3 2.5M18 9.5 21 12l-3 2.5"/>',
  POL:'<path d="M12 3l7.5 4.4v9.2L12 21l-7.5-4.4V7.4z"/>'
};
const RATES=[
  {n:'Ethereum',t:'ETH',p:'$1,666.75',c:'-1.96%',col:'#8A93FF'},
  {n:'Bitcoin',t:'BTC',g:'₿',p:'$55,940.10',c:'-0.84%',col:'#F7931A'},
  {n:'TRON',t:'TRX',p:'$0.3008',c:'-1.02%',col:'#E5322D'},
  {n:'Cardano',t:'ADA',p:'$0.6210',c:'+0.41%',col:'#2A6FD6'},
  {n:'XRP',t:'XRP',p:'$1.9420',c:'-0.33%',col:'#4B5563'},
  {n:'BNB',t:'BNB',p:'$558.20',c:'+0.72%',col:'#F0B90B'},
  {n:'Polygon',t:'POL',p:'$0.4120',c:'-1.15%',col:'#8247E5'}
];
const _rt=document.getElementById('ratesTrack');
if(_rt){
  _rt.innerHTML=RATES.map(r=>`<div class="rate"><div class="rate-top"><span class="ric" style="--c:${r.col}">${ICO[r.t]?`<svg viewBox="0 0 24 24">${ICO[r.t]}</svg>`:r.g}</span><b>${r.n}</b><span class="rtk">${r.t}</span></div><div class="rate-bot"><span class="rp">${r.p}</span><span class="rch ${r.c[0]==='-'?'dn':'up'}">${r.c}</span></div></div>`).join('');
  let _i=0;
  const _go=()=>{_i=(_i+1)%RATES.length;_rt.style.transform=`translateX(-${_i*168}px)`;};
  let _tm=setInterval(_go,3200);
  const _box=document.getElementById('rates');
  _box.onmouseenter=()=>clearInterval(_tm);
  _box.onmouseleave=()=>{_tm=setInterval(_go,3200)};
}
