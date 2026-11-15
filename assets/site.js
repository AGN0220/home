document.addEventListener('DOMContentLoaded',()=>{
 const box=document.querySelector('.lightbox');
 if(box){
  const image=box.querySelector('img'),closeButton=box.querySelector('.lightbox-close');let trigger=null;
  const close=()=>{if(!box.classList.contains('open'))return;box.classList.remove('open');box.setAttribute('aria-hidden','true');image.removeAttribute('src');document.body.style.overflow='';trigger?.focus()};
  document.querySelectorAll('[data-full]').forEach(button=>button.addEventListener('click',()=>{trigger=button;image.src=button.dataset.full;image.alt=button.querySelector('img')?.alt||'';box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';closeButton.focus()}));
  box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.lightbox-close'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(box.classList.contains('open')&&e.key==='Tab'){e.preventDefault();closeButton.focus()}});
 }
 const filters=document.querySelectorAll('.filter');
 filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(x=>{x.classList.toggle('active',x===button);x.setAttribute('aria-pressed',String(x===button))});
  document.querySelectorAll('.work-row').forEach(row=>row.hidden=button.dataset.filter!=='전체'&&row.dataset.kind!==button.dataset.filter);
  document.querySelectorAll('.work-group').forEach(group=>group.hidden=![...group.querySelectorAll('.work-row')].some(row=>!row.hidden));
 }));
});
