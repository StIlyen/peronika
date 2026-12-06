const menu=document.querySelector('.menu'), nav=document.querySelector('nav');
function toggleMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click',()=>toggleMenu(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape' && nav.classList.contains('open')){toggleMenu(false);menu.focus();}});
const company=window.company;
for(const field of ['email','phone','inn','kpp']){
 if(company[field]){
  const value=document.getElementById(field);
  value.textContent=company[field];
  value.hidden=false;
  value.previousElementSibling.hidden=false;
 }
}
document.querySelectorAll('[data-person]').forEach(avatar=>{
 const url=company.photos[Number(avatar.dataset.person)];
 if(url){const photo=new Image();photo.alt='';photo.onload=()=>avatar.replaceChildren(photo);photo.src=url;}
});
