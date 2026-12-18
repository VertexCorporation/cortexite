
const bodies=[
['Çekirdek','M60 9Q72 9 84 21L99 36Q123 60 99 84L84 99Q60 123 36 99L21 84Q-3 60 21 36L36 21Q48 9 60 9Z'],
['Kıvrım','M15 46C15 24 27 17 47 17H91Q113 17 104 37L96 54Q93 61 100 70L108 82Q119 102 94 102H43Q15 102 15 74Z'],
['Piko','M39 22Q61 -7 82 22L108 70Q124 103 88 104H32Q-4 103 12 70Z'],
['Filiz','M18 65C18 39 31 26 55 22Q76 19 91 9Q105 1 105 21V62Q105 105 61 105Q18 105 18 65Z'],
['Kemer','M13 59C13 -4 107 -4 107 59V91Q107 111 89 105L68 97Q60 94 52 97L31 105Q13 111 13 91Z'],
['Bilet','M12 36Q12 19 30 19H90Q108 19 108 36V42C108 50 97 49 97 60C97 71 108 70 108 78V84Q108 101 90 101H30Q12 101 12 84V78C12 70 23 71 23 60C23 49 12 50 12 42Z'],
['Şimşek','M44 14Q48 8 59 8H89Q102 8 95 20L78 32H97Q121 32 107 55L64 107Q47 126 47 102L48 83H22Q4 83 13 66Z'],
['Küp','M15 46Q15 15 46 15H74Q105 15 105 46V74Q105 105 74 105H46Q15 105 15 74Z'],
['Dalga','M10 43Q10 29 25 24C49 15 57 33 82 19Q110 4 110 34V76Q110 92 94 97C70 106 62 87 38 101Q10 116 10 86Z'],
['Taç','M16 83L10 35Q8 16 25 25L38 32Q44 35 48 25Q60 -7 72 25Q76 35 82 32L95 25Q112 16 110 35L104 83Q102 104 80 104H40Q18 104 16 83Z']];
const presets=[[0,1,0,-10],[1,0,1,8],[2,3,0,-6],[0,0,0,10],[0,2,2,-8],[1,1,3,0],[4,0,0,4],[0,1,1,-12],[2,0,0,7],[0,4,0,-5]];
const paths=(d,w)=>'<path fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>';
const eyes=[paths('M48 50v10M72 50v10',7),paths('M48 55v.1M72 55v.1',8),paths('M42 57q6-11 12 0M66 57q6-11 12 0',4.5),paths('M42 53q6 9 12 0M66 53q6 9 12 0',4.5),paths('M48 50v10',7)+paths('M67 55h10',5)];
const mouths=['',paths('M52 72q8 9 16 0',4.2),paths('M54 74h12',4),'<ellipse cx="60" cy="75" rx="4" ry="5" fill="currentColor"/>',paths('M49 72q6 8 11 0q5 8 11 0',3.6)];
const glasses=['',paths('M58 55a10 10 0 1 1-20 0a10 10 0 1 1 20 0M82 55a10 10 0 1 1-20 0a10 10 0 1 1 20 0M58 54h4M34 52h4M82 52h4',3),paths('M41 46h13q4 0 4 4v10q0 4-4 4H41q-4 0-4-4V50q0-4 4-4M66 46h13q4 0 4 4v10q0 4-4 4H66q-4 0-4-4V50q0-4 4-4M58 53h4',3),'<path fill="currentColor" d="M34 47H86L83 58Q82 65 73 65Q64 65 63 57L62 52H58L57 57Q56 65 47 65Q38 65 37 58Z"/>'];
function avatar(v,light=false){let {b,e,m,g,a,c}=v,ink=c?'#24150f':light?'white':'#111',fill=c?'url(#citrus)':light?'#111':'#fff';
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 130 130"><g transform="rotate('+a+' 60 60)"><path d="'+bodies[b][1]+'" fill="'+fill+'"/><g color="'+ink+'" transform="translate(0 '+(b===6?-5:[2,9].includes(b)?5:0)+')"><g class="eyes">'+(g===3?'':eyes[e])+'</g>'+mouths[m]+glasses[g]+'</g></g></svg>'}
const letterPaths=[
'M79 27 Q79 9 60 9 H31 Q9 9 9 31 V69 Q9 91 31 91 H60 Q79 91 79 73',
'M182 92 V55 Q182 36 201 36 H209',
'M240 14 V69 Q240 92 260 92 M231 36 H256',
'M327 90 Q319 92 303 92 Q278 92 278 69 V58 Q278 36 300 36 H309 Q329 36 329 56 V64 H280',
'M349 36 L404 92 M404 36 L349 92'];
const ring=bodies[0][1];
const vector=(content,view)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" fill="currentColor" role="img" aria-label="Cortex">'+content+'</svg>';
const part=(i)=>'<path stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(i===0?17:15.5)+'" d="'+letterPaths[i]+'"/>';
const letters=letterPaths.map((_,i)=>part(i));
const raw='<path d="'+ring+'"/>';
const core='<g transform="translate(131 64) scale(.7) translate(-60 -60)"><path fill-rule="evenodd" d="'+ring+' M60 34 Q66 34 72 40 L80 48 Q92 60 80 72 L72 80 Q60 92 48 80 L40 72 Q28 60 40 48 L48 40 Q54 34 60 34Z"/></g>';
const word=vector(letters.join('')+core,'-2 -2 416 106');
function icon(light=false){return vector('<g fill="'+(light?'#111':'white')+'">'+raw+'</g><g color="'+(light?'white':'black')+'" transform="translate(-12 -9) scale(1.2)">'+eyes[0]+'</g>','0 0 120 120')}
const q=s=>document.querySelector(s);
document.querySelectorAll('.brand').forEach(el=>el.innerHTML=word);
const data=document.documentElement.lang==="en"?[["Let Cortex choose.", "Ask a question and Cortex will pick a model for the task. You can also choose a model yourself.", "Suggest a short opening line for my presentation.", "“When was the last time you needed AI somewhere you had no signal?”"], ["Keep going offline.", "Download a model before takeoff. Even in airplane mode, you can summarize your notes or draft a message.", "Shorten this note. “After we land, we will collect our bags and take the train to the city centre.”", "After landing, grab your bags and take the train downtown."], ["Say what’s on your mind.", "Ask a question out loud and hear the answer. Practice a foreign language at your own pace.", "Let’s practice ordering coffee in French.", "Bonjour ! Bienvenue au café. Qu’est-ce que vous souhaitez commander ?"]]:[['Seçimi Cortex’e bırak.','Sorunu yaz, Cortex uygun modeli seçsin. Aklında belirli bir model varsa doğrudan onu da seçebilirsin.','Sunumum için kısa bir açılış cümlesi önerir misin?','“İnternetin olmadığı bir yerde yapay zekâya en çok ne zaman ihtiyaç duydunuz?”'],['Bağlantı kesilse de devam et.','Uçağa binmeden bir model indir. Uçuş modunda bile notlarını özetleyebilir veya bir mesaj taslağı hazırlayabilirsin.','Bu notu kısalt. “İnişten sonra önce valizleri alacağız, sonra trenle merkeze gideceğiz.”','İnişten sonra valizleri alıp trenle merkeze geçeceğiz.'],['Aklındakini söyle.','Klavye kullanmadan soru sor, sesli yanıt al. Yabancı dil pratiği yaparken sohbeti kendi hızında sürdür.','İngilizce kahve siparişi vermeyi deneyelim.','Sure! Welcome to our café. What can I get for you today?']];
const options=[[0,1,0,-10],[1,3,1,8],[0,1,3,-9],[3,0,0,12],[4,4,0,-13]];
function init(sel,fn){const btns=[...document.querySelectorAll(sel+' button')];function select(i){btns.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));fn(i)}btns.forEach((b,i)=>b.onclick=()=>select(i));select(0);return select}
init('.tabs',i=>{const [h,d,a,b]=data[i];q('#head').textContent=h;q('#desc').textContent=d;q('#sample').innerHTML='<div class=example><div class=question>'+a+'</div><div class=answer>'+icon()+b+'</div></div>'});
let idx=0;
const change=init('.choices',i=>{idx=i;const [e,m,g,a]=options[i];q('#friend').innerHTML=avatar({b:0,e,m,g,a});q('#character').innerHTML=avatar({b:0,e,m,g,a},true)});
q('#friend').onclick=()=>change((idx+1)%5);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.addEventListener('pointermove',ev=>{q('#friend svg>g>g').style.translate=((ev.clientX/innerWidth-.5)*10)+'px '+((ev.clientY/innerHeight-.5)*8)+'px'});
const trigger=q('#langBtn'),panel=q('#languages'),toggle=q('#menu'),nav=q('nav');
function language(open){
  panel.hidden=!open;
  trigger.setAttribute('aria-expanded',String(open));
  if(open) menu(false);
}
function menu(open){
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  if(open) language(false);
}
trigger.onclick=()=>language(panel.hidden);
toggle.onclick=()=>menu(!nav.classList.contains('open'));
nav.onclick=()=>menu(false);
panel.onclick=e=>{
  const link=e.target.closest('a');
  if(link)try{localStorage.setItem('lang',link.hreflang)}catch{}
};
trigger.onkeydown=e=>{
  if(e.key==='ArrowDown'){
    e.preventDefault();language(true);
    panel.querySelector('[aria-current]').focus();
  }
};
panel.onkeydown=e=>{
  if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
  e.preventDefault();
  const links=[...panel.children],i=links.indexOf(document.activeElement);
  links[e.key==='Home'?0:e.key==='End'?links.length-1:(i+(e.key==='ArrowUp'?-1:1)+links.length)%links.length].focus();
};
for(const type of ['click','focusin'])document.addEventListener(type,e=>{
  if(!e.target.closest('.language'))language(false);
  if(!e.target.closest('nav,#menu'))menu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(!panel.hidden){language(false);trigger.focus()}
  if(nav.classList.contains('open')){menu(false);toggle.focus()}
});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const header=q('header');
function compact(){header.classList.toggle('past',scrollY>32)}
compact();window.addEventListener('scroll',compact,{passive:true});
if(!reduced.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(items=>{
   for(const item of items)if(item.isIntersecting){
     item.target.classList.add('seen'); observer.unobserve(item.target);
   }
 },{rootMargin:'0px 0px -5% 0px'});
 document.querySelectorAll('.split>div,.light .wrap>*,.faq>*,.download>*').forEach(el=>{
   el.classList.add('reveal');
   el.style.setProperty('--lag',Math.min([...el.parentElement.children].indexOf(el)*60,180)+'ms');
   observer.observe(el);
 });
}
document.querySelectorAll('details').forEach(detail=>{
 const summary=detail.querySelector('summary'),reply=document.createElement('div');
 reply.className='reply';reply.append(detail.querySelector('p'));detail.append(reply);
 let motion;
 summary.onclick=e=>{
   if(reduced.matches||!reply.animate)return;
   e.preventDefault();
   const expand=motion?motion.closing:!detail.open;
   const from=detail.open?reply.getBoundingClientRect().height:0;
   if(motion)motion.cancel();
   detail.open=true;
   motion=reply.animate([{height:from+'px',opacity:from?1:0},{height:expand?reply.scrollHeight+'px':'0px',opacity:expand?1:0}],{duration:340,easing:'cubic-bezier(.22,.8,.2,1)'});
   motion.closing=!expand;
   motion.onfinish=()=>{detail.open=expand;motion=null};
 };
});

// Independently fade the page and language menu scrollbars.
for (const surface of [document.documentElement, panel]) {
  const target=surface===panel ? panel : window;
  let timer;
  target.addEventListener('scroll',()=>{
    surface.classList.add('scrolling');
    clearTimeout(timer);
    timer=setTimeout(()=>surface.classList.remove('scrolling'),800);
  },{passive:true});
}
