
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const name=(data.get('name')||'').trim();const msg=document.querySelector('#form-notice');msg.textContent=`¡Gracias${name?', '+name:''}! Tu mensaje quedó registrado en esta demostración. Para recibir mensajes reales, conecta el formulario a un servicio de formularios o correo.`;msg.style.display='block';form.reset();});}
const search=document.querySelector('#resource-search');
if(search){search.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('[data-search]').forEach(card=>{card.style.display=card.dataset.search.toLowerCase().includes(q)?'':'none';});});}
