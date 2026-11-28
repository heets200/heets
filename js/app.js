const s=[...document.querySelectorAll('.slide')],d=[...document.querySelectorAll('.dot')];let i=0;
const show=n=>{i=(n+s.length)%s.length;s.forEach((x,k)=>x.classList.toggle('on',k===i));d.forEach((x,k)=>x.classList.toggle('on',k===i));};
d.forEach((x,k)=>x.onclick=()=>show(k));
document.querySelector('.prev').onclick=()=>show(i-1);
document.querySelector('.next').onclick=()=>show(i+1);
setInterval(()=>show(i+1),6000);

const _f=document.querySelector('.frame'),_t=document.querySelector('.sbtoggle');
_t.onclick=()=>_f.classList.toggle('mini');

/* rates */
const RATES=[
  {n:'Ethereum',t:'ETH',i:'https://assets.coincap.io/assets/icons/eth@2x.png',p:'$1,666.75',c:'-1.96%'},
  {n:'Bitcoin',t:'BTC',i:'https://assets.coincap.io/assets/icons/btc@2x.png',p:'$55,940.10',c:'-0.84%'},
  {n:'TRON',t:'TRX',i:'https://assets.coincap.io/assets/icons/trx@2x.png',p:'$0.3008',c:'-1.02%'},
  {n:'Cardano',t:'ADA',i:'https://assets.coincap.io/assets/icons/ada@2x.png',p:'$0.6210',c:'+0.41%'},
  {n:'XRP',t:'XRP',i:'https://assets.coincap.io/assets/icons/xrp@2x.png',p:'$1.9420',c:'-0.33%'},
  {n:'BNB',t:'BNB',i:'https://assets.coincap.io/assets/icons/bnb@2x.png',p:'$558.20',c:'+0.72%'},
  {n:'Polygon',t:'POL',i:'https://assets.coincap.io/assets/icons/pol@2x.png',p:'$0.4120',c:'-1.15%'}
];
const _rt=document.getElementById('ratesTrack');
if(_rt){
  const _mk=r=>`<div class="rate"><div class="rate-top"><img class="ric" src="${r.i}" alt="${r.t}" loading="lazy"><b>${r.n}</b><span class="rtk">${r.t}</span></div><div class="rate-bot"><span class="rp">${r.p}</span><span class="rch ${r.c[0]==='-'?'dn':'up'}">${r.c}</span></div></div>`;
  _rt.innerHTML=[...RATES,...RATES].map(_mk).join('');
  const _step=176;
  let _i=0,_lock=false;
  const _go=()=>{
    if(_lock) return;
    _i++;
    _rt.style.transform=`translateX(-${_i*_step}px)`;
    if(_i===RATES.length){
      _lock=true;
      setTimeout(()=>{
        _rt.style.transition='none';
        _i=0;
        _rt.style.transform='translateX(0)';
        void _rt.offsetWidth;
        _rt.style.transition='';
        _lock=false;
      },460);
    }
  };
  let _tm=setInterval(_go,3200);
  const _box=document.getElementById('rates');
  _box.onmouseenter=()=>clearInterval(_tm);
  _box.onmouseleave=()=>{_tm=setInterval(_go,3200)};
}
