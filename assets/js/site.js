/* Codio Web shared script */
(function(){
var r=document.getElementById('cw');if(!r)return;
var $=function(s){return r.querySelector(s)},$$=function(s){return r.querySelectorAll(s)};
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;window.__cwRM=rm;
var CFG={email:'info@codioweb.com',key:'4c381a52-402b-4141-9e60-c8b8ac8e1049'};
var yr=$('#cwy');if(yr)yr.textContent=new Date().getFullYear();
var ld=$('#cwld'),cu=$('#cwcu'),m=$('#cwm'),b=$('#cwb');
function ready(){window.__cwReady=true;document.dispatchEvent(new Event('cw:ready'))}
var seen=false,arrived=false;
try{seen=sessionStorage.getItem('cwseen')==='1';arrived=sessionStorage.getItem('cwnav')==='1';sessionStorage.removeItem('cwnav')}catch(e){}
function hideLoader(){if(window.__cwReady)return;ld.classList.add('out');setTimeout(function(){ld.style.display='none'},900);ready()}
if(rm){ld.style.display='none';ready()}
else if(arrived){ld.style.display='none';cu.className='cu cover';requestAnimationFrame(function(){requestAnimationFrame(function(){cu.className='cu out';ready();setTimeout(function(){cu.className='cu'},700)})})}
else if(seen){ld.style.display='none';ready()}
else{try{sessionStorage.setItem('cwseen','1')}catch(e){}addEventListener('load',function(){setTimeout(hideLoader,700)});setTimeout(hideLoader,3000)}
/* menu */
function closeMenu(){m.classList.remove('open');b.setAttribute('aria-expanded','false')}
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
/* page-change curtain for internal links */
var busy=false;
function goTo(hash){var y=0;if(hash&&hash!=='#home'){var t=document.querySelector(hash);if(t)y=t.getBoundingClientRect().top+scrollY}scrollTo({top:y,behavior:'instant'})}
r.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a');if(!a)return;
 var h=a.getAttribute('href');if(!h||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 if(h==='#'){e.preventDefault();return}
 var u;try{u=new URL(a.href,location.href)}catch(x){return}
 if(u.origin!==location.origin)return;
 var same=u.pathname===location.pathname;e.preventDefault();if(busy)return;busy=true;closeMenu();
 if(rm){if(same){goTo(u.hash);busy=false}else location.href=u.href;return}
 cu.className='cu in';
 setTimeout(function(){
  if(same){goTo(u.hash);cu.className='cu out';setTimeout(function(){cu.className='cu';busy=false},650)}
  else{try{sessionStorage.setItem('cwnav','1')}catch(x){}location.href=u.href}
 },600)});
addEventListener('pageshow',function(e){if(e.persisted){cu.className='cu';busy=false}});
/* FAQ accordion */
$$('.fq button').forEach(function(x){x.addEventListener('click',function(){var f=x.parentNode,o=!f.classList.contains('open');f.classList.toggle('open',o);x.setAttribute('aria-expanded',o)})});
/* reveal */
var els=$$('.rv');
if(!('IntersectionObserver' in window)||rm){els.forEach(function(e){e.classList.add('on')})}else{
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}
/* services pager */
var pg=$('.pager'),secs=$$('.sv');
if(pg&&secs.length&&'IntersectionObserver' in window){
 var links=pg.querySelectorAll('a');
 var po=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+x.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(x){po.observe(x)});
 var last=secs[secs.length-1];
 addEventListener('scroll',function(){pg.classList.toggle('show',secs[0].getBoundingClientRect().top<innerHeight*.6&&last.getBoundingClientRect().bottom>innerHeight*.35)},{passive:true});
}
/* contact form: native browser validation plus trimmed text checks */
var f=$('#cw-contact-form');
if(f){
 var nameField=$('#cw-name'),emailField=$('#cw-email'),serviceField=$('#cw-service'),messageField=$('#cw-message');
 [nameField,emailField,serviceField,messageField].forEach(function(field){
  field.addEventListener('input',function(){field.setCustomValidity('')});
  field.addEventListener('change',function(){field.setCustomValidity('')});
 });
 f.addEventListener('submit',function(e){
  e.preventDefault();
  if($('#cw-bot').checked)return;
  var v=function(id){return $('#'+id).value.trim()},msg=$('#cw-form-msg'),btn=f.querySelector('button[type=submit]');
  /* required rejects empty values; this also rejects whitespace-only name/message */
  nameField.setCustomValidity(v('cw-name')?'':'Please enter your name.');
  messageField.setCustomValidity(v('cw-message')?'':'Please tell us about your project.');
  if(!f.checkValidity()){f.reportValidity();return}
  var d={access_key:CFG.key,subject:'New Codio Web enquiry: '+v('cw-service'),from_name:'Codio Web website',name:v('cw-name'),email:v('cw-email'),company:v('cw-company')||'Not provided',service:v('cw-service'),message:v('cw-message')};
  if(CFG.key.indexOf('YOUR_')===0){
   location.href='mailto:'+CFG.email+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent('Name: '+d.name+'\nEmail: '+d.email+'\nCompany: '+d.company+'\nService: '+d.service+'\n\n'+d.message);return}
  btn.disabled=true;var old=btn.textContent;btn.textContent='Sending...';msg.textContent='';
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)})
   .then(function(x){if(!x.ok)throw new Error('Request failed');return x.json()})
   .then(function(j){
    if(j&&j.success){msg.textContent='Thank you. Your message has been sent and we will reply within a few hours.';f.reset()}
    else{msg.textContent='Sorry, the message could not be sent. Please email '+CFG.email+' or message us on WhatsApp.'}
   })
   .catch(function(){msg.textContent='Sorry, the message could not be sent. Please email '+CFG.email+' or message us on WhatsApp.'})
   .then(function(){btn.disabled=false;btn.textContent=old});
 });
}
})();
