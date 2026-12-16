const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
function tabs(selector,attr,prefix){
 const bs=$$(selector);
 bs.forEach((b,n)=>{
  function activate(){bs.forEach(x=>{const active=x===b;x.setAttribute('aria-selected',String(active));$('#'+prefix+x.dataset[attr]).hidden=!active;});}
  b.addEventListener('click',activate);
  b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const k=e.key==='Home'?0:e.key==='End'?bs.length-1:(n+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;bs[k].focus();bs[k].click()}})
 })
}
tabs('[data-case]','case','case-');tabs('[data-area]','area','area-');
const modal=$('#lightbox'), zoomImage=modal.querySelector('img');let lastZoom;
document.addEventListener('click',e=>{let b=e.target.closest('[data-zoom]');if(!b)return;lastZoom=b;zoomImage.src=b.dataset.zoom;zoomImage.alt=b.querySelector('img')?.alt||'放大观察手稿';modal.showModal();modal.querySelector('.close').focus()});
modal.querySelector('.close').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX>=0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});modal.addEventListener('close',()=>lastZoom?.focus());
$$('img[data-remote]').forEach(im=>{const fail=()=>{im.hidden=true;im.nextElementSibling.hidden=false};im.addEventListener('error',fail);if(im.complete&&!im.naturalWidth)fail()});
const sections=$$('[data-nav]').map(a=>$('#'+a.dataset.nav));let last='';
function nav(){let cur=sections[0].id;for(let sec of sections){if(sec.getBoundingClientRect().top<=100)cur=sec.id}if(cur===last)return;last=cur;$$('[data-nav]').forEach(l=>{let yes=l.dataset.nav===cur;l.classList.toggle('active',yes);if(yes)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});}
addEventListener('scroll',nav,{passive:true});addEventListener('resize',nav);nav();
