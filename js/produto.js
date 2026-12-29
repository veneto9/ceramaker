const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],dlg=$('dialog'),thumbs=all('.strip button'),strip=$('.strip');
let idx=0;
function show(n){
 idx=(n+thumbs.length)%thumbs.length;
 const b=thumbs[idx],im=b.firstElementChild;
 for(const v of all('.zoom img,dialog img')){v.src=im.src;v.alt=im.alt}
 for(const v of all('.bar span'))v.textContent=(idx+1)+' / '+thumbs.length+' · '+im.alt;
 thumbs.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===idx)));
 strip.scrollLeft+=b.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-b.offsetWidth)/2;
}
thumbs.forEach((x,i)=>x.onclick=()=>show(i));
all('[data-step]').forEach(x=>x.onclick=()=>show(idx+Number(x.dataset.step)));
all('[data-index]').forEach(x=>{x.firstElementChild.src=thumbs[x.dataset.index].firstElementChild.src;x.onclick=()=>{show(Number(x.dataset.index));dlg.showModal()}});
$('.zoom').onclick=()=>dlg.showModal();
$('.close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
for(const el of [$('.gallery'),dlg]){
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(idx+(e.key==='ArrowRight'?1:-1));if(strip.contains(e.target))thumbs[idx].focus({preventScroll:true})}};
 let start;
 const surface=el.querySelector('img');
 surface.ontouchstart=e=>start=e.touches[0];
 surface.ontouchend=e=>{const end=e.changedTouches[0],dx=end.clientX-start.clientX;if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY))){if(e.cancelable)e.preventDefault();show(idx+(dx<0?1:-1))}};
}
show(0);
