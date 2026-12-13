(function(){
var P=window.CW_PROJECTS||[],g=document.getElementById('pf-grid'),f=document.getElementById('pf-flt'),em=document.getElementById('pf-empty');
if(!g)return;
if(f)f.style.display='none';
if(!P.length){em.hidden=false;return}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

var PER=6,page=1,total=Math.ceil(P.length/PER),shown=[];

/* pagination container */
var pg=document.createElement('nav');
pg.className='pgn';pg.setAttribute('aria-label','Projects pagination');
g.parentNode.insertBefore(pg,g.nextSibling);

function drawPager(){
 if(total<=1){pg.innerHTML='';return}
 var h='<button type="button" class="pgb" data-p="'+(page-1)+'"'+(page===1?' disabled':'')+' aria-label="Previous page">‹</button>';
 for(var n=1;n<=total;n++){
  h+='<button type="button" class="pgb'+(n===page?' on':'')+'" data-p="'+n+'"'+(n===page?' aria-current="page"':'')+' aria-label="Page '+n+'">'+n+'</button>';
 }
 h+='<button type="button" class="pgb" data-p="'+(page+1)+'"'+(page===total?' disabled':'')+' aria-label="Next page">›</button>';
 pg.innerHTML=h;
}

function draw(){
 var start=(page-1)*PER;
 shown=P.slice(start,start+PER);
 g.innerHTML=shown.map(function(p,i){
return '<button type="button" class="pj bf" data-i="'+i+'" aria-label="View '+esc(p.title)+'"><div class="bfb"><i></i><i></i><i></i><span>'+esc(p.type)+'</span></div><div class="im"><img src="'+esc(p.image)+'" alt="'+esc(p.alt||p.title)+'" loading="lazy" width="1600" height="965"></div><div class="cap"><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p></div></button>'}).join('');
 drawPager();
}

pg.addEventListener('click',function(e){
 var b=e.target.closest('.pgb');
 if(!b||b.disabled)return;
 var n=+b.dataset.p;
 if(n<1||n>total||n===page)return;
 page=n;draw();
 scrollTo({top:g.getBoundingClientRect().top+scrollY-130,behavior:window.__cwRM?'auto':'smooth'});
});

draw();

/* lightbox */
var lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.innerHTML='<button type="button" class="lbx" aria-label="Close">×</button><div class="lbi"></div>';
document.getElementById('cw').appendChild(lb);
function close(){lb.hidden=true;document.body.style.overflow=''}
g.addEventListener('click',function(e){var c=e.target.closest('.pj');if(!c)return;var p=shown[+c.dataset.i];
 lb.querySelector('.lbi').innerHTML='<img src="'+esc(p.image)+'" alt="'+esc(p.alt||p.title)+'"><div class="lbc"><h3>'+esc(p.title)+'</h3><span>'+esc(p.type)+'</span><p>'+esc(p.desc)+'</p>'+(p.url?'<a class="b f" href="'+esc(p.url)+'" target="_blank" rel="noopener">Visit website ↗</a>':'')+'</div>';
 lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lbx').focus()});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lbx'))close()});
addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();