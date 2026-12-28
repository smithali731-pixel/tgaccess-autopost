const V={};
/* 1 */V.meet=()=>{
 const a=scene(0,3.4,'brand');head(a,'Meet your new|*channel manager*',{y:330,size:108,t:.05});
 const b=bot(a,540,1120,760,0);b.wave(.5,7);b.mouth(SMILE,.4);sfx(.1,'boing');
 const c=scene(3.4,10,'light','bars');
 head(c,'You stay|*in control*',{y:230,size:112});const rows=[['bot','Your bot',C.blue,'You keep the bot you already own'],['megaphone','Your channel',C.pink,'Your members, your rules'],['wallet','Your money',C.org,'Paid into your own accounts']];
 rows.forEach(([i,t,col,d],k)=>{const y=700+k*325,tm=3.75+k*1.35,e=at(c,`<div class="card" style="flex-direction:row;justify-content:flex-start;gap:38px;padding:0 46px;text-align:left"><div style="flex:none;width:168px;height:168px;border-radius:48px;background:${col};display:flex;align-items:center;justify-content:center">${ic(i,96,'#fff')}</div><div><div style="font-size:74px;font-weight:800;letter-spacing:-2px">${t}</div><div style="font-size:35px;font-weight:600;color:#5a649b;margin-top:8px">${d}</div></div></div>`,540,y,920,280);
  fly(e,tm,k%2?1100:-1100,0,{r:k%2?14:-14,s:'swish'});shake(e.querySelector('svg').parentNode,tm+.55,6,14);sfx(tm+.4,'pop');flo(e,8,1.5,k)});
 const b2=bot(c,860,1660,380,8.1,{fy:600});b2.wave(8.5,4);
 end(10.2,'Paid subscriptions for your<br>Telegram channel')};
/* 2 */V.byhand=()=>{
 const a=scene(0,5.2,'cor');head(a,'Still doing this|*by hand?*',{y:270,size:116,t:.05});
 const b=bot(a,540,1330,560,0,{sad:1});for(let i=0;i<10;i++)tl.to(b,{rotation:i%2?3:-3,duration:.12},1.6+i*.13);
 const q=['Did you get my payment?','Where is my link?','Add me please!','Is my plan active?','I paid yesterday...','Can I renew?','Hello??','Who do I pay?'];
 q.forEach((t,i)=>{const x=[300,770,280,790,330,740,250,820][i],y=[640,730,840,930,1690,1600,1080,1180][i],e=at(a,`<div class="m" style="max-width:none;white-space:nowrap;font-size:38px;width:max-content;margin:auto">${t}</div>`,x,y,460,100,12);pop(e,.9+i*.36,{r:i%2?16:-16,s:'msg'});for(let k=0;k<8;k++)tl.to(e,{x:k%2?7:-7,duration:.07},3.9+k*.07);tl.to(e,{x:540-x,y:1330-y,scale:0,duration:.4,ease:'power2.in'},4.6+i*.03)});
 const c=scene(5.2,10.3,'teal','circle',540,1330);head(c,'Let your bot|*handle it*',{y:270,size:122});
 const b2=bot(c,540,1470,620,5.3,{fy:300});b2.mouth(SMILE,5.3);b2.arm('L',120,5.8);b2.arm('R',-120,5.8);burst(5.9,540,1250);
 ['Adds members when payment is confirmed','Reminds them before the end','Removes them when it expires'].forEach((t,i)=>pill(c,`<span style="width:62px;height:62px;border-radius:50%;background:${C.grn};display:flex;align-items:center;justify-content:center">${ic('check',40,'#fff',4)}</span>${t}`,540,660+i*140,6.5+i*.75,{w:960,h:112,size:37,from:i%2?1100:-1100}));
 end(10.4,'Less admin work.<br>More time for your content.')};
/* 3 */V.steps=()=>{
 const a=scene(0,10.2,'navy');head(a,'Live in *4 steps*',{y:250,size:124,t:.05});
 const P=[[250,560],[800,800],[280,1080],[790,1360]],N=['Connect your bot','Add your plans','Choose payments','Share your link'],I=['bot','layers','credit-card','share-2'],K=[C.blue,C.pink,C.org,C.grn];
 const path='M250 560 C620 480 960 600 800 800 S140 880 280 1080 S960 1180 790 1360 S420 1600 540 1720',L=2600;
 const s=at(a,svg('0 0 1080 1920',`<path d="${path}" stroke="#ffffff22" stroke-width="26" fill="none" stroke-linecap="round"/><path class="p" d="${path}" stroke="#FFD34D" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="2 34"/>`),540,960,1080,1920,2);
 const pp=s.querySelector('.p'),len=pp.getTotalLength(),pl=at(a,plane(),0,0,190,180,30),ts=[1.1,3.1,5.1,7.1,9.2],fr=[0,.262,.51,.77,1];
 const e3=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
 hooks.push(T=>{let f=0;for(let i=0;i<4;i++)if(T>ts[i]){const st=i==0?ts[0]+.9:ts[i]+.9;f=fr[i]+(fr[i+1]-fr[i])*e3(Math.min(1,Math.max(0,(T-st)/1.1)))}const p=pp.getPointAtLength(f*len),q=pp.getPointAtLength(Math.min(len,f*len+6)),an=Math.atan2(q.y-p.y,q.x-p.x)*57.3;pl.style.transform=`translate(${p.x}px,${p.y-10}px) rotate(${an+42}deg) scale(${T<.6?T/.6:1})`});
 P.forEach(([x,y],i)=>{const l=i%2==0,e=at(a,`<div style="width:100%;height:100%;border-radius:50%;background:${K[i]};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 14px #ffffff22,0 24px 40px #0006">${ic(I[i],92,'#fff')}</div>`,x,y,184,184,10);pop(e,ts[i]);burst(ts[i]+.1,x,y,26,.55);
  const t=at(a,`<div style="width:max-content;white-space:nowrap;margin-${l?'right':'left'}:auto;text-align:${l?'left':'right'};font-weight:800;font-size:46px;line-height:1.12;letter-spacing:-1px;background:#141c5e;border-radius:34px;padding:18px 28px"><span style="color:#FFD34D;font-size:34px">STEP ${i+1}</span><br>${N[i]}</div>`,l?x+350:x-350,y+(i==0?52:0),440,140,11);fly(t,ts[i]+.15,l?200:-200,0,{s:0})});
 for(let i=1;i<4;i++)sfx(ts[i]-.85,'whoosh',.6);
 end(10.3,'No server. No coding.<br>Just your own bot.')};
/* 4 */V.moment=()=>{
 const a=scene(0,4,'night');const m=at(a,moon(),850,330,190,190);flo(m,12,1);
 for(let i=0;i<26;i++){const st=at(a,'<div style="width:100%;height:100%;border-radius:50%;background:#fff"></div>',rnd(i+9)*1080,rnd(i+50)*1200,7+rnd(i)*9,7+rnd(i)*9);hooks.push(T=>st.style.opacity=.3+.7*Math.abs(Math.sin(T*2+i)))}
 head(a,'It’s 3 AM.|*Someone pays.*',{y:470,size:118,t:.05});
 const c=at(a,clock(),540,1140,540,540);flo(c,10,1.6);tl.set(c.querySelector('.hh'),{rotation:90,svgOrigin:'150 150'},0).fromTo(c.querySelector('.mh'),{rotation:-40,svgOrigin:'150 150'},{rotation:0,duration:1.4,ease:'steps(8)',svgOrigin:'150 150'},.3);for(let i=0;i<8;i++)sfx(.3+i*.175,'tick',.8);
 const k=at(a,coin('$'),800,1380,230,230,12);fly(k,2.1,300,-1300,{e:'bounce.out',d:.9,s:0});sfx(2.45,'coin');burst(2.5,800,1380,30,.6);
 const p=scene(4,10.2,'pink','diag');head(p,'Access goes out|*right away*',{y:230,size:104});
 const ph=at(p,phone(msg('VIP Monthly · $29',1)+msg('✅ Payment confirmed')+msg('Here is your private invite link')+btn('Join the channel')),540,1120,640,1100,5);fly(ph,4.2,0,1300,{d:.7});msgs(ph,[5,5.8,6.6,7.3]);tap(p,540,1130,8.2);
 const cc=at(p,`<div class="card" style="font-size:52px;border-radius:50px">🎉 You’re in!</div>`,540,1470,560,150,30);pop(cc,8.6);burst(8.65,540,1300,100,1.2);
 end(10.3,'Card, PayPal and Stars payments<br>are confirmed automatically')};
/* 5 */V.expire=()=>{
 const a=scene(0,10.2,'light');head(a,'Subscription ended?|*Access ends too.*',{y:250,size:96,t:.05});
 const pos=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)pos.push([250+c*290,650+r*290]);
 const ex=[4,2,6];pos.forEach(([x,y],i)=>{const e=at(a,`<div style="position:relative;width:100%;height:100%">${ava(i)}<svg viewBox="0 0 100 100" style="position:absolute;inset:-22px;width:264px;height:264px;transform:rotate(-90deg)"><circle cx="50" cy="50" r="46" stroke="#0F1B4D22" stroke-width="6" fill="none"/><circle class="rg" cx="50" cy="50" r="46" stroke="${C.grn}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="289"/></svg></div>`,x,y,220,220,5);pop(e,.35+i*.09,{s:i%3==0?'pop':0});flo(e,7,1.7,i);
  const rg=e.querySelector('.rg'),j=ex.indexOf(i);const end=j<0?90+rnd(i)*110:289;tl.fromTo(rg,{strokeDashoffset:0},{strokeDashoffset:end,duration:j<0?7:1.7+j*1.25,ease:'none'},1.5);
  if(j>=0){const t=3.2+j*1.25;tl.to(rg,{stroke:C.red,duration:.3},t-.6);shake(e,t-.42,6,8);sfx(t-.4,'tick');
   const bub=at(a,`<div style="width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 30% 25%,#ffffffcc,#8fb4ff44 45%,#8b3df055);border:6px solid #fff"></div>`,x,y,290,290,14);bub.style.opacity=0;tl.fromTo(bub,{scale:0,opacity:1},{scale:1,duration:.3,ease:'back.out(2)',immediateRender:false},t);sfx(t,'pop');
   tl.to([bub,e],{y:-1900,x:(j-1)*120,duration:1.7,ease:'power1.in'},t+.35);sfx(t+.4,'swish');
   const g=at(a,`<div style="width:100%;height:100%;border-radius:50%;border:8px dashed #5B5CF655"></div>`,x,y,220,220,2);g.style.opacity=0;tl.to(g,{opacity:1,duration:.3},t+.5)}});
 pill(a,`${ic('check',52,C.grn,4)} Active members stay`,540,1580,6.9,{w:700,from:-1100});
 pill(a,`${ic('rotate-ccw',48,C.vio,3)} Anyone can renew and return`,540,1455,7.8,{w:830,from:1100});
 end(10.3,'Removed, never banned.<br>Renewing brings them right back.','teal')};
/* 6 */V.direct=()=>{
 const a=scene(0,3.6,'navy');head(a,'Where does your|*money go?*',{y:330,size:120,t:.05});
 const w=at(a,wallet(),540,1130,560,450,6);flo(w,12,1.8);for(let i=0;i<16;i++){const x=120+rnd(i)*840,c=at(a,coin('$'),x,1920-rnd(i+4)*160,130,130,7),t=.4+i*.17;tl.fromTo(c,{y:-2100,rotation:0},{y:-60,rotation:300,duration:1.3,ease:'bounce.out'},t);if(i%3==0)sfx(t+.5,'coin',.6)}
 const q=at(a,'<div style="font-size:230px;font-weight:900;color:#FFD34D;text-align:center;line-height:1">?</div>',540,790,240,240,9);pop(q,1.2);shake(q,2,10,14);
 const s=scene(3.6,10,'teal','left');head(s,'*Straight to you*',{y:240,size:122});
 const m=at(s,`<div class="card" style="border-radius:60px">${'<div style="width:190px;height:190px">'+ava(2)+'</div>'}<span style="font-size:46px">Subscriber</span></div>`,270,660,360,330,6);fly(m,3.9,-700,0);
 const y=at(s,`<div class="card" style="border-radius:60px"><div style="width:250px;height:200px">${wallet()}</div><span style="font-size:46px">Your account</span></div>`,770,1390,440,350,6);fly(y,4.2,900,0);
 const d='M270 840 C270 1180 770 860 770 1200';const pt=at(s,svg('0 0 1080 1920',`<path d="${d}" stroke="#ffffff55" stroke-width="86" fill="none" stroke-linecap="round"/><path class="p" d="${d}" stroke="#fff" stroke-width="8" stroke-dasharray="6 34" stroke-linecap="round" fill="none"/>`),540,960,1080,1920,3),pp=pt.querySelector('.p'),L=pp.getTotalLength();tl.fromTo(pt,{opacity:0},{opacity:1,duration:.4},4.5);
 for(let i=0;i<9;i++){const c=at(s,coin('$'),0,0,120,120,5),t=4.9+i*.45;hooks.push(T=>{const f=(T-t)/1.2,v=f>0&&f<1;c.style.opacity=v?1:0;if(v){const p=pp.getPointAtLength(f*L);c.style.transform=`translate(${p.x}px,${p.y}px) rotate(${f*360}deg)`}});sfx(t+1.15,'coin',.55);if(i<8)pulse(y,t+1.18,1.05)}
 const no=pill(s,`${ic('hand',52,C.red,3)} We never hold it`,320,1390,7,{w:430,h:120,size:37,z:12});
 end(10.2,'Subscriber payments land in<br>your own accounts')};
/* 7 */V.pay4=()=>{
 const a=scene(0,2.6,'yel');head(a,'How do your|members|*like to pay?*',{y:420,size:134,t:.05});const b=bot(a,540,1330,560,0);b.arm('L',110,.6);b.arm('R',-110,.6);
 const S=[['credit-card','Cards','through Stripe','brand'],['badge-dollar-sign','PayPal','business account','teal'],['star','Telegram Stars','inside Telegram','pink'],['coins','USDT','on 4 networks','navy']];
 S.forEach(([i,t,d,th],k)=>{const t0=2.6+k*1.45,s=scene(t0,t0+1.45,th,['left','up','diag','circle'][k]);
  const n=at(s,`<div style="font-size:900px;font-weight:900;line-height:1;text-align:center;color:#ffffff14">${k+1}</div>`,540,960,900,900,1);
  const e=at(s,`<div style="width:100%;height:100%;border-radius:110px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 50px 90px #0005">${ic(i,270,[C.vio,C.blue,C.org,C.teal][k],1.8)}</div>`,540,790,460,460,6);tl.fromTo(e,{rotationY:-180,scale:.3,transformPerspective:1400},{rotationY:0,scale:1,duration:.65,ease:'back.out(1.6)'},t0+.15);sfx(t0+.3,'coin');
  head(s,`*${t}*`,{y:1110,size:t.length>8?112:140,t:t0+.3});sub(s,d,1270,t0+.5,{size:54});burst(t0+.45,540,790,34,.8)});
 const f=scene(8.4,10.4,'light','bars');head(f,'Switch on|*the ones you want*',{y:340,size:104});
 S.forEach(([i,t],k)=>{const y=720+k*200,e=at(f,`<div class="card" style="flex-direction:row;justify-content:flex-start;gap:34px;padding:0 44px;font-size:52px">${ic(i,72,C.vio)}<span style="flex:1;text-align:left">${t}</span><div class="sw" style="width:130px;height:74px;border-radius:40px;background:#cbd2ee;padding:9px"><div class="kn" style="width:56px;height:56px;border-radius:50%;background:#fff"></div></div></div>`,540,y,860,164);fly(e,8.6+k*.1,0,900,{s:0});tl.to(e.querySelector('.sw'),{background:C.grn,duration:.2},9.25+k*.22).to(e.querySelector('.kn'),{x:56,duration:.25,ease:'back.out(2)'},9.25+k*.22);sfx(9.25+k*.22,'tap')});
 end(10.6,'Four ways to pay.<br>One bot.')};
/* 8 */V.nocode=()=>{
 const a=scene(0,7.4,'night');head(a,'You don’t need...',{y:260,size:112,t:.05});
 const I=[['a server',server(),420,520],['code','<div class="card" style="background:#0a0e2b;color:#7CF3FF;font-size:52px;text-align:left;align-items:flex-start;padding:46px;font-family:monospace;line-height:1.5">&lt;/&gt; if(paid){<br>&nbsp;&nbsp;open(door)<br>&nbsp;&nbsp;// ???<br>}</div>',640,470],['an install','<div class="card" style="gap:40px"><div style="font-size:54px">Installing...</div><div style="width:460px;height:44px;border-radius:30px;background:#dfe4fb;overflow:hidden"><div class="bar" style="height:100%;width:20%;background:linear-gradient(90deg,#3D8BFF,#8B3DF0)"></div></div></div>',620,400]];
 I.forEach(([t,h,w,hh],k)=>{const t0=.75+k*2.2,e=at(a,h,540,960,w,hh,6);if(k==0)fly(e,.5,0,1200);else fly(e,t0,k%2?1100:-1100,0,{r:20});
  const l=head(a,`*${t}*`,{y:1340,size:124,t:t0+.2});const x=at(a,svg('0 0 200 200',`<path d="M30 30L170 170M170 30L30 170" stroke="${C.red}" stroke-width="36" stroke-linecap="round"/>`),540,960,430,430,14);tl.fromTo(x,{scale:3.4,opacity:0,rotation:40},{scale:1,opacity:1,rotation:0,duration:.25,ease:'power4.in'},t0+.95);sfx(t0+1.18,'thud');shake(a,t0+1.2,5,1.1);
  tl.to([e,x],{y:1500,rotation:k%2?50:-50,duration:.55,ease:'power2.in'},t0+1.7).to(l,{opacity:0,y:60,duration:.25},t0+1.8)});
 const s=scene(7.4,10.3,'yel','circle',540,900);head(s,'Just *a bot*|and *a channel*',{y:330,size:118});const b=bot(s,340,1150,560,7.6);b.mouth(SMILE,7.6);b.wave(8.2,6);
 const c=at(s,card(`<div style="width:170px;height:170px;border-radius:50%;background:linear-gradient(140deg,#3D8BFF,#8B3DF0);display:flex;align-items:center;justify-content:center">${ic('megaphone',96,'#fff')}</div><span style="font-size:48px">My Channel</span><span style="font-size:34px;color:#5a649b">private</span>`),790,1150,370,410,7);pop(c,8);flo(c,12,2,1);burst(8.5,540,1100);
 end(10.4,'We run the technical side<br>for you')};
/* 9 */V.plans=()=>{
 const a=scene(0,3,'pink');head(a,'Your plans.|*Your prices.*',{y:380,size:136,t:.05});const b=bot(a,540,1260,620,0);b.arm('L',125,.5);b.arm('R',-125,.7);b.hop(1.4);b.hop(2.1);
 const s=scene(3,10.2,'light','up');head(s,'Any length,|*any price*',{y:240,size:104});
 const D=[['Weekly','7 days',9,C.blue],['Monthly','30 days',29,C.pink],['Yearly','365 days',249,C.pur]];
 D.forEach(([n,d,p,c],k)=>{const t=3.6+k*1.05,e=at(s,`<div class="card" style="flex-direction:row;padding:0;overflow:hidden;gap:0"><div style="width:250px;height:100%;background:${c};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">${ic(['calendar-days','calendar-heart','calendar-check'][k],110,'#fff',1.9)}</div><div style="flex:1;text-align:left;padding-left:44px"><div style="font-size:64px;font-weight:800">${n}</div><div style="font-size:40px;color:#5a649b">${d}</div></div><div class="pr" style="font-size:92px;font-weight:900;padding-right:48px;color:${c}"></div></div>`,540,650+k*300,920,250);
  tl.fromTo(e,{rotationX:-95,transformPerspective:1300,transformOrigin:'50% 0%',opacity:0},{rotationX:0,opacity:1,duration:.7,ease:'back.out(1.7)'},t);sfx(t,'pop');count(e.querySelector('.pr'),0,p,t+.2,.8,v=>'$'+Math.round(v));sfx(t+.8,'coin',.6)});
 const n=pill(s,`${ic('eye-off',52,C.vio,3)} Hide a plan whenever you like`,540,1500,7.4,{w:900,from:1100});
 sub(s,'Example prices. You set your own.',1580,7.8,{size:34,css:'color:#5a649b'});
 end(10.3,'Change a price any time.<br>It applies to new purchases only.')};
/* 10 */V.discount=()=>{
 const a=scene(0,3.6,'yel');head(a,'Weekend|*sale?*',{y:300,size:170,t:.05});
 const T=(t,c)=>`<div style="width:100%;height:100%;background:${c};border-radius:44px;-webkit-mask:radial-gradient(circle 42px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 42px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat;display:flex;align-items:center;justify-content:center;gap:30px;color:#fff;font-size:100px;font-weight:900">${t}</div>`;
 const k=at(a,T(`${ic('ticket-percent',150,'#fff')} WEEKEND`,'linear-gradient(120deg,#FF5C9E,#8B3DF0)'),540,1080,880,340,6);tl.fromTo(k,{scale:0,rotation:-200},{scale:1,rotation:-7,duration:.8,ease:'back.out(1.5)'},.5);sfx(.6,'boing');burst(1.1,540,1080);shake(k.firstChild,2.2,8,5);
 const s=scene(3.6,10.2,'navy','diag');head(s,'One code.|*Live in seconds.*',{y:240,size:100});
 const f=at(s,`<div class="card" style="align-items:stretch;gap:26px;padding:48px;text-align:left"><div style="font-size:36px;color:#5a649b">Code</div><div class="cd" style="font-size:66px;font-weight:800;border:6px solid #5B5CF6;border-radius:26px;padding:14px 30px;height:122px"></div><div style="display:flex;gap:24px"><div style="flex:1;background:#EEF0FF;border-radius:26px;padding:24px 30px;font-size:34px;color:#5a649b">Discount<div class="of" style="font-size:62px;font-weight:800;color:#0F1B4D"></div></div><div style="flex:1;background:#EEF0FF;border-radius:26px;padding:24px 30px;font-size:34px;color:#5a649b">Ends in<div style="font-size:62px;font-weight:800;color:#0F1B4D">48 h</div></div></div></div>`,540,820,880,560,5);fly(f,3.9,0,1200);type(f.querySelector('.cd'),'WEEKEND',4.6,9);count(f.querySelector('.of'),0,25,5.5,.7,v=>Math.round(v)+'%');
 const p=at(s,`<div class="card" style="flex-direction:row;gap:46px;font-weight:900"><span style="position:relative;font-size:92px;color:#9aa3cc">$40<i class="st" style="position:absolute;left:-10px;right:-10px;top:52%;height:12px;border-radius:9px;background:${C.red};transform-origin:0 50%"></i></span>${ic('arrow-right',80,C.vio,3)}<span class="np" style="font-size:140px;color:${C.grn}">$30</span></div>`,540,1330,880,270,6);fly(p,6.6,-1100,0);tl.fromTo(p.querySelector('.st'),{scaleX:0},{scaleX:1,duration:.25},7.3);sfx(7.3,'swish');const np=p.querySelector('.np');np.style.display='inline-block';pop(np,7.6);burst(7.65,790,1330,70);
 pill(s,`Works at checkout, in your bot`,540,1570,8.4,{w:800,bg:C.yel});
 end(10.3,'Discount codes come with<br>every paid package','cor')};
/* 11 */V.code=()=>{
 const a=scene(0,10.2,'brand');head(a,'Give access|with *a code*',{y:250,size:120,t:.05});
 const l=at(a,lock(),540,890,430,516,6);flo(l,10,1.7);const sh=l.querySelector('.shk');
 const n=at(a,card('<span class="cd" style="font-size:84px;font-weight:900;letter-spacing:8px"></span>'),540,1330,760,180,7);pop(n,.9);type(n.querySelector('.cd'),'GIFT-30D',1.4,6);
 const k=at(a,keyS(),540,1110,420,185,12);fly(k,3.2,-1100,300,{r:-180,d:.7});tl.to(k,{y:-65,scale:.55,duration:.35,ease:'power2.in'},4).to(k,{rotation:90,duration:.3},4.35).to(k,{opacity:0,duration:.15},4.75);sfx(4.4,'tap');
 tl.to(sh,{y:-46,duration:.3,ease:'back.out(3)'},4.75).to(sh,{rotation:32,svgOrigin:'150 110',duration:.35,ease:'back.out(2)'},4.9);sfx(4.8,'chime');burst(4.85,540,850,110,1.2);pulse(l,4.8,1.15);
 [['gift','A free month'],['party-popper','A giveaway'],['heart','A thank-you']].forEach(([i,t],q)=>pill(a,`${ic(i,56,[C.pink,C.org,C.red][q],2.6)} ${t}`,[300,780,540][q],[1480,1480,1602][q],5.9+q*.6,{w:460,h:112,size:40}));
 end(10.3,'Set how long it lasts<br>and how many can use it','pink')};
/* 12 */V.free=()=>{
 const a=scene(0,4.4,'light');head(a,'Cost to *start?*',{y:300,size:124,t:.05});
 const n=at(a,`<div class="card" style="border-radius:90px"><span class="n" style="font-size:300px;font-weight:900;letter-spacing:-12px;line-height:1;background:linear-gradient(120deg,#3D8BFF,#8B3DF0);-webkit-background-clip:text;color:transparent"></span></div>`,540,920,800,520,6);pop(n,.4);count(n.querySelector('.n'),99,0,.9,1.9,v=>'$'+Math.round(v));for(let i=0;i<10;i++)sfx(.95+i*.16,'tick',.7);burst(2.8,540,920,130,1.3);sfx(2.8,'chime');pulse(n,2.8,1.15);
 const b=bot(a,540,1530,460,2.6);b.arm('L',130,3);b.arm('R',-130,3);b.mouth(SMILE,3);b.hop(3.3);
 const s=scene(4.4,10.2,'teal','up');head(s,'The *Free* package',{y:240,size:108});
 [['0$ a month'.replace('0$','$0'),'calendar-x'],['5% commission when you sell','percent'],['Unlimited plans','layers'],['All 4 payment methods','credit-card'],['1 channel, up to 70 subscribers','users']].forEach(([t,i],k)=>{const e=at(s,`<div class="card" style="flex-direction:row;justify-content:flex-start;gap:34px;padding:0 40px;font-size:${t.length>25?44:50}px;text-align:left"><div style="flex:none;width:112px;height:112px;border-radius:34px;background:${[C.blue,C.org,C.pur,C.pink,C.grn][k]};display:flex;align-items:center;justify-content:center">${ic(i,66,'#fff')}</div>${t}</div>`,540,560+k*225,920,186);fly(e,4.8+k*.7,k%2?1100:-1100,0,{r:k%2?10:-10});sfx(5+k*.7,'pop')});
 end(10.3,'Start small.<br>Upgrade when you’re ready.')};
/* 13 */V.refer=()=>{
 const a=scene(0,10.2,'cor');head(a,'Members bring|*more members*',{y:230,size:110,t:.05});
 const N=[[540,1000]],E=[];for(let i=0;i<4;i++){const an=(i/4)*6.283+.78;N.push([540+Math.cos(an)*285,1000+Math.sin(an)*285]);E.push([0,i+1])}for(let i=0;i<8;i++){const an=(i/8)*6.283+.39;N.push([540+Math.cos(an)*430,1000+Math.sin(an)*440]);E.push([1+Math.floor(i/2),i+5])}
 const tm=i=>i==0?.3:i<5?1.7+(i-1)*.35:4+(i-5)*.28;
 const L=at(a,svg('0 0 1080 1920',E.map(([p,q])=>`<line x1="${N[p][0]}" y1="${N[p][1]}" x2="${N[q][0]}" y2="${N[q][1]}" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 26"/>`).join('')),540,960,1080,1920,2);[...L.querySelectorAll('line')].forEach((l,k)=>tl.fromTo(l,{opacity:0},{opacity:1,duration:.2},tm(E[k][1])-.15));
 N.forEach(([x,y],i)=>{const z=i==0?270:i<5?178:138,e=at(a,ava(i+1),x,y,z,z,6);if(i==0)pop(e,.3);else{const p=N[E[i-1][0]];fly(e,tm(i),p[0]-x,p[1]-y,{s:'pop',d:.5})}flo(e,9,1.6,i)});
 burst(2,540,1000,40,.8);burst(6.3,540,1000,120,1.3);
 const c=pill(a,`${ic('link',50,C.vio,3)} Personal invite link`,540,640,1.05,{w:620,h:104,size:42,z:20});tl.to(c,{opacity:0,duration:.3},3.8);
 pill(a,`${ic('gift',54,C.pink,2.6)} You choose the reward`,540,1580,7,{w:720,from:-1100});
 end(10.3,'Referrals come with<br>every paid package')};
/* 14 */V.gift=()=>{
 const a=scene(0,5,'pink');head(a,'Subscriptions make|*great gifts*',{y:270,size:104,t:.05});
 const b=at(a,giftB(),540,1120,640,640,8);fly(b,.2,0,-1500,{e:'bounce.out',d:1,s:0});sfx(.55,'thud');[1.7,2.3,2.9].forEach(t=>{shake(b,t,6,7);sfx(t,'tick')});
 tl.to(b.querySelector('.lid'),{y:-60,x:118,rotation:38,svgOrigin:'150 100',duration:.5,ease:'back.out(2)'},3.5);sfx(3.5,'boing');burst(3.55,540,960,150,1.4);sfx(3.6,'chime');
 const k=at(a,card('<span style="font-size:38px;color:#5a649b">Gift code</span><span style="font-size:74px;font-weight:900;letter-spacing:4px">FRIEND-30</span>'),540,760,620,230,9);tl.fromTo(k,{y:320,scale:.2,opacity:0},{y:-20,scale:1,opacity:1,duration:.6,ease:'back.out(1.6)'},3.6);
 const s=scene(5,10.2,'light','left');head(s,'One buys.|*A friend joins.*',{y:240,size:108});
 const m=at(s,ava(3),240,800,290,290,6),f=at(s,ava(1),840,1240,290,290,6);pop(m,5.4);pop(f,5.7);flo(m,9,1.7);flo(f,9,1.7,2);
 const pt=at(s,svg('0 0 1080 1920','<path class="p" d="M330 900 C640 780 480 1240 730 1210" stroke="#5B5CF6" stroke-width="12" stroke-dasharray="4 30" stroke-linecap="round" fill="none"/>'),540,960,1080,1920,3),pp=pt.querySelector('.p'),L=pp.getTotalLength(),q=at(s,giftB(),0,0,190,190,9);hooks.push(T=>{const x=Math.min(1,Math.max(0,(T-6.4)/1.3)),e=x*x*(3-2*x),p=pp.getPointAtLength(e*L);q.style.opacity=T>6.1?1:0;q.style.transform=`translate(${p.x}px,${p.y-Math.sin(e*9.4)*46}px) scale(${1-Math.max(0,(T-7.8)*3)>0?Math.min(1,1-Math.max(0,(T-7.8)*3)):0})`});sfx(6.4,'swish');burst(7.9,840,1240,80);sfx(7.8,'chime');
 pill(s,'Buys it in your bot',690,760,5.9,{w:520,h:100,size:38});pill(s,'Redeems the code',360,1300,8.1,{w:500,h:100,size:38,bg:C.vio,c:'#fff'});pill(s,`${ic('user-plus',52,C.grn,3)} A new member for you`,540,1580,8.8,{w:740});
 end(10.3,'Gift subscriptions come with<br>every paid package','cor')};
/* 15 */V.vip=()=>{
 const a=scene(0,10.2,'night');head(a,'Reward the ones|*who stay*',{y:230,size:112,t:.05});
 const S=[[190,1560,'3 renewals',C.blue],[540,1370,'6 renewals',C.pink],[890,1180,'10 renewals',C.org]];
 S.forEach(([x,y,t,c],k)=>{const h=1920-y+60,e=at(a,`<div style="width:100%;height:100%;border-radius:44px 44px 0 0;background:linear-gradient(180deg,${c},#1e1a63);display:flex;flex-direction:column;align-items:center;padding-top:44px;color:#fff;gap:6px;box-shadow:inset 0 10px 0 #ffffff55"><span style="font-size:66px;font-weight:900">VIP ${k+1}</span><span style="font-size:36px;font-weight:700">${t}</span></div>`,x,y+h/2,330,h,4);tl.fromTo(e,{y:900},{y:0,duration:.6,ease:'back.out(1.3)'},.3+k*.25);sfx(.5+k*.25,'thud',.6)});
 const b=bot(a,190,1370,400,null,{z:9});fly(b,.9,-500,0,{s:'boing'});
 [[2.4,350,-190],[4.6,700,-380]].forEach(([t,x,y],k)=>{tl.to(b,{x,duration:.7,ease:'none'},t).to(b,{y:y-190,duration:.35,ease:'power2.out'},t).to(b,{y,duration:.35,ease:'power2.in'},t+.35);sfx(t,'boing');sfx(t+.7,'thud',.6);burst(t+.75,190+x,1500+y,36,.6);
  const p=pill(a,['Better price','Best price'][k],190+x+(k?-60:0),1110+y+(k?-50:0),t+.9,{w:k?380:380,h:96,size:42,bg:C.yel});if(k==0)tl.to(p,{opacity:0,duration:.25},4.5);else tl.to(p,{opacity:0,duration:.25},6.6)});
 const c=at(a,crown(),890,800,250,190,12);fly(c,6.8,0,-1000,{e:'bounce.out',d:.8,s:0});flo(c,5,2.2);sfx(7.1,'chime');burst(7.15,890,900,120,1.1);b.arm('L',125,7.2);b.arm('R',-125,7.2);b.mouth(SMILE,7.2);
 pill(a,`${ic('badge-check',52,C.vio,2.8)} Applied at checkout`,350,900,8,{w:560,h:104,size:40});
 end(10.3,'VIP levels are included<br>in every package')};
/* 16 */V.remind=()=>{
 const a=scene(0,5,'cor');head(a,'Most people|*just forget*',{y:270,size:128,t:.05});
 const K=[3,2,1];K.forEach((n,i)=>{const e=at(a,cal(n,n==1?'day left':'days left'),540,1080,560,560,9-i),t=1.4+i*1.1;if(i==0)tl.fromTo(e,{scale:.8,rotation:-8},{scale:1,rotation:0,duration:.6,ease:'back.out(3)'},0);if(i<2){tl.to(e,{rotationX:-110,transformOrigin:'50% 0%',transformPerspective:1400,opacity:0,duration:.45,ease:'power2.in'},t);sfx(t,'swish')}});shake(a.children[a.children.length-1],3.9,10,5);sfx(3.8,'tick');sfx(4.1,'tick');sfx(4.4,'tick');
 const s=scene(5,10.2,'brand','up');head(s,'Your bot|*reminds them*',{y:230,size:112});
 const p=at(s,phone(msg('⏰ Your VIP plan ends in <b>3 days</b>')+btn('Renew now')+msg('Renew, please',1)+msg('✅ Done! Days added to your plan')),540,1200,640,960,5);fly(p,5.2,0,1200,{d:.7});msgs(p,[6.1,6.7,7.9,8.6]);tap(s,540,1125,7.5);
 const l=at(s,bell(),890,700,230,250,12);pop(l,5.7);shake(l,6.1,12,22);sfx(6.1,'bell');shake(l,8.6,12,22);sfx(8.6,'chime');burst(8.7,540,1300,90);
 end(10.3,'A reminder 3 days before,<br>and again 1 day before')};
/* 17 */V.broadcast=()=>{
 const a=scene(0,10.2,'teal');head(a,'One message.|*Everyone hears it.*',{y:230,size:100,t:.05});
 const m=at(a,mega(),250,760,400,350,9);fly(m,.2,-700,200,{r:-40});
 const w=at(a,svg('0 0 1080 1920',[0,1,2,3].map(()=>'<path class="wv" d="M470 640 Q560 770 470 900" stroke="#fff" stroke-width="20" stroke-linecap="round" fill="none"/>').join('')),540,960,1080,1920,3);[...w.querySelectorAll('.wv')].forEach((e,i)=>hooks.push(T=>{let q=-1;for(const t of[1.6,3.2,4.8]){const f=(T-t-i*.13)/.95;if(f>0&&f<1)q=f}e.setAttribute('opacity',q<0?0:(1-q));if(q>=0){const k=1+q*1.1;e.setAttribute('transform',`translate(${470+q*430} 770) scale(${k}) translate(-470 -770)`)}}));
 [1.6,3.2,4.8].forEach(t=>{shake(m,t,8,8);sfx(t,'horn')});
 const t0=at(a,card('<span style="font-size:42px">New live session<br>this Friday! 🎉</span>'),780,770,460,200,8);pop(t0,1.1);
 for(let r=0;r<3;r++)for(let c=0;c<4;c++){const i=r*4+c,x=180+c*240,y=1110+r*250,e=at(a,`<div style="width:100%;height:100%;border-radius:36px;background:#0a0e2b;padding:12px;box-shadow:0 18px 30px #0004"><div class="sc" style="width:100%;height:100%;border-radius:26px;background:#2b3680;display:flex;align-items:center;justify-content:center"><div class="nb" style="width:104px;height:104px">${ava(i)}</div></div></div>`,x,y,172,226,5);fly(e,.5+i*.05,0,1200,{s:0});const t=2.1+(r+c)*.62;tl.to(e.querySelector('.sc'),{background:['#FFD34D','#FF5C9E','#7CF3FF'][i%3],duration:.15},t);shake(e,t,5,9);sfx(t,'msg',.6);
  const n=at(a,`<div style="width:100%;height:100%;border-radius:50%;background:${C.red};color:#fff;font-weight:800;font-size:40px;display:flex;align-items:center;justify-content:center">1</div>`,x+74,y-100,66,66,9);pop(n,t+.1,{s:0})}
 burst(5.9,540,1300,120,1.2);
 out(t0,6.9);const t9=at(a,card('<span style="font-size:42px">Or only to those<br>ending soon</span>','background:#FFD34D'),780,770,460,200,9);pop(t9,7.2);
 end(10.3,'Message your members<br>from your own bot')};
/* 18 */V.panel=()=>{
 const a=scene(0,2.8,'yel');head(a,'Your whole business.|*In your pocket.*',{y:330,size:104,t:.05});
 const p=at(a,`<div class="phone" style="border-radius:60px"><div class="pin" style="border-radius:44px;background:linear-gradient(150deg,#3D8BFF,#8B3DF0);align-items:center;justify-content:center"><div style="width:220px;height:220px">${plane()}</div></div></div>`,540,1090,400,700,6);tl.fromTo(p,{rotation:-720,scale:0},{rotation:8,scale:1,duration:.9,ease:'back.out(1.2)'},.3);sfx(.4,'whoosh');flo(p,14,2.4);burst(1.15,540,1090);
 const s=scene(2.8,10.2,'navy','circle',540,1090);head(s,'Type */admin*',{y:210,size:112});
 const G=[['layers','Plans',C.blue],['wallet','Payments',C.grn],['users','Members',C.pink],['key-round','Codes',C.org],['chart-column','Stats',C.pur],['messages-square','Support',C.teal]];
 const q=at(s,phone(msg('/admin',1)+`<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:6px">${G.map(([i,t,c])=>`<div class="gb" style="height:230px;border-radius:38px;background:${c};color:#fff;font-size:42px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;box-shadow:0 12px 22px #0003">${ic(i,86,'#fff')}${t}</div>`).join('')}</div>`),540,1080,760,1270,5);fly(q,3,0,1400,{d:.7});msgs(q,[3.8,3.9]);
 [...q.querySelectorAll('.gb')].forEach((e,i)=>{pop(e,4.4+i*.28,{r:i%2?20:-20});[6.6,7.4,8.2].forEach((t,k)=>[0,3,4][k]==i&&(pulse(e,t+.1,1.1),tap(s,i%2?720:365,[780,1035,1290][Math.floor(i/2)],t)))});
 end(10.3,'Or open the web dashboard.<br>Both stay in sync.')};
/* 19 */V.stats=()=>{
 const a=scene(0,10.2,'light');head(a,'Know *your numbers*',{y:240,size:104,t:.05});
 const c=at(a,'<div class="card"></div>',540,860,940,800,3);fly(c,.2,0,1300);
 const H1=[120,190,165,270,340,470];H1.forEach((h,i)=>{const e=at(a,`<div style="width:100%;height:100%;border-radius:26px 26px 10px 10px;background:linear-gradient(180deg,${i==5?'#FFD34D,#F5A300':'#5B9BFF,#7A45F2'})"></div>`,185+i*142,1200-h/2,100,h,5);tl.fromTo(e,{scaleY:0,transformOrigin:'50% 100%'},{scaleY:1,duration:.6,ease:'back.out(1.8)'},1+i*.3);sfx(1+i*.3,'pop',.5+i*.08);const l=at(a,`<div style="text-align:center;font-weight:700;font-size:30px;color:#5a649b">${['Jul','Aug','Sep','Oct','Nov','Dec'][i]}</div>`,185+i*142,1228,100,40,5);tl.fromTo(l,{opacity:0},{opacity:1,duration:.3},1+i*.3)});
 const pts=H1.map((h,i)=>[185+i*142,1160-h-50]),d='M'+pts.map(p=>p.join(' ')).join(' L'),ln=at(a,svg('0 0 1080 1920',`<path d="${d}" stroke="#FF5C9E" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/>`),540,960,1080,1920,7);tl.fromTo(ln.querySelector('path'),{strokeDashoffset:1.01,opacity:0},{strokeDashoffset:0,opacity:1,duration:1.1,ease:'power1.inOut'},3);sfx(3,'swish');burst(4.1,895,650,60,.8);sfx(4.1,'chime');
 [['users','Subscribers',148,'',C.blue],['wallet','Revenue',4292,'$',C.grn],['badge-check','Active',131,'',C.pink]].forEach(([i,t,n,pre,cl],k)=>{const e=at(a,`<div class="card" style="gap:4px;padding:10px">${ic(i,64,cl)}<span class="n" style="font-size:66px;font-weight:900"></span><span style="font-size:32px;color:#5a649b">${t}</span></div>`,220+k*320,1440,296,270,6);pop(e,4.8+k*.35);count(e.querySelector('.n'),0,n,4.9+k*.35,1.3,v=>pre+Math.round(v).toLocaleString('en-US'))});
 sub(a,'Demo data',485,1,{size:32,css:'color:#5a649b'});
 const b=bot(a,930,1700,330,7,{fy:600});b.wave(7.4,5);b.mouth(SMILE,7);
 end(10.3,'In your bot and<br>on the web dashboard')};
/* 20 */V.sleep=()=>{
 const a=scene(0,10.2,'night');for(let i=0;i<40;i++){const st=at(a,'<div style="width:100%;height:100%;border-radius:50%;background:#fff"></div>',rnd(i+9)*1080,rnd(i+50)*1500,6+rnd(i)*9,6+rnd(i)*9);hooks.push(T=>st.style.opacity=.25+.75*Math.abs(Math.sin(T*1.7+i)))}
 const m=at(a,moon(),860,330,230,230,2);flo(m,14,.9);head(a,'You sleep.|*Your bot doesn’t.*',{y:480,size:108,t:.05});
 const bed=at(a,svg('0 0 700 330',`<rect x="20" y="40" width="46" height="270" rx="20" fill="#7a4a2b"/><rect x="636" y="130" width="40" height="180" rx="18" fill="#7a4a2b"/><rect x="40" y="190" width="620" height="86" rx="26" fill="#9a6038"/><rect x="60" y="112" width="170" height="92" rx="40" fill="#fff"/><circle cx="160" cy="98" r="58" fill="#F7C9A5"/><path d="M102 92 Q104 32 162 34 Q222 38 218 96 Q200 62 160 64 Q122 62 102 92Z" fill="#2B1B12"/><path d="M130 100q11 10 22 0M172 100q11 10 22 0" stroke="#1b1b3a" stroke-width="5" fill="none" stroke-linecap="round"/><path class="bl" d="M190 210 Q210 96 330 110 T560 116 Q650 120 656 210 Z" fill="#FF5C9E"/><path d="M190 210 H656 V240 H190Z" fill="#E8408F"/>`),420,1610,720,340,5);tl.to(bed.querySelector('.bl'),{scaleY:1.09,svgOrigin:'400 210',duration:1.25,yoyo:true,repeat:7,ease:'sine.inOut'},0);
 [0,1,2].forEach(i=>{const z=at(a,'<div style="font-size:80px;font-weight:900;color:#c9c2ff">z</div>',270+i*55,1380-i*85,80,100,6);hooks.push(T=>{const f=((T*.6+i*.33)%1);z.style.opacity=Math.sin(f*3.14);z.style.transform=`translate(${f*40}px,${-f*90}px) scale(${.6+f*.7})`})});
 const b=bot(a,870,1600,420,.3,{fx:600,fy:0});b.mouth(SMILE,1);
 [['💳','New payment confirmed'],['🔗','Invite link sent'],['⏰','Renewal reminder sent'],['👋','Expired member removed']].forEach(([i,t],k)=>{const T=1.9+k*1.55,e=pill(a,`<span style="font-size:52px">${i}</span>${t}`,540,840+k*132,T,{w:800,h:112,size:42,from:900,s:'msg'});b.arm('L',110,T-.1,.2);b.arm('L',0,T+.35,.3);burst(T+.3,870,840+k*132,16,.45)});
 end(10.3,'Payments, invites, reminders<br>and removals, day and night')};
/* animated opener for refreshed tutorials: 2.6 s, no end card */
