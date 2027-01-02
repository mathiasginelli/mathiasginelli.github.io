{
const $=i=>document.getElementById(i),lb=$('lb'),lm=$('lm');
const closeLang=()=>{lm.hidden=true;lb.setAttribute('aria-expanded','false')};
if(lb){lb.onclick=e=>{e.stopPropagation();lm.hidden=!lm.hidden;lb.setAttribute('aria-expanded',String(!lm.hidden))};
document.addEventListener('click',closeLang);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lm.hidden){closeLang();lb.focus()}})}

// Gallery viewer
const dlg=$('dlg'),links=[...document.querySelectorAll('a[data-full]')];
if(dlg&&dlg.showModal){let ix=0,tx=0;
const show=()=>{const a=links[ix],t=a.querySelector('img').alt;$('big').src=a.href;$('big').alt=t;$('cap').textContent=t+' ('+(ix+1)+'/'+links.length+')'};
const step=d=>{ix=(ix+d+links.length)%links.length;show()};
links.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();ix=i;show();dlg.showModal()}));
$('cl').onclick=()=>dlg.close();$('pv').onclick=()=>step(-1);$('nx').onclick=()=>step(1);
dlg.addEventListener('close',()=>links[ix].focus());
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.className==='lb')dlg.close()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
dlg.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX},{passive:true});
dlg.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)})}

// Contact form (Formspark)
const f=document.querySelector('.cf');
if(f){const t0=Date.now(),s=f.querySelector('.st'),M=JSON.parse(f.dataset.ms),b=f.querySelector('.send');
if(location.hash==='#agency')$('f-type').value='Agency / Editorial Assignment';
const ty=$('f-type'),mf=$('f-match'),ms=$('f-msg'),ml=$('f-ml'),req=ml.textContent,tog=()=>{const on=ty.value==='Football Match Coverage';mf.hidden=!on;mf.disabled=!on;$('f-teams').required=on;ms.required=!on;ms.minLength=on?0:10;ml.textContent=on?ml.dataset.o:req};
ty.addEventListener('change',tog);tog();
const say=(c,t)=>{s.className='st '+c;s.textContent=t};
f.addEventListener('submit',async e=>{e.preventDefault();
if(f.elements._honeypot.checked||Date.now()-t0<3000)return;
if(!f.checkValidity()){f.reportValidity();say('err',M.invalid);return}
b.disabled=true;say('',M.sending);
const body={};for(const[k,v]of new FormData(f))if(k.startsWith('_email.'))(body._email??={})[k.slice(7)]=v;else if(v!=='')body[k]=v;
try{const r=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
if(!r.ok)throw 0;f.reset();tog();say('ok',M.ok)}catch{say('err',M.err)}
b.disabled=false})}
}
