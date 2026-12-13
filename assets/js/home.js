/* Codio Web homepage: pinned scroll story + 3D logo */
(function(){
var r=document.getElementById('cw');if(!r||!r.querySelector('#home.story'))return;
var $=function(s){return r.querySelector(s)},$$=function(s){return r.querySelectorAll(s)};
var sc=$$('.sc');
if(window.__cwRM)return;
/* 3D mark = stacked text layers */
var m3=$('#cwm3'),mk=$('#cwmk'),N=22;
var FR='<defs><linearGradient id="rf" x1="0" y1="0" x2="1" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="#6d28d9"/><stop offset=".5" stop-color="#c4b5fd"/><stop offset="1" stop-color="#8b5cf6"/><animate attributeName="x1" from="0" to="2" dur="4s" repeatCount="indefinite"/><animate attributeName="x2" from="1" to="3" dur="4s" repeatCount="indefinite"/></linearGradient><linearGradient id="cf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4d9ff"/></linearGradient><linearGradient id="wf" x1="0" y1="0" x2="1" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="#4c1d95"/><stop offset=".45" stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/><animate attributeName="x1" from="0" to="2" dur="5s" repeatCount="indefinite"/><animate attributeName="x2" from="1" to="3" dur="5s" repeatCount="indefinite"/></linearGradient></defs><path d="M215.8 150.4A98 98 0 1 0 215.8 281.6L182.4 251.5A53 53 0 1 1 182.4 180.5Z" fill="url(#cf)" stroke="url(#rf)" stroke-width="2.5" stroke-linejoin="round"/><path d="M200.0 189.0L244.0 189.0L257.7 217.9L282.9 172.0L317.7 229.1L337.4 189.0L381.4 189.0L322.3 309.0L285.1 248.0L254.3 304.0Z" fill="url(#wf)" stroke="#e9d5ff" stroke-width="1" stroke-linejoin="round"/><path d="M127 202L109 218L127 234M159 202L177 218L159 234" stroke="#8b5cf6" stroke-width="7" fill="none"/><path d="M152 198L136 238" stroke="#8b5cf6" stroke-width="7"/><rect x="390" y="130" width="12" height="12" fill="#6d28d9"/><rect x="364" y="145" width="12" height="12" fill="#8b5cf6"/><rect x="392" y="158" width="10" height="10" fill="#c4b5fd"/><rect x="354" y="168" width="11" height="11" fill="#c4b5fd"/><rect x="375" y="166" width="11" height="11" fill="#8b5cf6"/><rect x="357" y="181" width="9" height="9" fill="#6d28d9"/>',CP=[[215.83, 150.43], [212.45, 146.85], [208.89, 143.46], [205.17, 140.24], [201.29, 137.22], [197.27, 134.4], [193.11, 131.78], [188.82, 129.37], [184.42, 127.18], [179.91, 125.22], [175.31, 123.48], [170.63, 121.98], [165.88, 120.71], [161.07, 119.68], [156.22, 118.9], [151.33, 118.35], [146.42, 118.06], [141.5, 118.01], [136.59, 118.21], [131.69, 118.65], [126.83, 119.34], [122.0, 120.28], [117.22, 121.45], [112.51, 122.86], [107.88, 124.51], [103.34, 126.39], [98.89, 128.49], [94.56, 130.81], [90.34, 133.35], [86.27, 136.09], [82.33, 139.04], [78.55, 142.18], [74.92, 145.5], [71.47, 149.01], [68.2, 152.68], [65.12, 156.51], [62.24, 160.49], [59.55, 164.61], [57.08, 168.86], [54.82, 173.23], [52.79, 177.71], [50.98, 182.28], [49.41, 186.94], [48.07, 191.67], [46.97, 196.46], [46.11, 201.3], [45.49, 206.18], [45.12, 211.08], [45.0, 216.0], [45.12, 220.92], [45.49, 225.82], [46.11, 230.7], [46.97, 235.54], [48.07, 240.33], [49.41, 245.06], [50.98, 249.72], [52.79, 254.29], [54.82, 258.77], [57.08, 263.14], [59.55, 267.39], [62.24, 271.51], [65.12, 275.49], [68.2, 279.32], [71.47, 282.99], [74.92, 286.5], [78.55, 289.82], [82.33, 292.96], [86.27, 295.91], [90.34, 298.65], [94.56, 301.19], [98.89, 303.51], [103.34, 305.61], [107.88, 307.49], [112.51, 309.14], [117.22, 310.55], [122.0, 311.72], [126.83, 312.66], [131.69, 313.35], [136.59, 313.79], [141.5, 313.99], [146.42, 313.94], [151.33, 313.65], [156.22, 313.1], [161.07, 312.32], [165.88, 311.29], [170.63, 310.02], [175.31, 308.52], [179.91, 306.78], [184.42, 304.82], [188.82, 302.63], [193.11, 300.22], [197.27, 297.6], [201.29, 294.78], [205.17, 291.76], [208.89, 288.54], [212.45, 285.15], [215.83, 281.57], [182.39, 251.46], [179.78, 254.16], [176.98, 256.67], [174.02, 258.97], [170.9, 261.06], [167.64, 262.92], [164.26, 264.55], [160.77, 265.93], [157.19, 267.07], [153.54, 267.94], [149.84, 268.56], [146.1, 268.91], [142.35, 269.0], [138.6, 268.82], [134.87, 268.37], [131.18, 267.67], [127.56, 266.7], [124.01, 265.48], [120.55, 264.01], [117.21, 262.3], [114.0, 260.36], [110.93, 258.2], [108.02, 255.82], [105.29, 253.25], [102.75, 250.48], [100.41, 247.55], [98.29, 244.45], [96.38, 241.22], [94.72, 237.85], [93.29, 234.38], [92.11, 230.82], [91.19, 227.18], [90.53, 223.48], [90.13, 219.75], [90.0, 216.0], [90.13, 212.25], [90.53, 208.52], [91.19, 204.82], [92.11, 201.18], [93.29, 197.62], [94.72, 194.15], [96.38, 190.78], [98.29, 187.55], [100.41, 184.45], [102.75, 181.52], [105.29, 178.75], [108.02, 176.18], [110.93, 173.8], [114.0, 171.64], [117.21, 169.7], [120.55, 167.99], [124.01, 166.52], [127.56, 165.3], [131.18, 164.33], [134.87, 163.63], [138.6, 163.18], [142.35, 163.0], [146.1, 163.09], [149.84, 163.44], [153.54, 164.06], [157.19, 164.93], [160.77, 166.07], [164.26, 167.45], [167.64, 169.08], [170.9, 170.94], [174.02, 173.03], [176.98, 175.33], [179.78, 177.84], [182.39, 180.54]],WP=[[200.0, 189.0], [244.0, 189.0], [257.7, 217.9], [282.9, 172.0], [317.7, 229.1], [337.4, 189.0], [381.4, 189.0], [322.3, 309.0], [285.1, 248.0], [254.3, 304.0]],CD='M215.8 150.4A98 98 0 1 0 215.8 281.6L182.4 251.5A53 53 0 1 1 182.4 180.5Z',WD='M200.0 189.0L244.0 189.0L257.7 217.9L282.9 172.0L317.7 229.1L337.4 189.0L381.4 189.0L322.3 309.0L285.1 248.0L254.3 304.0Z',VB='44 108 368 214',faces=[];
function mesh(){
 m3.innerHTML='';faces=[];
 var w=Math.max(150,Math.min(innerWidth*.23,innerHeight*.38,330)),k=w/368,D=w*.13;
 function span(z,h){var e=document.createElement('span');e.innerHTML='<svg viewBox="'+VB+'" fill="none">'+h+'</svg>';e.style.transform='translate(-50%,-50%) translateZ('+z+'px)';m3.appendChild(e);return e}
 var BF=FR.replace(/<path d="M127[^>]*>/,'').replace(/<path d="M152[^>]*>/,'').replace(/<rect[^>]*>/g,'');var bk=span(-D/2,BF.split('"rf"').join('"rb"').split('#rf').join('#rb').split('"cf"').join('"cb"').split('#cf').join('#cb').split('"wf"').join('"wb"').split('#wf').join('#wb'));
 [CP,WP].forEach(function(pl){var m=pl.length,ar=0,j;
  for(j=0;j<m;j++){var a=pl[j],b=pl[(j+1)%m];ar+=a[0]*b[1]-b[0]*a[1]}
  for(j=0;j<m;j++){var a=pl[j],b=pl[(j+1)%m],dx=(b[0]-a[0])*k,dy=(b[1]-a[1])*k,len=Math.hypot(dx,dy);if(len<.3)continue;
   var mx=((a[0]+b[0])/2-228)*k,my=((a[1]+b[1])/2-215)*k,d=document.createElement('div');
   d.style.cssText='position:absolute;left:'+(-len/2-.4)+'px;top:'+(-D/2)+'px;width:'+(len+.8)+'px;height:'+D+'px;transform:translate3d('+mx+'px,'+my+'px,0) rotateZ('+Math.atan2(dy,dx)*180/Math.PI+'deg) rotateX(90deg)';
   m3.appendChild(d);faces.push({d:d,n:ar>0?Math.atan2(-dx,dy):Math.atan2(dx,-dy)})}});
 span(D/2,FR);
 var g=document.createElement('div');g.style.cssText='position:absolute;left:0;top:0;width:'+w*1.9+'px;height:'+w*1.4+'px;transform:translate(-50%,-50%) translateZ('+(-D*1.2)+'px);background:radial-gradient(closest-side,rgba(139,92,246,.38),transparent)';m3.appendChild(g)}
mesh();addEventListener('resize',mesh);
/* scroll story */
var story=$('#home'),bg=$('#cwbg'),mq=$('#cwmq'),cs=0,mx=0,my=0,cmx=0,cmy=0,K;
function keys(){var mob=innerWidth<900;K=[{x:0,y:30,rx:0,ry:0,s:.5,o:0},{x:0,y:27,rx:8,ry:25,s:1,o:1},{x:mob?0:-24,y:mob?-18:0,rx:12,ry:205,s:1,o:1},{x:mob?0:24,y:mob?-18:0,rx:-12,ry:385,s:1,o:1},{x:0,y:-19,rx:0,ry:565,s:.95,o:1}];}
keys();addEventListener('resize',keys);
addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function tick(){
 var q=story.getBoundingClientRect(),h=q.height-innerHeight,p=cl(-q.top/h,0,1),t=Math.min(4,p*4.35);
 cs+=(t-cs)*.1;if(Math.abs(t-cs)<.0005)cs=t;
 sc.forEach(function(e,i){var d=cs-i,ad=Math.abs(d),o=cl(1-(ad-.2)*3.1,0,1),ex=Math.max(0,ad-.2)*(d<0?-1:1);
  e.style.opacity=o;e.style.visibility=o<.02?'hidden':'visible';e.style.filter='blur('+((1-o)*16)+'px)';
  e.style.transform='translateY('+(-ex*90)+'px)';e.classList.toggle('act',o>.5)});
 var i=Math.min(3,Math.floor(cs)),f=cs-i;f=f*f*(3-2*f);var a=K[i],c=K[i+1];
 function L(k){return a[k]+(c[k]-a[k])*f}
 cmx+=(mx-cmx)*.06;cmy+=(my-cmy)*.06;
 mk.style.opacity=L('o');
 mk.style.transform='translate('+L('x')+'vw,'+L('y')+'vh) scale('+L('s')+')';
 m3.style.transform='rotateX('+(L('rx')-cmy*18)+'deg) rotateY('+(L('ry')+cmx*26+performance.now()/1000*38)+'deg)';
 bg.style.opacity=(1-cl(cs,0,1)*.65);
 mq.style.opacity=cl(1-cs*2.4,0,1);
 var tm=performance.now()/1000;
 faces.forEach(function(f){var I=(Math.cos(f.n-tm*.9)+1)/2;I=I*I*(3-2*I);var H=262+Math.sin(f.n*2+tm)*10,S=78-I*46,L=5+I*66;f.d.style.background='linear-gradient(180deg,hsl('+H+' '+S+'% '+(L+10)+'%),hsl('+H+' '+S+'% '+(L*.55)+'%))'});
 requestAnimationFrame(tick)}
/* tilt on work cards */
$$('[data-t]').forEach(function(e){e.addEventListener('mousemove',function(ev){var q=e.getBoundingClientRect(),x=(ev.clientX-q.left)/q.width-.5,y=(ev.clientY-q.top)/q.height-.5;e.style.transform='perspective(900px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg) scale(1.02)'});e.addEventListener('mouseleave',function(){e.style.transform=''})});

function start(){tick()}
if(window.__cwReady)start();else document.addEventListener('cw:ready',start);
})();
