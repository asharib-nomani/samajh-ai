<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Projectile Motion Lab</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Figtree:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--ink:#14213d;--paper:#fbf8ef;--or:#ff6b35;--yl:#ffc93c;--tl:#1fb5a8;--pk:#ff8fab;--bl:#4d8bff}
*{box-sizing:border-box}
body{margin:0;font:16px/1.6 Figtree,system-ui,sans-serif;color:var(--ink);background:var(--paper);background-image:linear-gradient(rgba(20,33,61,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(20,33,61,.06) 1px,transparent 1px);background-size:28px 28px}
h1,h2,h3{font-family:'Bricolage Grotesque',system-ui,sans-serif;line-height:1.05;margin:0}
.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
header{padding:56px 0 30px}
h1{font-size:clamp(40px,8vw,84px);font-weight:800;letter-spacing:-.03em}
h1 span{background:var(--yl);padding:0 .15em;border:3px solid var(--ink);border-radius:12px;display:inline-block;transform:rotate(-2deg);box-shadow:5px 5px 0 var(--ink)}
header p{max-width:560px;font-size:19px;margin:18px 0 22px}
.card{background:#fff;border:2.5px solid var(--ink);border-radius:16px;box-shadow:5px 5px 0 var(--ink)}
button{font:600 15px Figtree,sans-serif;color:var(--ink);background:#fff;border:2.5px solid var(--ink);border-radius:12px;padding:9px 16px;cursor:pointer;box-shadow:3px 3px 0 var(--ink);transition:transform .08s,box-shadow .08s}
button:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 var(--ink)}
button:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--ink)}
button.go{background:var(--or);color:#fff;font-size:18px;padding:11px 26px}
button.on{background:var(--yl)}
:focus-visible{outline:3px solid var(--bl);outline-offset:2px}
section{margin:44px 0}
h2{font-size:clamp(28px,5vw,40px);margin-bottom:6px}
.sub{margin:0 0 20px;max-width:640px}
#stage{padding:12px}
canvas{display:block;width:100%;height:clamp(260px,46vw,430px);border-radius:10px;border:2.5px solid var(--ink)}
.row{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}
.ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px 22px;margin:16px 4px}
.ctl label{font-weight:600;font-size:14px;display:block}
.ctl output{float:right;font-family:'Bricolage Grotesque';font-size:18px}
input[type=range]{width:100%;accent-color:var(--or);height:28px}
.chips button{padding:6px 12px;font-size:14px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:6px}
.stat{border:2px solid var(--ink);border-radius:12px;padding:8px 12px;background:var(--paper)}
.stat small{display:block;font-size:12px;opacity:.7}
.stat b{font:800 22px 'Bricolage Grotesque'}
.stat.big{background:var(--yl)}
#msg{font-weight:600;min-height:26px;margin:4px 4px 0}
.tog{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;font-weight:600;margin:4px}
.tog label{cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}
.idea{padding:18px}
.idea i{font-style:normal;font-size:30px}
.idea h3{font-size:21px;margin:6px 0}
.idea p{margin:0 0 12px;font-size:15px}
#math{padding:20px;font:15px/1.9 'Bricolage Grotesque',monospace}
#math b{background:var(--yl);padding:1px 6px;border-radius:6px}
#math em{font-style:normal;color:var(--tl);font-weight:800}
#quiz{padding:22px}
#quiz .opt{display:block;width:100%;text-align:left;margin:9px 0}
#quiz .ok{background:#b9f0d8}#quiz .no{background:#ffc2c2}
.pts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px 26px;padding:0;list-style:none}
.pts li{padding-left:34px;position:relative}
.pts li:before{content:"\2714";position:absolute;left:0;top:0;width:24px;height:24px;background:var(--tl);color:#fff;border:2px solid var(--ink);border-radius:50%;text-align:center;font-size:13px;line-height:20px}
footer{text-align:center;padding:30px 0 50px;font-size:14px;opacity:.7}
</style>
</head>
<body>
<div class="wrap">
<header>
<h1>Throw things.<br>Learn <span>physics.</span></h1>
<p>Aim the cannon, change the planet, hit the target, and watch exactly why the path is a parabola.</p>
<button class="go" onclick="document.getElementById('lab').scrollIntoView({behavior:'smooth'})">Start launching</button>
</header>

<section id="lab">
<div class="card" id="stage">
<canvas id="cv" aria-label="Projectile simulation"></canvas>
<div id="msg" aria-live="polite">Pick your settings and press Launch (or hit Space).</div>
<div class="ctl">
<div><label for="v">Launch speed <output id="vo">25 m/s</output></label><input type="range" id="v" min="5" max="50" value="25"></div>
<div><label for="a">Launch angle <output id="ao">45°</output></label><input type="range" id="a" min="0" max="90" value="45"></div>
<div><label for="h">Launch height <output id="ho">0 m</output></label><input type="range" id="h" min="0" max="40" value="0"></div>
</div>
<div class="row chips" id="planets">
<button data-p="earth" class="on">Earth 9.8</button><button data-p="moon">Moon 1.6</button><button data-p="mars">Mars 3.7</button><button data-p="jup">Jupiter 24.8</button>
</div>
<div class="tog">
<label><input type="checkbox" id="vec" checked> Velocity arrows</label>
<label><input type="checkbox" id="gh" checked> Keep old shots</label>
<label><input type="checkbox" id="drag"> Air resistance</label>
<label><input type="checkbox" id="slow"> Slow motion</label>
</div>
<div class="row">
<button class="go" id="launch">Launch</button>
<button id="clear">Clear shots</button>
<button id="chal">Target challenge</button>
<span id="score" style="align-self:center;font-weight:800"></span>
</div>
<div class="stats">
<div class="stat big"><small>Range</small><b id="sR">0</b></div>
<div class="stat big"><small>Max height</small><b id="sH">0</b></div>
<div class="stat big"><small>Flight time</small><b id="sT">0</b></div>
<div class="stat"><small>Time now</small><b id="lT">0</b></div>
<div class="stat"><small>Horizontal vx</small><b id="lX">0</b></div>
<div class="stat"><small>Vertical vy</small><b id="lY">0</b></div>
<div class="stat"><small>Speed</small><b id="lS">0</b></div>
</div>
</div>
</section>

<section>
<h2>Try these experiments</h2>
<p class="sub">Each button sets up and fires shots for you. Watch the old paths stay on screen.</p>
<div class="grid">
<div class="card idea"><i>&#127919;</i><h3>Same range, two angles</h3><p>Fire 30° and 60° back to back. Different paths, same landing spot.</p><button onclick="seq([{a:30},{a:60}])">Run it</button></div>
<div class="card idea"><i>&#127756;</i><h3>One shot, four planets</h3><p>Same speed and angle on Earth, Mars, the Moon, and Jupiter.</p><button onclick="seq([{pl:'earth'},{pl:'mars'},{pl:'moon'},{pl:'jup'}],{v:25,a:45,h:0})">Run it</button></div>
<div class="card idea"><i>&#127956;</i><h3>Cliff launch</h3><p>Start 30 m up. The ball keeps flying after it passes the launch height.</p><button onclick="seq([{}],{v:15,a:20,h:30,pl:'earth'})">Run it</button></div>
<div class="card idea"><i>&#127788;</i><h3>What air does</h3><p>Same shot with and without air resistance. Real range is shorter.</p><button onclick="seq([{d:0},{d:1}],{v:40,a:45,h:0,pl:'earth'})">Run it</button></div>
</div>
</section>

<section>
<h2>The math, live</h2>
<p class="sub">These numbers use your current sliders. Move a slider and the working updates.</p>
<div class="card" id="math"></div>
</section>

<section>
<h2>What to remember</h2>
<ul class="pts card" style="padding:22px 22px 22px 22px">
<li>Horizontal and vertical motion are independent. Time is the only link between them.</li>
<li>Horizontal: no force, so constant velocity <b>vx = v cos&theta;</b>.</li>
<li>Vertical: constant downward acceleration <b>g</b>, so <b>vy = v sin&theta; &minus; gt</b>.</li>
<li>At the top, vy = 0 but vx is unchanged. Acceleration is still g.</li>
<li>Range on level ground: <b>R = v&sup2; sin2&theta; / g</b>. Maximum at 45°.</li>
<li>&theta; and 90° &minus; &theta; give the same range. Doubling speed gives 4&times; the range.</li>
<li>Mass doesn't appear in any equation. Heavy and light objects follow the same path.</li>
<li>Air resistance shortens the range and makes the path asymmetric.</li>
</ul>
</section>

<section>
<h2>Test yourself</h2>
<div class="card" id="quiz"></div>
</section>
<footer>Built for curious students. Press Space to launch, arrow keys to tune the angle and speed.</footer>
</div>

<script>
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cv=$('#cv'),cx=cv.getContext('2d');let W,H;
function rs(){const d=devicePixelRatio||1,r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',rs);rs();
const PL={earth:{g:9.8,s:['#6cc4ff','#fff3cf'],gr:'#4f9d5c',gd:'#3b7a47'},moon:{g:1.6,s:['#04050d','#1c2040'],gr:'#9c9ca8',gd:'#7a7a86'},mars:{g:3.7,s:['#6e2a1c','#f4ab72'],gr:'#b8552f',gd:'#8f3f22'},jup:{g:24.8,s:['#7b4a22','#f6d391'],gr:'#aa7840',gd:'#86592c'}};
const st={v:25,a:45,h:0,pl:'earth',k:0};
let ghosts=[],cur=null,tm=0,run=false,tgt=null,sc=3,queue=[],last=0,score=0,streak=0,parts=[];
const stars=Array.from({length:60},()=>[Math.random(),Math.random()*.7,Math.random()*1.6+.4]);
const cols=['#ff6b35','#ffc93c','#1fb5a8','#ff8fab','#4d8bff'];
function sim(p){const g=PL[p.pl].g,r=p.a*Math.PI/180;let x=0,y=p.h,vx=p.v*Math.cos(r),vy=p.v*Math.sin(r),t=0,mh=y,i=0,dt=.004,pts=[[0,y,0,vx,vy]];
while(t<90){const s=Math.hypot(vx,vy);vx-=p.k*s*vx*dt;vy+=(-g-p.k*s*vy)*dt;const ny=y+vy*dt,nx=x+vx*dt;t+=dt;
if(ny<0){const f=y/(y-ny);x+=vx*dt*f;t-=dt*(1-f);pts.push([x,0,t,vx,vy]);y=0;break}
x=nx;y=ny;mh=Math.max(mh,y);if(++i%5==0)pts.push([x,y,t,vx,vy])}
return{pts,R:x,H:mh,T:t,p:{...p}}}
const at=(c,t)=>{const a=c.pts;let i=0;while(i<a.length-2&&a[i+1][2]<t)i++;const u=a[i],w=a[i+1]||u,f=w[2]>u[2]?Math.min(1,(t-u[2])/(w[2]-u[2])):0;return u.map((q,j)=>q+(w[j]-q)*f)};
let pred=sim(st);
function upd(){st.v=+$('#v').value;st.a=+$('#a').value;st.h=+$('#h').value;st.k=$('#drag').checked?.004:0;
$('#vo').textContent=st.v+' m/s';$('#ao').textContent=st.a+'°';$('#ho').textContent=st.h+' m';
if(!run){pred=sim(st);cur=null;tm=0}
$('#sR').textContent=pred.R.toFixed(1)+' m';$('#sH').textContent=pred.H.toFixed(1)+' m';$('#sT').textContent=pred.T.toFixed(2)+' s';math()}
['#v','#a','#h','#drag'].forEach(s=>$(s).addEventListener('input',upd));
$$('#planets button').forEach(b=>b.onclick=()=>setPl(b.dataset.p));
function setPl(p){st.pl=p;$$('#planets button').forEach(b=>b.classList.toggle('on',b.dataset.p==p));if(!run){pred=sim(st)}upd()}
function setCtl(o){if(o.v!=null)$('#v').value=o.v;if(o.a!=null)$('#a').value=o.a;if(o.h!=null)$('#h').value=o.h;if(o.d!=null)$('#drag').checked=!!o.d;if(o.pl)setPl(o.pl);upd()}
function launch(){if(run)return;if(!$('#gh').checked)ghosts=[];pred=sim(st);cur=pred;tm=0;run=true;$('#msg').textContent=tgt?'Fired. Did it reach the target?':'Fired. Watch the arrows change.'}
$('#launch').onclick=launch;
$('#clear').onclick=()=>{ghosts=[];parts=[]};
$('#slow').onchange=()=>{};
function seq(list,base){if(run)return;ghosts=[];queue=list.slice();if(base)setCtl(base);next()}
function next(){const o=queue.shift();if(!o)return;setCtl(o);setTimeout(launch,350)}
$('#chal').onclick=()=>{if(tgt){tgt=null;$('#chal').classList.remove('on');$('#score').textContent='';$('#msg').textContent='Challenge off.'}else{newT();$('#chal').classList.add('on')}};
function newT(){tgt={x:Math.round(20+Math.random()*70),r:3};ps=0;$('#score').textContent='Score '+score+'  Streak '+streak;$('#msg').textContent='Land on the target at '+tgt.x+' m. Tweak speed and angle.'}
function done(){run=false;ghosts.push(cur);if(ghosts.length>5)ghosts.shift();
const [x]=cur.pts[cur.pts.length-1];for(let i=0;i<36;i++)parts.push({x,y:0,vx:(Math.random()-.5)*14,vy:Math.random()*12,l:1,c:cols[i%5]});
if(tgt){const d=x-tgt.x;if(Math.abs(d)<=tgt.r){const p=100+streak*25;score+=p;streak++;$('#msg').textContent='Direct hit! +'+p+' points. New target placed.';newT()}else{streak=0;$('#msg').textContent='Missed by '+Math.abs(d).toFixed(1)+' m. '+(d<0?'Too short, add speed or adjust angle.':'Too long, ease off the speed.');$('#score').textContent='Score '+score+'  Streak 0'}}
else $('#msg').textContent='Landed at '+x.toFixed(1)+' m after '+cur.T.toFixed(2)+' s.';
if(queue.length)setTimeout(next,900)}
function arrow(x,y,dx,dy,c,l){if(Math.hypot(dx,dy)<5)return;cx.strokeStyle=cx.fillStyle=c;cx.lineWidth=3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+dx,y+dy);cx.stroke();const a=Math.atan2(dy,dx);cx.beginPath();cx.moveTo(x+dx,y+dy);cx.lineTo(x+dx-10*Math.cos(a-.45),y+dy-10*Math.sin(a-.45));cx.lineTo(x+dx-10*Math.cos(a+.45),y+dy-10*Math.sin(a+.45));cx.fill();cx.font='700 12px Figtree';cx.fillText(l,x+dx+6,y+dy-4)}
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;
if(run){tm+=dt*($('#slow').checked?.25:1);if(tm>=cur.T){tm=cur.T;done()}}
const P=PL[st.pl],ML=64,MB=44,MT=26,MR=24;
let mx=Math.max(pred.R,10,tgt?tgt.x+10:0),my=Math.max(pred.H,6);ghosts.forEach(g=>{mx=Math.max(mx,g.R);my=Math.max(my,g.H)});
const tsc=Math.min((W-ML-MR)/(mx*1.08),(H-MB-MT)/(my*1.2));sc+=(tsc-sc)*.12;
const X=m=>ML+m*sc,Y=m=>H-MB-m*sc;
const sk=cx.createLinearGradient(0,0,0,H-MB);sk.addColorStop(0,P.s[0]);sk.addColorStop(1,P.s[1]);cx.fillStyle=sk;cx.fillRect(0,0,W,H);
if(st.pl!='earth'||0){cx.fillStyle='#fff';stars.forEach(s=>{cx.globalAlpha=st.pl=='moon'?.9:.25;cx.fillRect(s[0]*W,s[1]*H,s[2],s[2])});cx.globalAlpha=1}
cx.fillStyle='#ffe27a';cx.beginPath();cx.arc(W-70,60,st.pl=='earth'?28:18,0,7);cx.fill();
cx.fillStyle=P.gr;cx.fillRect(0,H-MB,W,MB);cx.fillStyle=P.gd;cx.fillRect(0,H-MB,W,6);
cx.fillStyle='#14213d';cx.font='600 12px Figtree';cx.textAlign='center';
const stp=[1,2,5,10,20,50,100,200,500].find(s=>s*sc>=64)||500;for(let m=0;X(m)<W-10;m+=stp){cx.fillRect(X(m)-1,H-MB,2,8);cx.fillStyle='#fff';cx.fillText(m+' m',X(m),H-MB+24);cx.fillStyle='#14213d'}
if(tgt){const tx=X(tgt.x),r=tgt.r*sc;[[1,'#fff'],[.66,'#ff6b35'],[.33,'#fff']].forEach(([k,c])=>{cx.fillStyle=c;cx.strokeStyle='#14213d';cx.lineWidth=2;cx.beginPath();cx.ellipse(tx,H-MB+3,r*k,Math.max(5,r*k*.28),0,0,7);cx.fill();cx.stroke()});cx.fillStyle='#14213d';cx.fillRect(tx-1,H-MB-34,3,34);cx.fillStyle='#ff6b35';cx.fillRect(tx+2,H-MB-34,20,12)}
const line=(c,col,w,dash,al)=>{cx.save();cx.globalAlpha=al;cx.strokeStyle=col;cx.lineWidth=w;cx.setLineDash(dash);cx.beginPath();c.pts.forEach((q,i)=>i?cx.lineTo(X(q[0]),Y(q[1])):cx.moveTo(X(q[0]),Y(q[1])));cx.stroke();cx.restore()};
ghosts.forEach((g,i)=>line(g,cols[(i+2)%5],3,[],.55));
if(!run)line(pred,'#14213d',2.5,[2,7],.7);
if(!run||!tgt){cx.textAlign='left';const pk=pred.pts.reduce((a,b)=>b[1]>a[1]?b:a);cx.fillStyle='#14213d';cx.fillRect(X(pk[0])-3,Y(pk[1])-3,6,6);cx.font='700 12px Figtree';cx.fillText('peak '+pred.H.toFixed(1)+' m',X(pk[0])+8,Y(pk[1])-6)}
cx.save();cx.translate(X(0),Y(st.h));if(st.h>0){cx.fillStyle='#8b6b4a';cx.fillRect(-14,0,28,st.h*sc);cx.strokeStyle='#14213d';cx.lineWidth=2.5;cx.strokeRect(-14,0,28,st.h*sc)}
cx.rotate(-st.a*Math.PI/180);cx.fillStyle='#14213d';cx.fillRect(-6,-9,46,18);cx.fillStyle='#ffc93c';cx.fillRect(34,-9,6,18);cx.restore();
cx.fillStyle='#14213d';cx.beginPath();cx.arc(X(0),Y(st.h),13,0,7);cx.fill();
if(cur){const q=at(cur,tm),bx=X(q[0]),by=Y(q[1]);
line({pts:cur.pts.filter(p=>p[2]<=tm).concat([q])},'#ff6b35',4,[],1);
cx.fillStyle='#ff6b35';cx.strokeStyle='#14213d';cx.lineWidth=3;cx.beginPath();cx.arc(bx,by,9,0,7);cx.fill();cx.stroke();
if($('#vec').checked&&tm<cur.T){cx.textAlign='left';const k=2.4;arrow(bx,by,q[3]*k,0,'#0d8a7f','vx');arrow(bx,by,0,-q[4]*k,'#c23b0c','vy');arrow(bx,by,q[3]*k,-q[4]*k,'#2f5fd0','v')}
$('#lT').textContent=tm.toFixed(2)+' s';$('#lX').textContent=q[3].toFixed(1)+' m/s';$('#lY').textContent=q[4].toFixed(1)+' m/s';$('#lS').textContent=Math.hypot(q[3],q[4]).toFixed(1)+' m/s'}
parts=parts.filter(p=>p.l>0);parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=20*dt;if(p.y<0){p.y=0;p.vy*=-.4}p.l-=dt*.9;cx.globalAlpha=Math.max(0,p.l);cx.fillStyle=p.c;cx.fillRect(X(p.x)-3,Y(p.y)-3,6,6)});cx.globalAlpha=1;
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!='range')return;
const m={ArrowUp:['#a',1],ArrowDown:['#a',-1],ArrowRight:['#v',1],ArrowLeft:['#v',-1]}[e.key];
if(e.code=='Space'){e.preventDefault();launch()}else if(m&&e.target.type!='range'){e.preventDefault();const el=$(m[0]);el.value=+el.value+m[1];upd()}});
function math(){const g=PL[st.pl].g,r=st.a*Math.PI/180,vx=st.v*Math.cos(r),vy=st.v*Math.sin(r),T=(vy+Math.sqrt(vy*vy+2*g*st.h))/g,H=st.h+vy*vy/(2*g),R=vx*T,f=n=>n.toFixed(2);
$('#math').innerHTML=`vx = ${st.v} &times; cos ${st.a}° = <b>${f(vx)} m/s</b><br>vy = ${st.v} &times; sin ${st.a}° = <b>${f(vy)} m/s</b><br>Time in air: T = (vy + &radic;(vy&sup2; + 2gh)) / g = <b>${f(T)} s</b><br>Peak: H = h + vy&sup2; / 2g = <b>${f(H)} m</b><br>Range: R = vx &times; T = <b>${f(R)} m</b><br>`+(st.k?`<em>Air resistance is on, so the simulation lands at ${pred.R.toFixed(1)} m instead (${(R-pred.R).toFixed(1)} m short).</em>`:`<em>The simulation gives ${pred.R.toFixed(1)} m. Same answer.</em>`)}
const Q=[['At the very top of the path, which quantity is zero?',['Speed','Vertical velocity vy','Horizontal velocity vx','Acceleration'],1,'The ball stops rising for an instant, so vy = 0. It is still moving sideways at vx.'],
['Which launch angle gives the longest range on level ground (no air)?',['30°','45°','60°','90°'],1,'R = v² sin2θ / g is biggest when sin2θ = 1, so θ = 45°.'],
['You double the launch speed at the same angle. The range becomes...',['2 times','3 times','4 times','8 times'],2,'Range depends on v², so doubling v multiplies it by 4.'],
['One ball is dropped and another is thrown sideways from the same height. Which lands first?',['The dropped ball','The thrown ball','They land together','Depends on mass'],2,'Vertical motion is identical for both. Sideways speed doesn\'t change fall time.'],
['What is the acceleration at the top of the path?',['Zero','g downward','g upward','v² / g'],1,'Gravity never switches off. It is g downward everywhere on the path.']];
let qi=0,qs=0;
function showQ(){const q=$('#quiz');if(qi>=Q.length){q.innerHTML=`<h3>You scored ${qs} out of ${Q.length}</h3><p>${qs>=4?'Strong work. Try the target challenge on Jupiter.':'Run the experiments above, then try again.'}</p><button onclick="qi=0;qs=0;showQ()">Try again</button>`;return}
const d=Q[qi];q.innerHTML=`<h3>${qi+1}. ${d[0]}</h3>`+d[1].map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')+'<p id="fb"></p>';
$$('#quiz .opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;$$('#quiz .opt').forEach(x=>x.disabled=true);$$('#quiz .opt')[d[2]].classList.add('ok');if(i==d[2])qs++;else b.classList.add('no');$('#fb').innerHTML=(i==d[2]?'Correct. ':'Not quite. ')+d[3]+'<br><br><button id="nx">'+(qi<Q.length-1?'Next question':'See score')+'</button>';$('#nx').onclick=()=>{qi++;showQ()}})}
showQ();upd();
</script>
</body>
</html>
