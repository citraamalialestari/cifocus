'use strict';
$('#hl').addEventListener('pointerdown',e=>e.preventDefault());$('#hl').addEventListener('click',hilite);
(()=>{const h=new Date().getHours(),s=streak();$('#spg').textContent=(h<4?'Selamat malam':h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam')+(s?` · ${s} hari beruntun`:'');setTimeout(()=>{$('#splash').classList.add('off');setTimeout(()=>$('#splash').remove(),400)},1100)})();
go();
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(e=>console.warn('SW',e)));
