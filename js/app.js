const s=[...document.querySelectorAll('.slide')],d=[...document.querySelectorAll('.dot')];let i=0;
const show=n=>{i=(n+s.length)%s.length;s.forEach((x,k)=>x.classList.toggle('on',k===i));d.forEach((x,k)=>x.classList.toggle('on',k===i));};
d.forEach((x,k)=>x.onclick=()=>show(k));
document.querySelector('.prev').onclick=()=>show(i-1);
document.querySelector('.next').onclick=()=>show(i+1);
setInterval(()=>show(i+1),6000);

/* wins feed */
const WINS=[
  {g:'Aviator',c:'#E8452F',u:'Kr1s_88',a:'1,240.50',t:'12 sec ago'},
  {g:'Sweet Bonanza',c:'#E553A1',u:'moonrider',a:'862.10',t:'34 sec ago'},
  {g:'Gates of Olympus',c:'#5B6CF9',u:'ZloyPirog',a:'4,905.00',t:'1 min ago'},
  {g:'Buffalo King',c:'#C98A2E',u:'nastya.exe',a:'318.75',t:'1 min ago'},
  {g:'Aviator',c:'#E8452F',u:'dead_inside',a:'12,700.00',t:'2 min ago'},
  {g:'Dog House',c:'#3FA65C',u:'Vitalik777',a:'540.20',t:'2 min ago'},
  {g:'Big Bass Bonanza',c:'#2E8FC9',u:'kotik_wins',a:'2,148.60',t:'3 min ago'},
  {g:'Sugar Rush',c:'#D94FC0',u:'MFXPFBADTRZ',a:'96.40',t:'4 min ago'},
  {g:'Aviator',c:'#E8452F',u:'shadow_owl',a:'7,332.15',t:'5 min ago'}
];
const _wt=document.getElementById('winsTrack');
if(_wt){
  const _mk=w=>`<span class="witem"><i class="wic" style="background:${w.c}">${w.g[0]}</i><b>${w.u}</b><span class="wg">${w.g}</span><em>+${w.a}</em><small>${w.t}</small></span>`;
  _wt.innerHTML=WINS.map(_mk).join('')+WINS.map(_mk).join('');
}

const _f=document.querySelector('.frame'),_t=document.querySelector('.sbtoggle');
_t.onclick=()=>_f.classList.toggle('mini');
