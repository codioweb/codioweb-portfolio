(function(){
var P=window.CW_PROJECTS||[],R=window.CW_REVIEWS||[];
function esc(x){return String(x||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var work=document.getElementById('work'),car=document.getElementById('hw-car');
if(work&&car&&P.length){
 var L=P.slice(0,5);
 car.innerHTML=L.map(function(p){return '<a class="pj" href="/portfolio/"><div class="im"><img src="'+esc(p.image)+'" alt="'+esc(p.alt||p.title)+'" loading="lazy" width="1600" height="965"></div><div class="mt2"><h3>'+esc(p.title)+'</h3></div><div class="tg">'+esc(p.type)+'</div></a>'}).join('');
 work.hidden=false;
 var cnt=document.getElementById('hw-count');
 var step=function(){return car.firstElementChild.getBoundingClientRect().width+26};
 var upd=function(){var i=Math.round(car.scrollLeft/step());if(car.scrollLeft+car.clientWidth>=car.scrollWidth-4)i=L.length-1;cnt.textContent=('0'+(i+1)).slice(-2)+' / '+('0'+L.length).slice(-2)};
 car.addEventListener('scroll',upd);upd();
 document.getElementById('hw-next').addEventListener('click',function(){car.scrollBy({left:step(),behavior:'smooth'})});
 document.getElementById('hw-prev').addEventListener('click',function(){car.scrollBy({left:-step(),behavior:'smooth'})});
}
var rv=document.getElementById('reviews'),rs=document.getElementById('rv-slides');
if(rv&&rs&&R.length){
 rs.innerHTML=R.map(function(x,i){return '<figure class="tq'+(i?'':' on')+'"><blockquote>'+esc(x.text)+'</blockquote><figcaption><b>'+esc(x.name)+'</b><span>'+esc(x.role)+'</span></figcaption></figure>'}).join('');
 var sl=rs.querySelectorAll('.tq'),i=0,tc=document.getElementById('cwtc');
 function go(n){i=(n+sl.length)%sl.length;sl.forEach(function(e,k){e.classList.toggle('on',k===i)});tc.textContent=('0'+(i+1)).slice(-2)+' / '+('0'+sl.length).slice(-2)}
 document.getElementById('cwtp').addEventListener('click',function(){go(i-1)});document.getElementById('cwtn').addEventListener('click',function(){go(i+1)});go(0);
 rv.hidden=false}
/* renumber the section labels in the order they appear */
var n=0;document.querySelectorAll('#cw .pg .lbl, #cw #contact .lbl').forEach(function(l){var t=l.textContent;if(!/^\d\d \/ /.test(t))return;var s=l.closest('section');if(s&&s.hidden)return;n++;l.textContent=('0'+n).slice(-2)+t.slice(2)});
})();
