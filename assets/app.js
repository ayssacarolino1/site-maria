(()=>{
const C=window.SITE||{},L=document.documentElement.lang.slice(0,2),B=document.body.dataset.base,$=(s,e=document)=>[...e.querySelectorAll(s)];
const T=JSON.parse(document.getElementById('i18n').textContent);
const val=v=>v&&typeof v==='object'?v[L]:v;
const img=(f,alt)=>{const i=new Image();i.src=B+'assets/img/'+f;i.alt=alt;i.loading='lazy';return i};
$('[data-logo]').forEach(a=>{const f=(C.logos||{})[a.dataset.logo];if(f)a.replaceChildren(img(f,a.textContent.trim()))});
$('[data-photo]').forEach(p=>{const f=(C.fotos||{})[p.dataset.photo];if(f)p.replaceChildren(img(f,p.dataset.alt))});
$('[data-field]').forEach(e=>{const k=e.dataset.field,v=val((C.dados||{})[k]??C[k]);if(v){e.textContent=v;e.classList.remove('todo')}});
$('[data-ig]').forEach(a=>{const u=(C.instagram||{})[a.dataset.ig];if(u){a.href=u;a.target='_blank';a.rel='noopener'}else{a.removeAttribute('href');a.classList.add('todo')}});
const S=C.servicosAllCare||[];
$('[data-services]').forEach(u=>{if(S.length){u.replaceChildren(...S.map(s=>{const li=document.createElement('li');li.textContent=val(s);return li}));u.nextElementSibling.hidden=true}});
const number=k=>((C.whatsapp||{})[k]||(k==='domiciliar'?(C.whatsapp||{}).clinica:'')||'').replace(/\D/g,'');
const wa=(k,m)=>'https://wa.me/'+number(k)+'?text='+encodeURIComponent(m);
const dlg=document.getElementById('dlg'),body=dlg.querySelector('div');
const show=(...n)=>{body.replaceChildren(...n);dlg.showModal()};
const el=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
$('[data-wa]').forEach(a=>{const k=a.dataset.wa,m=a.dataset.msg;
 if(number(k)){a.href=wa(k,m);a.target='_blank';a.rel='noopener'}
 else a.addEventListener('click',e=>{e.preventDefault();show(el('h3',T.nowaT),el('p',T.nowa),el('p','“'+m+'”'))})});
$('.gallery button').forEach(b=>b.onclick=()=>show(b.querySelector('.ph').cloneNode(true),el('p',b.querySelector('span').textContent)));
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
const toggle=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!menu.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const form=document.getElementById('quote');
if(form){
 const f=form.elements,st=form.querySelector('.status'),today=new Date().toLocaleDateString('sv');
 f.arrival.min=f.departure.min=today;
 f.arrival.onchange=()=>f.departure.min=f.arrival.value||today;
 form.addEventListener('submit',async e=>{e.preventDefault();
  $('input,select,textarea',form).forEach(i=>i.setCustomValidity(''));
  if(f.arrival.value&&f.departure.value&&f.departure.value<=f.arrival.value)f.departure.setCustomValidity(T.dates);
  if(f.whatsapp.value&&!/^\+[\d\s().-]{8,20}$/.test(f.whatsapp.value.trim()))f.whatsapp.setCustomValidity(T.phone);
  $('input,select,textarea',form).forEach(i=>i.setAttribute('aria-invalid',!i.validity.valid));
  if(!form.reportValidity())return;
  if(f.website.value)return;
  const data=Object.fromEntries(new FormData(form));delete data.website;
  const text=[T.quote,...$('[name]:not([type=checkbox]):not([name=website])',form).filter(i=>i.value).map(i=>i.closest('label').firstChild.textContent.trim()+': '+i.value)].join('\n');
  const link=()=>{const a=el('a',T.send);a.className='btn';a.href=wa('allcare',text);a.target='_blank';a.rel='noopener';return a};
  const say=(title,msg,withWa)=>{st.replaceChildren(el('strong',title),el('p',msg));if(withWa&&number('allcare'))st.append(link());st.scrollIntoView({block:'nearest'})};
  if(C.formEndpoint){const b=form.querySelector('[type=submit]');b.disabled=true;
   try{const r=await fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,page_language:L})});
    if(!r.ok)throw 0;form.reset();say(T.okT,T.ok,true)}catch{say(T.failT,T.fail,true)}
   b.disabled=false}
  else if(number('allcare'))say(T.viaT,T.via,true);
  else say(T.offT,T.off,false);
 });
}
})();
