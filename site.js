// Paste the new resume link here to enable the button on every page.
const resumeURL = "https://drive.google.com/file/d/1r6h-AT0qsThyc3mUCASnfAiDvf1jHX4j/view?usp=sharing";
const resume = document.querySelector('.resume');
if(resumeURL.trim()) resume.href = resumeURL;
else resume.setAttribute('aria-disabled','true');

const nav=document.querySelector('nav'),menu=document.querySelector('[aria-controls=nav]');
const themeButton=document.querySelector('.theme');
const html=document.documentElement;
function labelTheme(){
  const label=html.dataset.theme==='light'?'Switch to dark theme':'Switch to light theme';
  themeButton.setAttribute('aria-label',label);
  themeButton.title=label;
}
themeButton.onclick=()=>{
  html.dataset.theme=html.dataset.theme==='light'?'dark':'light';
  try{localStorage.setItem('mf-theme',html.dataset.theme)}catch{}
  labelTheme();
};
labelTheme();
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const canvas=document.querySelector('canvas');
function highlight(){
  let current='#projects';
  if(canvas){
    current='#home';
    for(const section of document.querySelectorAll('section,footer')){
      if(section.getBoundingClientRect().top<125)current='#'+section.id;
    }
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current='#contact';
  }
  for(const a of nav.children)a.classList.toggle('active',a.hash===current);
}
highlight();
addEventListener('scroll',highlight,{passive:true});

// Draw a sampled surface at the display resolution.
function landscape(){
 const ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight;
 const d=Math.min(devicePixelRatio,2),mobile=w<=760;
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);
 const left=mobile?-w*.18:w*.34,width=w-left;
 let seed=82;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<690;i++){
   const x=rand(),y=rand(),s=rand()**4*2+.45;
   ctx.fillStyle='rgba(91,157,255,'+rand()*x*.83+')';
   ctx.fillRect(left+x*width,h*y,s,s);
 }
 ctx.globalCompositeOperation='lighter';
 const {sin,cos,exp}=Math;
 for(let j=0;j<=115;j++){
   const z=j/115;
   const bright=.4+.6*cos(z*8)**2;
   ctx.fillStyle=z<.37?'#317bff':z<.62?'#398fff':'#295dff';
   for(let i=0;i<=245;i++){
     const x=i/245;
     const ridge=exp(-((x-.71+.19*z)**2)/.038);
     const y=.52+.37*z-.31*ridge*(1-z)+.112*sin(9*x+z*5.6)+.054*cos(15*x-z*4)-.16*x;
     const px=left+x*width,py=y*h;
     const size=(.78+z*1.65)*(mobile?.67:1);
     ctx.globalAlpha=Math.min(1,x*x*6)*bright*(.62+rand()*.36)*(1-z**7);
     ctx.fillRect(px,py,size,size);
     if(rand()<.004){
       ctx.fillRect(px-1,py-1,size+2,size+2);
       ctx.globalAlpha*=.16;ctx.fillRect(px-4,py-4,9,9);
     }
   }
 }
}
if(canvas)new ResizeObserver(landscape).observe(canvas);

// Project illustrations
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
document.querySelectorAll('.art').forEach(art=>{
 const k=Number(art.classList[1].slice(1)),hue=[218,353,166,260,210,200,38,10,274,186,246][k];
 art.style.setProperty('--h',hue);
 const tone='hsl('+hue+' 98% 62%)';
 const grid=repeat(34,i=>`<path d="M${i*42-660} 0l420 212m-420 0L${i*42-240} 0"/>`);
 let shape='';
 if(k===0){
   shape=repeat(3,i=>`<g transform="translate(280 ${136-i*34})">
   <path d="M-97 0v11q0 4 7 8l82 40q8 4 16 0l82-40q7-4 7-8V0" fill="url(#side)" stroke="#659fff"/>
   <path d="M-90 -6 -8 -46Q0 -50 8 -46L90 -6Q104 0 90 7L8 47Q0 51 -8 47L-90 7Q-104 0 -90 -6Z" fill="url(#glass)" stroke="#a3ddff" stroke-width="2"/>
   <path d="M-74 0 0 -36 74 0 0 36Z" fill="none" stroke="#8acfff" opacity=".45"/>
   <path d="M60 29l18-9" stroke="#cbfaff" stroke-width="3"/></g>`)+
   '<g transform="translate(280 68) scale(1 .58)" fill="none" stroke="white" stroke-width="4"><ellipse cy="-13" rx="22" ry="10"/><path d="M-22-13v27a22 10 0 0 0 44 0v-27M-22 0a22 10 0 0 0 44 0"/></g>';
 }else if(k===1){
   shape=repeat(2,j=>`<g transform="translate(${j?375:-45} ${j?131:60}) skewY(-14)" stroke="#ef2838" opacity=".52"><rect width="230" height="99" fill="#290812"/>${repeat(16,i=>`<path d="M${i*15+4} 7h7m-7 85h7" stroke-width="4"/>`)}${repeat(3,i=>`<rect x="${i*76+4}" y="15" width="70" height="69" rx="3" fill="url(#film)"/>`)}</g>`)+
   '<path fill="#a50714" d="M237 178V34h28v140zm58-144h28v144l-28-4z"/><path fill="#f61027" d="M237 34h28l58 144-29-4z"/>';
 }else if(k===3){
   shape=repeat(12,i=>{
     const x=280+Math.cos(i*Math.PI/6)*[154,116,96][i%3],y=106+Math.sin(i*Math.PI/6)*76;
     return `<path d="M280 106L${x} ${y}" stroke="${tone}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6" fill="white" stroke="${tone}" stroke-width="4"/>`;
   })+'<rect x="225" y="51" width="110" height="110" rx="28" fill="url(#glass)" stroke="white"/><path d="M280 63Q284 102 323 106Q284 110 280 149Q276 110 237 106Q276 102 280 63" fill="white"/>';
 }else{
   shape=illustration(k);
 }
 if(k===0){
  shape='<g fill="none" stroke="#67c5ff" stroke-width="2" class="stream"><path d="M0 160H95l56-55h260l55-55h105M0 123h71l57-56h245l76 76h120"/></g>'+shape;
 }
 if(k===3){
  shape+=repeat(2,i=>`<g transform="translate(${i?388:114} 73) rotate(${i?11:-11} 30 36)"><rect width="58" height="72" rx="7" fill="#ede6ff"/><path d="M11 17h26M11 28h36M11 39h34M11 50h23" stroke="#7941df" stroke-width="4"/></g>`);
 }
 art.insertAdjacentHTML('beforeend',`<svg aria-hidden="true" viewBox="0 0 560 212" preserveAspectRatio="xMidYMid meet" style="overflow:visible"><defs>
 <linearGradient id="glass" x2="1" y2="1"><stop stop-color="#b1e8ff"/><stop offset=".37" stop-color="${tone}"/><stop offset="1" stop-color="#142581"/></linearGradient>
 <linearGradient id="side"><stop stop-color="#2242c8"/><stop offset=".5" stop-color="#60cfff"/><stop offset=".51" stop-color="#1648de"/><stop offset="1" stop-color="#071452"/></linearGradient>
 <linearGradient id="film" x2="1" y2="1"><stop stop-color="#cc1022"/><stop offset="1" stop-color="#250307"/></linearGradient></defs>
 <g stroke="${tone}" opacity=".21">${k===0?grid:''}</g><g style="filter:drop-shadow(0 0 16px ${tone}66)">${shape}</g></svg>`.replaceAll('glass','glass'+k).replaceAll('side','side'+k).replaceAll('film','film'+k).replace(tone+'66','hsla('+hue+',95%,54%,.42)'));
});


// Each illustration uses the subject of its case study.
function illustration(k){
 const white='#eaf7ff',ink='#081832',mint='#57efce',gold='#ffbd51';
 const box=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const line=(d,c,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`;
 const text=(x,y,t,c=white,size=12)=>`<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI, sans-serif" font-weight="700" font-size="${size}">${t}</text>`;
 const profile=(x,y,c)=>dot(x,y,10,c)+line(`M${x-17} ${y+31}q17-32 34 0Z`,c,2,c);
 switch(k){
 case 2: // Customer segments
  return dot(285,111,80,'#0c4848')+dot(285,111,66,'#06232b')+
   '<circle cx="285" cy="111" r="73" stroke="#54f9c1" fill="none" stroke-width="14" stroke-dasharray="181 10 95 10 110 60"/>'+
   profile(257,103,'#338c91')+profile(313,103,'#338c91')+
   '<g transform="translate(285 90) scale(1.42)">'+profile(0,0,white)+'</g>'+
   box(98,74,116,56,ink)+text(111,94,'Subscribers',mint)+
   repeat(7,i=>box(112+13*i,118-[7,12,5,14,9,17,20][i],8,[7,12,5,14,9,17,20][i],mint,2))+
   box(350,107,116,65,white)+text(363,127,'Age groups',ink)+
   repeat(3,i=>box(364,135+9*i,[80,53,67][i],5,['#0a767a','#41b6aa','#67dfbc'][i],3));
 case 4:
  return repeat(17,i=>{
   const x=100+i*22,y=157-i*6+16*Math.cos(i*1.7),c=i%3?mint:'#ff685c';
   return line(`M${x} ${y-25}v50`,c,2)+box(x-6,y-14,12,28,c,2);
  });
 case 5: // Steel mill and training pass
  return repeat(3,i=>box(170+i*43,40+i*13,23,125,'#5e94bf',2)+box(170+i*43,49+i*13,23,6,'#ffbb56',0))+
    line('M108 178V97l60 28V97l60 28V97l60 28v53Z','#acdfff',2,'#194c77')+
    repeat(7,i=>box(119+i*23,140,14,20,'#ffce78',1))+
    '<g transform="rotate(8 353 108)">'+box(282,56,157,114,white,12)+box(282,56,157,29,'#2083df')+
    box(345,41,32,24,'#92b4ce',5)+profile(315,113,'#2271b4')+text(342,112,'TRAINEE',ink,15)+
    line('M344 124h70m-70 10h46','#7093af')+repeat(24,i=>box(300+i*5,149,1+i%3,12,ink,0))+'</g>';
 case 6: // Product performance
  return repeat(5,i=>{
   const x=143+i*60,y=150-[0,28,15,53,80][i];
   return box(x,y,42,185-y,gold,2)+line(`M${x} ${y}l15-10h42l-15 10Z`,'#ffe7a0',1,'#ffe7a0')+
     line(`M${x+42} ${y}l15-10V175l-15 10Z`,'#c46a22',1,'#c46a22');
  })+line('M146 110l77-46 57 18 120-57m-27-4 27 4-12 25',white,5);
 case 7: // Restaurant place setting
  return dot(280,106,89,'#fbe4d6')+dot(280,106,74,'#d8bca3')+dot(280,106,70,white)+
    dot(280,106,63,'#efa338')+dot(280,106,55,'#ffda6d')+
    repeat(8,i=>'<g transform="rotate('+i*45+' 280 106)">'+dot(280,68,10,'#d83b23')+dot(292,86,4,'#4e8626')+line('M280 106l24-57','#bf7326',2)+'</g>')+
    line('M157 35v34q0 18 13 18t13-18V35M170 35v144M400 178V35q-22 21-19 81h19',white,6)+
    line('M339 70c-36-48 45-70 45-29q0 17-28 45Z','#ff5339',3,'#ff5339')+dot(356,43,11,white);
 case 8: // Storefront
  return box(175,62,210,122,'#cbb6ff')+box(190,86,110,83,ink)+box(311,86,58,98,'#393475')+
   repeat(8,i=>line(`M${176+i*26} 35h26l${(i-3)*4} 41q-15 29-30 0Z`,i%2?white:'#9958ed',1,i%2?white:'#9958ed'))+
   line('M208 148l24-22 18 8 32-30m-17 0h17v17',mint,5)+
   box(347,130,60,57,gold)+line('M362 140v-10a15 15 0 0 1 30 0v10',white,5);
 case 9: // Retrieval from indexed text
  return repeat(3,i=>'<g transform="translate('+(155+24*i)+' '+(59-13*i)+')">'+box(0,0,119,132,['#198b94','#70ccce',white][i])+
    repeat(7,j=>box(14,19+j*14,j%3===2?59:89,6,j===3?'#03c6ab':'#648795',2))+'</g>')+
    dot(324,107,47,'#0a3445')+dot(324,107,40,mint)+dot(324,107,34,ink)+line('M355 142l36 36',mint,15)+
    line('M302 97h43m-43 11h33m-33 11h39',white,4);
 case 10: // Conversation and inference
  return box(135,37,223,79,white,20)+line('M152 108v25l38-25',white,2,white)+
    dot(168,75,17,'#815ce8')+text(163,81,'?',white,19)+line('M201 68h126M201 84h88','#8872c6',7)+
    box(238,99,186,76,'#734bef',21)+line('M408 165v26l-32-26','#734bef',2,'#734bef')+
    repeat(3,i=>dot(280+i*23,137,6,white))+line('M375 114l-17 25h15l-6 20 23-30h-17Z',gold,2,gold);
 }
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
for(const preview of document.querySelectorAll('.certificate-preview')){
 const viewer=preview.closest('section').querySelector('dialog');
 preview.onclick=()=>viewer.showModal();
 viewer.onclick=()=>viewer.close();
}
const reveal=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  const el=entry.target;
  reveal.unobserve(el);
  if(reduced.matches || entry.boundingClientRect.top<50)continue;
  const layers=el.querySelectorAll(':scope > .art,:scope > .copy > :not(h3),:scope > h3,:scope > ul > li,:scope > p,:scope > .credential-copy > :not(a),:scope > .certificate-preview,:scope > .address,:scope > .bottom');
  const offset=el.matches('article:nth-child(even)') && innerWidth>760 ? 115 : 0;
  (layers.length?layers:[el]).forEach((layer,index)=>{
    layer.animate([{opacity:0,translate:'0 32px'},{opacity:1,translate:'0 0'}],
      {duration:610,delay:offset+index*(layer.matches('li')?48:105),fill:'backwards',easing:'cubic-bezier(.2,.72,.2,1)'});
  });
 }
},{rootMargin:'0px 0px -24px'});
document.querySelectorAll('article,.bio,.intro,.panel,footer .wrap,.detail ol,figure,.skill-group,section>h2,.detail h3,section>small').forEach(el=>reveal.observe(el));
if(canvas){
 const hero=canvas.parentElement;
 hero.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return;
  const bounds=hero.getBoundingClientRect();
  canvas.style.translate=((e.clientX/bounds.width-.5)*22)+'px '+(((e.clientY-bounds.top)/bounds.height-.5)*22)+'px';
 });
 hero.addEventListener('pointerleave',()=>canvas.style.translate='');
}


