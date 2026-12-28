
/* refreshed tutorials: opener 0-2.8, framed body settles by 4, loops 4-12, closing 12-15 */
const O=(theme,body,title,icon,bubble,pose,line)=>()=>{DUR=15;LOOP=8;
 const a=scene(0,2.8,theme);head(a,title,{y:330,size:128,t:.05});const b=bot(a,540,1330,600,0);
 const t=at(a,`<div style="width:100%;height:100%;border-radius:76px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 30px 60px #0004">${ic(icon,170,C.vio,2)}</div>`,pose?830:250,880,260,260,9);pop(t,.6,{r:pose?40:-40});burst(.75,pose?830:250,880,60);b.arm(pose?'R':'L',pose?-140:140,.5);b.mouth(SMILE,.6);b.hop(1.5);
 const s=scene(2.8,12,body,'bars');head(s,title,{y:235,size:88,t:3,st:.05});
 const f=at(s,'<div style="width:100%;height:100%;border-radius:52px;background:#0b1136;box-shadow:0 36px 70px rgba(10,5,60,.45),0 0 0 10px rgba(255,255,255,.9)"></div>',540,840,1020,574,5);tl.fromTo(f,{y:1100},{y:0,duration:.5,ease:'power3.out'},2.8);
 const c=bot(s,250,1440,420,null,{z:7});tl.fromTo(c,{y:800},{y:0,duration:.5,ease:'back.out(1.5)'},3.2);sfx(3.25,'boing');c.arm('R',-120,3.4,.3);c.mouth(SMILE,3);
 const q=at(s,`<div class="card" style="font-size:47px;border-radius:50px 50px 50px 14px;padding:30px 40px">${bubble}</div>`,710,1400,560,230,8);pop(q,3.35,{d:.45});flo(q,8,1.5);
 end(12,line)};
Object.assign(V,{
 'o-autopilot':O('brand','navy','Your channel|*on autopilot*','plane-takeoff','The full tour<br>in 45 seconds',1,'Your bot does the routine work'),
 'o-setup':O('teal','teal','Setup guide,|*start to finish*','wrench','Save this one<br>for later 📌',0,'Follow along,<br>one step at a time'),
 'o-payments':O('yel','light','Get paid|*your way*','credit-card','Which one do your<br>members prefer?',1,'Your accounts. Your money.'),
 'o-anywhere':O('pink','pink','Phone or web?|*Both.*','monitor-smartphone','Your office is<br>wherever you are',0,'Run your channel<br>from anywhere'),
 'o-sync':O('cor','navy','Change it once.|*Live everywhere.*','refresh-cw','Watch Sam<br>edit a plan',1,'The website and your bot,<br>always in sync'),
 'o-everyone':O('night','brand','Message|*everyone*','send','Everyone who<br>pressed Start',0,'Stay in touch with<br>your audience'),
 'o-winback':O('cor','cor','They left?|*Win them back*','undo-2','A good offer<br>goes a long way',1,'Win-back offers start with<br>the Professional package'),
 'o-longer':O('teal','light','Keep members|*longer*','calendar-plus','Extend with<br>one tap',0,'Easy renewals for<br>your subscribers'),
 'o-promote':O('pink','night','Let others|*promote you*','handshake','You approve<br>every payout',1,'Your own promoter program,<br>on paid packages'),
 'o-links':O('yel','navy','Your bot is also|*a billboard*','link','Your links,<br>seen first',0,'Put your links in front<br>of every visitor')});

/* 21, extra reel for 28 Dec: the digital store */
V.store=()=>{
 const a=scene(0,3.3,'cor');head(a,'Your bot can|*open a shop*',{y:270,size:120,t:.05});
 const aw=['#FF5C9E','#fff','#FF5C9E','#fff','#FF5C9E','#fff'].map((c,i)=>`<path d="M${20+i*110} 60 H${130+i*110} V150 a55 46 0 0 1 -110 0Z" fill="${c}"/>`).join('');
 const sh=at(a,svg('0 0 700 620',`<rect x="50" y="110" width="600" height="490" rx="26" fill="#3b2a8f"/><rect x="90" y="230" width="520" height="250" rx="22" fill="#9be7ff"/><rect x="30" y="480" width="640" height="120" rx="26" fill="#FFD34D"/><rect x="30" y="480" width="640" height="26" rx="13" fill="#fff" opacity=".45"/><g class="aw">${aw}<rect x="10" y="30" width="680" height="44" rx="22" fill="#5B5CF6"/></g>`),540,1180,820,726,4);
 tl.fromTo(sh,{scale:.7},{scale:1,duration:.6,ease:'back.out(2)'},0);tl.fromTo(sh.querySelector('.aw'),{scaleY:0,svgOrigin:'350 40'},{scaleY:1,duration:.6,ease:'back.out(2.4)'},.5);sfx(.55,'boing');
 const b=bot(a,540,1190,400,.9,{fy:500,z:3});sh.style.zIndex=2;b.mouth(SMILE,1);b.wave(1.4,6);
 const ct=at(a,svg('0 0 700 130','<rect x="30" y="0" width="640" height="120" rx="26" fill="#FFD34D"/><rect x="30" y="0" width="640" height="26" rx="13" fill="#fff" opacity=".5"/><text x="350" y="84" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="56" fill="#17104F">OPEN 24/7</text>'),540,1508,820,152,9);pop(ct,.75,{r:0});burst(1.6,540,1000,80,1.1);
 const s=scene(3.3,7,'light','bars');head(s,'Sell *digital files*',{y:240,size:108});
 [['book-open','E-books',C.blue],['layout-template','Templates',C.pink],['music','Audio',C.org],['image','Photo packs',C.pur],['file-spreadsheet','Spreadsheets',C.grn],['package','Bundles',C.teal]].forEach(([i,t,c],k)=>{const e=at(s,card(`<div style="width:170px;height:170px;border-radius:50px;background:${c};display:flex;align-items:center;justify-content:center">${ic(i,100,'#fff')}</div><span style="font-size:46px">${t}</span>`),k%2?775:305,600+Math.floor(k/2)*345,420,310);fly(e,3.65+k*.33,k%2?900:-900,0,{r:k%2?20:-20});sfx(3.95+k*.33,'pop');flo(e,8,1.6,k)});
 const p=scene(7,10.4,'teal','circle',540,1000);head(p,'Paid.|*Delivered in the chat.*',{y:230,size:96});
 const ph=at(p,phone(msg('Templates · $15',1)+msg('✅ Payment confirmed')+msg('Your download is ready')+btn('Get the file')),540,1090,680,1060,5);fly(ph,7.15,0,1300,{d:.6});msgs(ph,[7.6,8.1,8.6,8.95]);tap(p,540,1175,9.4);burst(9.55,540,1100,110,1.2);
 end(10.5,'The digital store comes with<br>every paid package','cor')};
