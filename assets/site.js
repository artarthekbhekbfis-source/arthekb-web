const menu=document.querySelector('.menu');const links=document.querySelector('.links');if(menu&&links){links.id='site-links';menu.setAttribute('aria-controls','site-links');menu.setAttribute('aria-expanded','false');links.setAttribute('aria-label','Navegación principal');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');menu.textContent=open?'×':'☰'});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');menu.textContent='☰'}));document.addEventListener('keydown',event=>{if(event.key==='Escape'&&links.classList.contains('open')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');menu.textContent='☰';menu.focus()}});document.addEventListener('click',event=>{if(links.classList.contains('open')&&!links.contains(event.target)&&!menu.contains(event.target)){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');menu.textContent='☰'}})}
function buildMessage(data){return 'Hola, quiero información sobre un proyecto con arthek kb.\nNombre: '+data.get('nombre')+'\nServicio: '+data.get('servicio')+'\nDetalles: '+data.get('detalle')}
async function copyText(value){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(value);return true}const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();const ok=document.execCommand('copy');area.remove();return ok}
document.querySelectorAll('[data-wa]').forEach(form=>form.addEventListener('submit',async event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const phone=(form.dataset.phone||'').replace(/\D/g,'');const message=buildMessage(data);const status=form.querySelector('.form-status');const button=form.querySelector('button[type="submit"]');if(phone){const url='https://wa.me/'+phone+'?text='+encodeURIComponent(message);window.open(url,'_blank','noopener,noreferrer');if(status){status.textContent='Tu mensaje está listo en WhatsApp.';status.dataset.state='success'}return}try{const copied=await copyText(message);if(status){status.textContent=copied?'Tu mensaje quedó copiado. Cuando tengas el WhatsApp oficial de arthek kb, podrás enviarlo directamente.':'No se pudo copiar automáticamente. Selecciona y copia los datos de tu solicitud.';status.dataset.state=copied?'success':'error'}if(copied&&button){button.textContent='MENSAJE COPIADO ✓'}}catch(error){if(status){status.textContent='No se pudo copiar automáticamente. Intenta nuevamente.';status.dataset.state='error'}}}));
document.querySelectorAll('[data-year]').forEach(node=>node.textContent=new Date().getFullYear());

// Contacto directo y cotización contextual
(function(){
  const phone='525531368185';
  const float=document.createElement('a');
  float.className='wa-float';
  float.href='https://wa.me/'+phone+'?text='+encodeURIComponent('Hola, quiero información sobre los servicios de arthek kb. Me gustaría recibir orientación para mi proyecto.');
  float.target='_blank';
  float.rel='noopener noreferrer';
  float.setAttribute('aria-label','Contactar a arthek kb por WhatsApp');
  float.innerHTML='<span class="wa-float-icon" aria-hidden="true">↗</span><span class="wa-float-copy"><strong>HABLEMOS DE TU PROYECTO</strong><small>WhatsApp · contacto temporal</small></span>';
  document.body.appendChild(float);

  const params=new URLSearchParams(window.location.search);
  const requested=params.get('servicio');
  const form=document.querySelector('[data-wa]');
  if(form&&requested){
    const select=form.querySelector('[name="servicio"]');
    if(select){
      const match=Array.from(select.options).find(option=>option.value.toLowerCase()===requested.toLowerCase()||option.textContent.toLowerCase()===requested.toLowerCase());
      if(match) select.value=match.value;
    }
    const detail=form.querySelector('[name="detalle"]');
    if(detail&&!detail.value) detail.value='Quiero información sobre '+requested+'. ';
  }
})();
