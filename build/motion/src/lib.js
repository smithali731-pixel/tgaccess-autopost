// Deterministic motion engine: everything is a pure function of t, so frames can be filmed one by one.
const C={navy:'#0B1136',ink:'#0F1B4D',blue:'#3D8BFF',vio:'#5B5CF6',pur:'#8B3DF0',yel:'#FFD34D',org:'#F5A300',pink:'#FF5C9E',cor:'#FF7A59',teal:'#19C8B4',grn:'#22C55E',red:'#F43F5E',lav:'#EEF0FF',wht:'#fff'};
const TH={
 brand:['linear-gradient(150deg,#3D8BFF,#5B5CF6 50%,#8B3DF0)','#fff','#FFD34D','rgba(255,255,255,.13)'],
 navy:['linear-gradient(170deg,#101a55,#0B1136 60%,#1b0f4f)','#fff','#FFD34D','rgba(110,120,255,.16)'],
 light:['linear-gradient(160deg,#F6F7FF,#E4E8FF)','#0F1B4D','#6A45F2','rgba(91,92,246,.10)'],
 yel:['linear-gradient(160deg,#FFE27A,#FFC02E)','#17104F','#6A2BE0','rgba(255,255,255,.35)'],
 pink:['linear-gradient(150deg,#FF7AAE,#E8408F 55%,#9B3DF0)','#fff','#FFE27A','rgba(255,255,255,.15)'],
 teal:['linear-gradient(150deg,#22D3BE,#0E9FB8 55%,#3D6BFF)','#fff','#FFE88A','rgba(255,255,255,.15)'],
 cor:['linear-gradient(150deg,#FFA36B,#FF6B5E 55%,#E8408F)','#fff','#FFF0A8','rgba(255,255,255,.16)'],
 night:['linear-gradient(180deg,#0a0d33,#1e1a63 60%,#3b2a8f)','#fff','#FFD34D','rgba(150,140,255,.12)']};
gsap.ticker.lagSmoothing(0);
const root=document.getElementById('root'),tl=gsap.timeline({paused:true}),SFX=[],floats=[],bursts=[],hooks=[];
let uid=0,DUR=14,LOOP=0;const K=s=>{if(!LOOP)return s;const w=2*Math.PI/LOOP;return Math.max(1,Math.round(s/w))*w};
const sfx=(t,k,v=1)=>SFX.push({t:+t.toFixed(3),k,v});
const rnd=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const H=(html)=>{const d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild};
const icons=window.ICONS||{};
const ic=(n,s=60,c='currentColor',w=2.2)=>icons[n].replace(/width="24"/,`width="${s}"`).replace(/height="24"/,`height="${s}"`).replace('stroke-width="2"',`stroke-width="${w}"`).replace('stroke="currentColor"',`stroke="${c}"`);

function scene(t0,t1,theme,tr='circle',ox=540,oy=1100){
  const T=TH[theme],s=H(`<div class="scene" style="background:${T[0]};color:${T[1]};--acc:${T[2]}"></div>`);
  s.T=T;s.t0=t0;s.t1=t1;root.appendChild(s);
  // drifting background shapes
  for(let i=0;i<9;i++){const k=uid++,z=70+rnd(k)*230,x=rnd(k+.3)*1080,y=rnd(k+.6)*1920,sh=i%3;
    const e=H(`<div style="position:absolute;left:${x-z/2}px;top:${y-z/2}px;width:${z}px;height:${z}px;${sh==0?`border-radius:50%;background:${T[3]}`:sh==1?`border-radius:50%;border:${10+z/14}px solid ${T[3]}`:`border-radius:${z*.26}px;background:${T[3]}`}"></div>`);
    s.appendChild(e);floats.push([e,26+rnd(k)*40,.35+rnd(k+.1)*.5,rnd(k+.2)*6.28,sh==2?18:0,1])}
  if(t0>0){tl.set(s,{visibility:'visible'},t0);const d=.55;sfx(t0-.05,'whoosh');
    if(tr=='circle')tl.fromTo(s,{clipPath:`circle(0px at ${ox}px ${oy}px)`},{clipPath:`circle(2250px at ${ox}px ${oy}px)`,duration:d+.1,ease:'power2.in'},t0);
    if(tr=='up')tl.fromTo(s,{y:1920},{y:0,duration:d,ease:'expo.out'},t0);
    if(tr=='left')tl.fromTo(s,{x:1080,skewX:-8},{x:0,skewX:0,duration:d,ease:'expo.out'},t0);
    if(tr=='diag')tl.fromTo(s,{clipPath:'polygon(0% 100%,0% 100%,0% 100%)'},{clipPath:'polygon(0% -110%,0% 100%,210% 100%)',duration:d,ease:'power2.inOut'},t0);
    if(tr=='bars'){[C.yel,C.pink,C.blue].forEach((c,i)=>{const b=H(`<div style="position:absolute;inset:-10px;background:${c};visibility:hidden"></div>`);root.insertBefore(b,s);
        tl.set(b,{visibility:'visible'},t0-.24+i*.07).fromTo(b,{yPercent:101},{yPercent:0,duration:.34,ease:'power3.out'},t0-.24+i*.07).set(b,{visibility:'hidden'},t0+.5)});
        tl.fromTo(s,{y:1920},{y:0,duration:.4,ease:'power3.out'},t0-.02)}
  } else s.style.visibility='visible';
  if(t1<DUR)tl.set(s,{visibility:'hidden'},t1+.75);
  return s}

function at(s,html,x,y,w,h,z=1){const e=H(`<div style="position:absolute;left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;z-index:${z}">${html}</div>`);s.appendChild(e);return e}
function flo(e,a=14,sp=1.4,ph=0,rot=0){const inner=H('<div style="width:100%;height:100%"></div>');while(e.firstChild)inner.appendChild(e.firstChild);e.appendChild(inner);floats.push([inner,a,sp,ph,rot,0]);return e}
function pop(e,t,o={}){tl.fromTo(e,{scale:0,rotation:o.r??-14,opacity:0},{scale:1,rotation:0,opacity:1,duration:o.d??.55,ease:'back.out(2.2)'},t);if(o.s!==0)sfx(t,o.s||'pop',o.v??.8);return e}
function fly(e,t,fx,fy,o={}){tl.fromTo(e,{x:fx,y:fy,opacity:0,rotation:o.r??0},{x:0,y:0,opacity:1,rotation:0,duration:o.d??.6,ease:o.e||'back.out(1.4)'},t);if(o.s!==0)sfx(t,o.s||'swish',.6);return e}
function out(e,t,o={}){tl.to(e,{scale:0,opacity:0,duration:.3,ease:'back.in(2)',...o},t);return e}
function head(s,text,o={}){
  const y=o.y??430,z=o.size??112,t=o.t??s.t0+.25,al=o.al||'center';let acc=false;
  const words=text.split(/(\s+|\|)/).filter(w=>w.trim()||w=='|').map(w=>{if(w=='|')return'</div><div class="ln">';let a=acc;if(w.startsWith('*')){a=acc=true;w=w.slice(1)}if(w.endsWith('*')){acc=false;w=w.slice(0,-1)}
    return`<span class="w" style="${a?'color:var(--acc)':''}">${w}</span>`}).join(' ');
  const e=H(`<div class="head" style="top:${y}px;font-size:${z}px;text-align:${al};z-index:20;${o.css||''}"><div class="ln">${words}</div></div>`);s.appendChild(e);
  const mw=Math.max(...[...e.querySelectorAll('.ln')].map(l=>l.scrollWidth));if(mw>940)e.style.fontSize=Math.floor(z*940/mw)+'px';
  const ws=e.querySelectorAll('.w'),st=o.st??.09;
  tl.fromTo(ws,{y:90,scale:.4,rotation:i=>i%2?9:-9,opacity:0},{y:0,scale:1,rotation:0,opacity:1,duration:.5,ease:'back.out(2)',stagger:st},t);
  ws.forEach((_,i)=>i%2==0&&sfx(t+i*st,'tick',.5));return e}
function sub(s,text,y,t,o={}){const e=H(`<div class="head" style="top:${y}px;font-size:${o.size||44}px;font-weight:600;line-height:1.35;letter-spacing:0;z-index:20;${o.css||''}"><div>${text}</div></div>`);s.appendChild(e);
  tl.fromTo(e.firstChild,{y:40,opacity:0},{y:0,opacity:1,duration:.5,ease:'power3.out'},t);return e}
function pill(s,html,x,y,t,o={}){const w=o.w||620,h=o.h||104,e=at(s,`<div class="pill" style="background:${o.bg||'#fff'};color:${o.c||C.ink};font-size:${o.size||42}px">${html}</div>`,x,y,w,h,o.z||10);
  if(o.from!==undefined)fly(e,t,o.from,o.fy||0,{s:o.s});else pop(e,t,{r:o.r??-6,s:o.s});return e}
const burst=(t,x,y,n=70,p=1)=>{bursts.push({t,x,y,n,p,k:bursts.length*97+5});sfx(t,'sparkle')};
function count(e,a,b,t,d,f=v=>Math.round(v)){const o={v:a};hooks.push(T=>{const p=Math.min(1,Math.max(0,(T-t)/d)),q=1-Math.pow(1-p,3);e.textContent=f(a+(b-a)*q)})}
function type(e,txt,t,cps=16){hooks.push(T=>{const n=Math.max(0,Math.min(txt.length,Math.floor((T-t)*cps)));e.textContent=txt.slice(0,n)||'\u00a0'});for(let i=0;i<txt.length;i++)sfx(t+(i+1)/cps,'key',.5)}
function shake(e,t,n=6,a=10){for(let i=0;i<n;i++)tl.to(e,{rotation:(i%2?-a:a)*(1-i/n),duration:.07},t+i*.07);tl.to(e,{rotation:0,duration:.07},t+n*.07)}
function pulse(e,t,k=1.12){tl.to(e,{scale:k,duration:.12,ease:'power2.out'},t).to(e,{scale:1,duration:.35,ease:'elastic.out(1,.4)'},t+.12)}

/* ---------- drawings ---------- */
const g=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const svg=(vb,b,st='')=>`<svg viewBox="${vb}" width="100%" height="100%" style="overflow:visible;display:block;${st}">${b}</svg>`;
function robot(o={}){const i='r'+uid++;return svg('0 0 400 470',`<defs>${g(i+'b','#ffffff','#cfd8ff')}${g(i+'f','#1b2372','#0b1136')}${g(i+'p','#5aa0ff','#8B3DF0',0)}${g(i+'y','#FFE27A','#F5A300')}</defs>
 <ellipse cx="200" cy="458" rx="120" ry="16" fill="#0b1136" opacity=".22"/>
 <g class="bot"><g class="armL"><path d="M92 300 Q40 330 46 385" stroke="url(#${i}p)" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="46" cy="390" r="25" fill="url(#${i}b)"/></g>
 <g class="armR"><path d="M308 300 Q360 330 354 385" stroke="url(#${i}p)" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="354" cy="390" r="25" fill="url(#${i}b)"/></g>
 <rect x="135" y="400" width="48" height="52" rx="20" fill="#6d6ff7"/><rect x="217" y="400" width="48" height="52" rx="20" fill="#6d6ff7"/>
 <rect x="88" y="262" width="224" height="164" rx="62" fill="url(#${i}b)"/><circle cx="200" cy="344" r="42" fill="url(#${i}p)"/><path d="M178 346 L226 322 L212 368 L201 352 Z" fill="#fff"/><path d="M201 352 L226 322 L207 361Z" fill="#c4d0ff"/>
 <g class="hd"><line x1="200" y1="62" x2="200" y2="24" stroke="#aab6f5" stroke-width="10"/><circle class="ant" cx="200" cy="20" r="18" fill="url(#${i}y)"/>
 <rect x="30" y="128" width="34" height="74" rx="16" fill="url(#${i}p)"/><rect x="336" y="128" width="34" height="74" rx="16" fill="url(#${i}p)"/>
 <rect x="50" y="58" width="300" height="214" rx="84" fill="url(#${i}b)"/><rect x="80" y="90" width="240" height="150" rx="58" fill="url(#${i}f)"/>
 <g class="eyes"><rect class="eye" x="126" y="132" width="34" height="50" rx="17" fill="#7CF3FF"/><rect class="eye" x="240" y="132" width="34" height="50" rx="17" fill="#7CF3FF"/></g>
 <g class="zz" style="display:none"><path d="M122 160q21 18 42 0M236 160q21 18 42 0" stroke="#7CF3FF" stroke-width="9" fill="none" stroke-linecap="round"/></g>
 <path class="mouth" d="${o.sad?'M176 214 Q200 194 224 214':'M172 200 Q200 228 228 200'}" stroke="#7CF3FF" stroke-width="9" fill="none" stroke-linecap="round"/>
 <circle cx="106" cy="198" r="13" fill="${C.pink}" opacity=".75"/><circle cx="294" cy="198" r="13" fill="${C.pink}" opacity=".75"/></g></g>`)}
function bot(s,x,y,h,t,o={}){const e=at(s,robot(o),x,y,h*.85,h,o.z||8);flo(e,10,2.2,o.ph||0);
  if(t===0)tl.fromTo(e,{scale:.9},{scale:1,duration:.5,ease:'back.out(3)'},0);else if(t!==null)fly(e,t,o.fx??0,o.fy??900,{s:'boing'});
  const eyes=e.querySelector('.eyes');hooks.push(T=>{const m=(T+1.2+(o.ph||0))%(LOOP?LOOP/3:2.7);eyes.setAttribute('transform',`translate(${Math.sin(T*K(1.1)+(o.ph||0))*6} ${m<.14?157*(1-.12):0}) scale(1 ${m<.14?.12:1})`)});
  e.arm=(w,a,T,d=.4)=>tl.to(e.querySelector('.arm'+w),{rotation:a,svgOrigin:w=='L'?'92 300':'308 300',duration:d,ease:'back.out(2)'},T);
  e.wave=(T,n=5)=>{e.arm('R',-125,T);for(let i=0;i<n;i++)tl.to(e.querySelector('.armR'),{rotation:i%2?-125:-155,svgOrigin:'308 300',duration:.18,ease:'sine.inOut'},T+.4+i*.18)};
  e.hop=(T,a=-90)=>{tl.to(e,{y:a,duration:.22,ease:'power2.out'},T).to(e,{y:0,duration:.4,ease:'bounce.out'},T+.22);sfx(T,'boing',.7)};
  e.mouth=(d,T)=>tl.set(e.querySelector('.mouth'),{attr:{d}},T);return e}
const SMILE='M166 196 Q200 238 234 196 Z',SAD='M176 214 Q200 194 224 214',OOO='M190 208 a12 14 0 1 0 22 0 a12 14 0 1 0 -22 0';
const SK=['#F7C9A5','#D99A6C','#8D5A3B','#FFDFC4','#B97A50','#F2B98B'],HR=['#2B1B12','#5A3420','#111827','#C98A3A','#7A2E1D','#3B2A6B'],SH=[C.blue,C.pink,C.teal,C.org,C.pur,C.cor];
function ava(i,ring='#fff'){const k=i%6,q=Math.floor(rnd(i+3)*3),id='a'+uid++;return svg('0 0 100 100',`<defs><clipPath id="${id}"><circle cx="50" cy="50" r="46"/></clipPath></defs><circle cx="50" cy="50" r="50" fill="${ring}"/><g clip-path="url(#${id})"><rect width="100" height="100" fill="${['#DDE6FF','#FFE3EE','#D8FBF4','#FFF1C9','#EADFFF','#FFE4D9'][k]}"/>
 ${q==1?`<ellipse cx="50" cy="52" rx="29" ry="34" fill="${HR[(k+2)%6]}"/>`:''}<ellipse cx="50" cy="98" rx="35" ry="26" fill="${SH[(k+1)%6]}"/><rect x="42" y="60" width="16" height="18" rx="7" fill="${SK[k]}"/><circle cx="50" cy="48" r="21" fill="${SK[k]}"/>
 <path d="${q==0?'M28 46 Q28 22 50 22 Q72 22 72 46 Q62 34 50 35 Q38 34 28 46Z':q==1?'M28 48 Q26 20 50 20 Q74 20 72 48 Q66 32 46 32 Q34 36 28 48Z':'M29 42 Q30 24 52 23 Q74 26 71 44 L64 34 Q46 38 29 42Z'}" fill="${HR[(k+2)%6]}"/>
 <circle cx="42" cy="49" r="2.8" fill="#1b1b3a"/><circle cx="58" cy="49" r="2.8" fill="#1b1b3a"/><path d="M43 57 Q50 64 57 57" stroke="#1b1b3a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`)}
function coin(sym='$',a='#FFE27A',b='#F5A300',tc='#8a5200'){const i='c'+uid++;return svg('0 0 100 100',`<defs>${g(i,a,b)}</defs><circle cx="50" cy="54" r="46" fill="${b}"/><circle cx="50" cy="48" r="46" fill="url(#${i})"/><circle cx="50" cy="48" r="36" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4"/><text x="50" y="66" font-size="50" font-weight="800" text-anchor="middle" fill="${tc}" font-family="Poppins">${sym}</text><path d="M22 34 Q32 16 50 14" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`)}
const plane=()=>svg('80 90 360 340',`<g fill="#FFD34D"><rect x="70" y="330" width="78" height="16" rx="8" transform="rotate(-32 109 338)"/><rect x="96" y="380" width="54" height="16" rx="8" transform="rotate(-32 123 388)" opacity=".75"/></g><polygon points="408,118 112,250 238,300" fill="#fff"/><polygon points="408,118 238,300 296,404" fill="#C6D3FF"/><polygon points="238,300 258,338 296,404" fill="#8FA3F5"/>`);
function phone(inner,name='My VIP Bot'){return `<div class="phone"><div class="pin"><div class="ph"><div class="pa">${ic('bot',44,'#fff')}</div><div><b>${name}</b><i>bot</i></div></div><div class="pb">${inner}</div></div></div>`}
const msg=(t,me=0,x='')=>`<div class="m ${me?'me':''}" style="${x}">${t}</div>`,btn=(t,x='')=>`<div class="b" style="${x}">${t}</div>`;
function msgs(e,times){[...e.querySelectorAll('.pb>*')].forEach((m,i)=>{const t=times[i];if(t==null)return;const me=m.classList.contains('me');tl.fromTo(m,{scale:.3,opacity:0,y:50,transformOrigin:me?'100% 100%':'0% 100%'},{scale:1,opacity:1,y:0,duration:.42,ease:'back.out(1.9)'},t);sfx(t,me?'send':'msg',.8)})}
function tap(s,x,y,t){const r=at(s,'<div style="width:100%;height:100%;border-radius:50%;border:12px solid #fff;background:rgba(255,255,255,.35)"></div>',x,y,130,130,60);tl.fromTo(r,{scale:0,opacity:1},{scale:1.5,opacity:0,duration:.5,ease:'power2.out'},t).set(r,{opacity:0},0);sfx(t,'tap')}
const card=(html,x='')=>`<div class="card" style="${x}">${html}</div>`;
const lock=(c='#FFD34D')=>svg('0 0 200 240',`<path class="shk" d="M50 110 V74 a50 50 0 0 1 100 0 V110" stroke="#AEB9EE" stroke-width="26" fill="none" stroke-linecap="round"/><rect x="16" y="102" width="168" height="130" rx="34" fill="${c}"/><rect x="16" y="102" width="168" height="40" rx="26" fill="#fff" opacity=".28"/><circle cx="100" cy="158" r="17" fill="#17104F"/><path d="M92 160h16l6 40h-28z" fill="#17104F"/>`);
const bell=()=>svg('0 0 200 220',`<circle cx="100" cy="186" r="22" fill="#F5A300"/><path d="M100 14 a18 18 0 0 1 18 18 q44 14 44 70 q0 44 24 66 H14 q24-22 24-66 q0-56 44-70 a18 18 0 0 1 18-18Z" fill="#FFD34D"/><path d="M62 96 q4-36 30-44" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".8"/><rect x="8" y="158" width="184" height="22" rx="11" fill="#F5A300"/>`);
const mega=()=>svg('0 0 300 260',`<path d="M60 150 l22 84 q4 14 20 10 l12-4 q12-4 8-18 l-20-74z" fill="#5B2BD0"/><path d="M40 88 H130 L250 24 V212 L130 152 H40 a32 32 0 0 1 0-64Z" fill="#fff"/><path d="M130 88 L250 24 V212 L130 152Z" fill="#FFD34D"/><ellipse cx="250" cy="118" rx="24" ry="95" fill="#F5A300"/><ellipse cx="250" cy="118" rx="12" ry="60" fill="#8a4b00"/>`);
const crown=()=>svg('0 0 240 180',`<path d="M20 50 L70 96 L120 18 L170 96 L220 50 L202 150 H38Z" fill="#FFD34D"/><rect x="36" y="142" width="168" height="28" rx="12" fill="#F5A300"/><circle cx="20" cy="46" r="15" fill="#FF5C9E"/><circle cx="120" cy="16" r="16" fill="#3DE0FF"/><circle cx="220" cy="46" r="15" fill="#FF5C9E"/><circle cx="120" cy="116" r="13" fill="#fff" opacity=".85"/>`);
const giftB=()=>svg('0 0 300 300',`<rect x="36" y="120" width="228" height="164" rx="22" fill="#FF5C9E"/><rect x="126" y="120" width="48" height="164" fill="#FFD34D"/><g class="lid"><rect x="20" y="78" width="260" height="62" rx="18" fill="#FF7AB1"/><rect x="126" y="78" width="48" height="62" fill="#FFE27A"/><path d="M150 78 Q92 2 70 42 Q62 72 150 78Q238 72 230 42 Q208 2 150 78Z" fill="#FFD34D" stroke="#F5A300" stroke-width="7"/></g>`);
const server=()=>svg('0 0 240 300',[0,1,2].map(i=>`<g class="srv"><rect x="10" y="${10+i*96}" width="220" height="84" rx="18" fill="#3a4486"/><rect x="10" y="${10+i*96}" width="220" height="26" rx="14" fill="#5561ae"/><circle cx="46" cy="${62+i*96}" r="9" fill="#22C55E"/><circle cx="76" cy="${62+i*96}" r="9" fill="#FFD34D"/><rect x="110" y="${56+i*96}" width="96" height="12" rx="6" fill="#8b97e6"/></g>`).join(''));
const wallet=()=>svg('0 0 300 240',`<rect x="44" y="8" width="200" height="90" rx="16" fill="#22C55E"/><rect x="60" y="24" width="168" height="60" rx="10" fill="#86EFAC"/><rect x="14" y="52" width="272" height="178" rx="34" fill="#6A3DF0"/><rect x="14" y="52" width="272" height="56" rx="30" fill="#8d6bff"/><rect x="190" y="116" width="110" height="60" rx="26" fill="#FFD34D"/><circle cx="222" cy="146" r="14" fill="#8a5200"/>`);
const clock=()=>svg('0 0 300 300',`<circle cx="150" cy="150" r="142" fill="#5B5CF6"/><circle cx="150" cy="150" r="120" fill="#fff"/>${[...Array(12)].map((_,i)=>`<rect x="146" y="40" width="8" height="${i%3?14:26}" rx="4" fill="#0F1B4D" transform="rotate(${i*30} 150 150)"/>`).join('')}<rect class="hh" x="144" y="88" width="12" height="70" rx="6" fill="#0F1B4D"/><rect class="mh" x="146" y="56" width="8" height="100" rx="4" fill="#F43F5E"/><circle cx="150" cy="150" r="12" fill="#FFD34D"/>`);
const moon=()=>svg('0 0 200 200',`<circle cx="100" cy="100" r="92" fill="#FFE9A8"/><circle cx="66" cy="74" r="18" fill="#F3CF72"/><circle cx="128" cy="122" r="25" fill="#F3CF72"/><circle cx="120" cy="54" r="11" fill="#F3CF72"/>`);
const cloud=(c='#fff')=>svg('0 0 300 150',`<path d="M60 140 a46 46 0 0 1 2-92 a72 72 0 0 1 132-14 a54 54 0 0 1 48 106Z" fill="${c}"/>`);
const rocket=()=>svg('0 0 200 340',`<g class="fl"><path d="M70 250 Q100 350 130 250Z" fill="#FF7A59"/><path d="M82 250 Q100 312 118 250Z" fill="#FFE27A"/></g><path d="M52 170 L12 232 L56 226Z M148 170 L188 232 L144 226Z" fill="#F43F5E"/><path d="M100 8 Q164 84 146 250 H54 Q36 84 100 8Z" fill="#fff"/><path d="M100 8 Q131 45 141 98 H59 Q69 45 100 8Z" fill="#F43F5E"/><circle cx="100" cy="142" r="27" fill="#5B5CF6"/><circle cx="100" cy="142" r="17" fill="#9be7ff"/>`);
const keyS=()=>svg('0 0 340 150',`<circle cx="75" cy="75" r="62" fill="#FFD34D"/><circle cx="75" cy="75" r="26" fill="#17104F" opacity=".85"/><rect x="130" y="58" width="196" height="34" rx="14" fill="#F5A300"/><rect x="244" y="80" width="26" height="48" rx="9" fill="#F5A300"/><rect x="292" y="80" width="26" height="36" rx="9" fill="#F5A300"/>`);
function cal(n,l='days left'){return `<div class="cal"><div class="ct"></div><div class="cn">${n}</div><div class="cl">${l}</div></div>`}

/* ---------- closing card ---------- */
function end(t,line,theme='brand',cta='Start free'){
  const s=scene(t,DUR,theme,'circle',540,820),lg=at(s,`<div style="width:100%;height:100%;filter:drop-shadow(0 26px 40px rgba(10,5,60,.35))">${LOGO}</div>`,540,650,280,280,9);
  tl.fromTo(lg,{x:-900,y:700,rotation:-50,scale:.4},{x:0,y:0,rotation:0,scale:1,duration:.75,ease:'back.out(1.3)'},t+.2);sfx(t+.25,'swish');burst(t+.8,540,650,80,1.1);sfx(t+.8,'chime');
  const nm=H(`<div class="head" style="top:830px;font-size:104px"><div><span style="color:var(--acc)">TG</span> Access</div></div>`);s.appendChild(nm);tl.fromTo(nm.firstChild,{scale:.5,opacity:0},{scale:1,opacity:1,duration:.5,ease:'back.out(2)'},t+.7);
  sub(s,line,985,t+.95,{size:46});
  const b=at(s,`<div class="cta">${cta} ${ic('arrow-right',52,'#17104F',3)}</div>`,540,1210,520,136,9);pop(b,t+1.15,{r:0});pulse(b,t+2);
  const u=H(`<div class="head" style="top:1318px;font-size:52px;font-weight:700"><div>tgaccess.net</div></div>`);s.appendChild(u);tl.fromTo(u.firstChild,{opacity:0,y:30},{opacity:1,y:0,duration:.4},t+1.3);return s}

/* ---------- player ---------- */
const cv=document.getElementById('fx'),cx=cv.getContext('2d'),PAL=['#FFD34D','#FF5C9E','#3DE0FF','#fff','#22C55E','#FF7A59','#A78BFA'];
window.seek=T=>{tl.seek(T,false);
  for(const[e,a,sp0,ph,r,b]of floats){const sp=K(sp0);const y=Math.sin(T*sp+ph)*a,x=b?Math.cos(T*K(sp0*.7)+ph)*a:0;e.style.transform=`translate(${x}px,${y}px) rotate(${r?Math.sin(T*K(sp0*.8)+ph)*r:0}deg)`}
  for(const h of hooks)h(T);
  cx.clearRect(0,0,1080,1920);
  for(const b of bursts){const q=T-b.t;if(q<0||q>1.9)continue;for(let i=0;i<b.n;i++){const k=b.k+i*3.7,an=rnd(k)*6.283,v=(500+rnd(k+1)*1050)*b.p,dr=(1-Math.exp(-2.6*q))/2.6,x=b.x+Math.cos(an)*v*dr,y=b.y+Math.sin(an)*v*dr-160*dr+430*q*q,z=11+rnd(k+2)*17;
    cx.save();cx.globalAlpha=Math.min(1,(1.9-q)*2);cx.translate(x,y);cx.rotate(q*(rnd(k+3)-.5)*14);cx.fillStyle=PAL[i%7];if(i%3==0){cx.beginPath();cx.arc(0,0,z*.5,0,7);cx.fill()}else{cx.scale(1,Math.cos(q*9+k));cx.fillRect(-z/2,-z*.32,z,z*.64)}cx.restore()}}
};
