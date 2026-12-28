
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
