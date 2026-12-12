"use strict"; const input=document.querySelector('#buscar');
if(input){const groups=[...document.querySelectorAll('.group')], status=document.querySelector('#resultado'), chips=document.querySelector('.chips'); input.closest('.search').hidden=false;
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 const show=()=>{const words=normalize(input.value).split(/\s+/).filter(Boolean);let n=0;for(const group of groups){let visible=0;for(const dish of group.querySelectorAll('.dish')){const hay=normalize(group.querySelector('h3').textContent+' '+dish.textContent);const match=words.every(word=>hay.includes(word));dish.hidden=!match;if(match){visible++;n++;}}group.hidden=!visible;}
 status.hidden=!words.length; chips.hidden=!!words.length;status.textContent=n===0?'No encontramos ningún plato con esa búsqueda.':n===1?'1 resultado':n+' resultados';};
 input.addEventListener('input',show);window.addEventListener('pageshow',show); document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(input.value){input.value='';show();}}));}
;
for(const section of document.querySelectorAll('.gallery')){
 const ctl=section.querySelector('.arrows'), track=section.querySelector('.carousel');
 if(!ctl||!track||track.children.length<2)continue;
 ctl.hidden=false;
 const advance=dir=>{const gap=parseFloat(getComputedStyle(track).columnGap)||0;track.scrollBy({left:dir*(track.firstElementChild.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
 ctl.querySelector('.gallery-prev').addEventListener('click',()=>advance(-1));
 ctl.querySelector('.gallery-next').addEventListener('click',()=>advance(1));
}