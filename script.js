const ICON={"computer": "M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4", "bulb": "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z", "book": "M2 5c3-1 6-1 10 1 4-2 7-2 10-1v14c-3-1-6-1-10 1-4-2-7-2-10-1zM12 6v14", "team": "M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 20c0-3.5 3-6 6-6s6 2.5 6 6zM15.5 14.2c3 0 5.5 1.8 5.5 5", "clock": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2", "rock": "M6 15c-1-3 0-7 4-8 3-1 7 0 8 3 1 3 0 6-3 7-3 1-8 1-9-2zM9 11l2 2 3-3", "paper": "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5", "scissors": "M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8.2 8.2 20 19M8.2 15.8 20 5", "arrow": "M7 17 17 7M8 7h9v9", "cap": "M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6", "award": "M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13 7 22l5-3 5 3-1.5-9", "pin": "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z", "calendar": "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", "volume": "M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12", "mute": "M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"};const svg=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[n]}"/></svg>`;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$("#av").src=$("#photo").src;$$("[data-i]").forEach(e=>e.innerHTML=svg(e.dataset.i));
const ids=$$(".view").map(v=>v.id),links=$$("nav a"),pill=$("#pill");
let cur="home",busy=false,station=0;
function mv(){const a=$("nav a.on");pill.style.left=a.offsetLeft+"px";pill.style.width=a.offsetWidth+"px"}
function enter(id){
 if(id==="about"){const c=$("#age");let i=0;const s=setInterval(()=>{c.textContent=++i;if(i>=+c.dataset.n)clearInterval(s)},60)}
 $$("#"+id+" .lbl,#"+id+" h3").forEach(e=>scr(e));
 if(id==="goal")$$("#q span").forEach((w,i)=>{w.classList.remove("on");setTimeout(()=>w.classList.add("on"),500+i*65)})}
function go(id){
 if(!ids.includes(id)||id===cur||busy)return;busy=true;
 const a=$("#"+cur),b=$("#"+id);a.classList.remove("active");a.classList.add("leave");
 links.forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+id));mv();station=ids.indexOf(id);window.__kick=3;{const f=$("#fl");f.classList.remove("on");void f.offsetWidth;f.classList.add("on")}swarm();cnt(id);SND.play("whoosh");setTimeout(()=>SND.play("chime"),300);
 setTimeout(()=>{a.classList.remove("leave");scrollTo(0,0);b.classList.add("active");cur=id;busy=false;enter(id)},380);
 history.replaceState(null,"","#"+id)}
links.forEach(l=>l.addEventListener("click",e=>{e.preventDefault();go(l.getAttribute("href").slice(1))}));
$$("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
addEventListener("resize",mv);
addEventListener("load",()=>{mv();const h=location.hash.slice(1);if(h&&h!=="home")go(h)});
const q=$("#q");q.innerHTML=q.textContent.split(" ").map(w=>"<span"+(["knowledge","skills","organization","Information","Technology."].includes(w)?' class="k"':"")+">"+w+"</span>").join(" ");
addEventListener("pointerdown",e=>{const d=document.createElement("div");d.className="ck";d.style.left=e.clientX+"px";d.style.top=e.clientY+"px";document.body.appendChild(d);setTimeout(()=>d.remove(),700);SND.play("click")});
$$(".btn,.go,.chip").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
$$(".lead,.sub").forEach(p=>{p.innerHTML=p.textContent.split(" ").map((w,i)=>`<span class="ww" style="--k:${i}">${w}</span>`).join(" ")});
const sw=$("#sw"),sx=sw.getContext("2d");let sB=[],sRun=false;const noMo=matchMedia("(prefers-reduced-motion: reduce)").matches;
const swSize=()=>{sw.width=innerWidth;sw.height=innerHeight};swSize();addEventListener("resize",swSize);
const BC=v=>window.THEME?THEME.c(v,"bf"):v;
function bfly2(x,y,s,fl,rot,al,ink){sx.save();sx.translate(x,y);sx.rotate(rot);sx.globalAlpha=al;
 for(const m of[1,-1]){sx.save();sx.scale(m*Math.max(.15,Math.abs(Math.cos(fl))),1);
  const g=sx.createRadialGradient(0,0,0,0,0,s);if(ink){g.addColorStop(0,BC("#12306b"));g.addColorStop(1,BC("#020a1c"))}else{g.addColorStop(0,BC("#bfe9ff"));g.addColorStop(1,BC("#0369a1"))}
  sx.fillStyle=g;sx.strokeStyle=ink?BC("#38bdf8"):"#fff";sx.lineWidth=1.2;
  sx.beginPath();sx.moveTo(0,0);sx.bezierCurveTo(s*.1,-s*.9,s,-s,s,-s*.4);sx.bezierCurveTo(s*.9,-s*.05,s*.4,0,0,0);sx.fill();sx.stroke();
  sx.beginPath();sx.moveTo(0,0);sx.bezierCurveTo(s*.5,s*.05,s*.95,s*.35,s*.7,s*.8);sx.bezierCurveTo(s*.4,s*.95,0,s*.6,0,0);sx.fill();sx.stroke();sx.restore()}
 sx.restore()}
function swarm(){return;const n=innerWidth<820?4:6;for(let i=0;i<n;i++)sB.push({x:-40-Math.random()*220,y:innerHeight*(.35+Math.random()*.65),vx:3+Math.random()*3.5,vy:-(.8+Math.random()*1.8),ph:Math.random()*6,s:10+Math.random()*16,ink:i%3===0,l:0,fl:Math.random()*6});if(!sRun){sRun=true;requestAnimationFrame(swTick)}}
function swTick(){sx.clearRect(0,0,sw.width,sw.height);sB=sB.filter(b=>b.x<innerWidth+60&&b.y>-60);
 sB.forEach(b=>{b.l+=.016;b.fl+=.5;b.x+=b.vx;b.y+=b.vy+Math.sin(b.l*5+b.ph)*1.4;bfly2(b.x,b.y,b.s,b.fl,Math.atan2(b.vx,-b.vy),Math.min(1,b.l*3),b.ink)});
 if(sB.length)requestAnimationFrame(swTick);else sRun=false}
function cnt(id){const c=$("#cn");c.textContent=String(ids.indexOf(id)+1).padStart(2,"0");scr($("#cname"),id[0].toUpperCase()+id.slice(1));c.classList.remove("pk");void c.offsetWidth;c.classList.add("pk")}
$$(".g>p:not(.q)").forEach(p=>{p.innerHTML=p.textContent.split(" ").map((w,i)=>`<span class="wr" style="--k:${i}">${w}</span>`).join(" ")});
function scr(el,txt){if(noMo)return;const full=txt||(el.dataset.o=el.dataset.o||el.textContent),ch="01<>/{}#$%";let f=0;clearInterval(el._s);el._s=setInterval(()=>{f++;const k=Math.floor(f/1.4);el.textContent=full.split("").map((c,i)=>c===" "||i<k?c:ch[Math.floor(Math.random()*ch.length)]).join("");if(k>=full.length){clearInterval(el._s);el.textContent=full}},35)}
const SND=(()=>{let ac,mg,on=true;const init=()=>{if(ac){if(ac.state==="suspended")ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=.55;mg.connect(ac.destination)}catch(e){}};
const T=(f,t=0,d=.15,ty="sine",v=.15,f2)=>{if(!ac||!on)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.008);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(mg);o.start(s);o.stop(s+d+.05)};
const N=(t=0,d=.3,f0=800,f1=3000,v=.12,q=2)=>{if(!ac||!on)return;const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;const bp=ac.createBiquadFilter();bp.type="bandpass";bp.Q.value=q;const s0=ac.currentTime+t;bp.frequency.setValueAtTime(f0,s0);bp.frequency.exponentialRampToValueAtTime(f1,s0+d);const g=ac.createGain();g.gain.setValueAtTime(0,s0);g.gain.linearRampToValueAtTime(v,s0+d*.3);g.gain.exponentialRampToValueAtTime(.0001,s0+d);s.connect(bp);bp.connect(g);g.connect(mg);s.start(s0)};
const S={click:()=>{T(880,0,.09,"sine",.12,1320);T(1320,.05,.1,"sine",.08)},hover:()=>T(1500,0,.04,"sine",.035),
whoosh:()=>N(0,.55,300,2600,.16,1.2),chime:()=>[1046,1318,1568,2093].forEach((f,i)=>{T(f,i*.07,.5,"triangle",.09);T(f*2,i*.07,.3,"sine",.03)}),
heart:()=>{T(110,0,.18,"sine",.35,55);T(100,.17,.22,"sine",.3,50)},flutter:()=>{for(let i=0;i<5;i++)N(i*.07,.08,2500,3500,.07,3)},
flip:()=>{N(0,.16,600,2200,.1,1);T(700,0,.08,"sine",.06,1000)},
bell:(i=0)=>{const f=[523,587,659,784,880,1047,1175][i%7];T(f,0,.9,"sine",.15);T(f*2.4,0,.5,"sine",.05);T(f*3,0,.3,"sine",.03)},
win:()=>[523,659,784,1046,1318].forEach((f,i)=>T(f,i*.09,.45,"triangle",.14)),lose:()=>{T(330,0,.25,"sawtooth",.07,220);T(247,.22,.35,"sawtooth",.06,165)},
draw:()=>{T(523,0,.18,"sine",.1);T(523,.2,.18,"sine",.1)},tick:h=>T(h?1100:700,0,.1,"square",.05),key:(i=0)=>T(600+i*40,0,.07,"triangle",.1,900)};
return{init,play:(n,a)=>{init();S[n]&&S[n](a)}}})();
["pointerdown","keydown","touchstart"].forEach(ev=>addEventListener(ev,()=>SND.init(),{passive:true}));
let lastH=null;document.addEventListener("pointerover",e=>{const t=e.target.closest&&e.target.closest("a,button,.fc,.chip,.pj");if(t&&t!==lastH)SND.play("hover");lastH=t||null});
const roles=["BSIT Student","Aspiring IT Professional","Quick Learner"];let ri=0,ci=0,d=false;
(function t(){const w=roles[ri];$("#typed").textContent=w.slice(0,ci);
 if(!d&&ci===w.length){d=true;return setTimeout(t,1400)}
 if(d&&ci===0){d=false;ri=(ri+1)%roles.length}
 ci+=d?-1:1;setTimeout(t,d?35:85)})();
$$(".t3").forEach(t=>{t.addEventListener("pointermove",e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 t.style.setProperty("--ry",(x-.5)*5+"deg");t.style.setProperty("--rx",(.5-y)*5+"deg");t.style.setProperty("--x",x*100+"%");t.style.setProperty("--y",y*100+"%")});
 t.addEventListener("pointerleave",()=>{t.style.setProperty("--rx","0deg");t.style.setProperty("--ry","0deg")})});
$$("h2").forEach(e=>{let j=0;(function sp(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))f.append(w);else{const s=document.createElement("span");s.className="w";s.style.setProperty("--j",j++);s.textContent=w;f.append(s)}});c.replaceWith(f)}else sp(c)})})(e)});

{const lay=["C f","± f","% f","÷ o","7","8","9","× o","4","5","6","− o","1","2","3","+ o","0 w",". ","= e"];
 $("#kk").innerHTML=lay.map(l=>{const[a,c]=l.split(" ");return`<i class="${c||""}" data-k="${a}">${a}</i>`}).join("");
 const seq=[["","7","7"],["","78","7"],["78 ×","78","×"],["78 ×","6","6"],["78 × 6","468","="]];let si=0;
 setInterval(()=>{const s=seq[si++%seq.length];$("#mh").textContent=s[0];$("#md").textContent=s[1];const b=$("#kk").querySelector(`[data-k="${s[2]}"]`);if(b){b.classList.remove("hit");void b.offsetWidth;b.classList.add("hit")}},900);
 const em=["✊","✋","✌️"];["#e1","#e2"].forEach(i=>{const e=$(i);e.parentElement.addEventListener("animationiteration",()=>{e.textContent=em[Math.floor(Math.random()*3)]})})}
$$(".fc").forEach(c=>{c.tabIndex=0;c.setAttribute("role","button");c.onclick=()=>{SND.play("flip");c.classList.toggle("flip")};c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();c.click()}}});
$$(".chip").forEach(c=>c.onclick=()=>{$$(".chip").forEach(x=>x.classList.toggle("on",x===c));$$("h2").forEach(e=>{let j=0;(function sp(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w))f.append(w);else{const s=document.createElement("span");s.className="w";s.style.setProperty("--j",j++);s.textContent=w;f.append(s)}});c.replaceWith(f)}else sp(c)})})(e)});
$$(".fc").forEach(s=>s.classList.toggle("hide",c.dataset.f!=="all"&&s.dataset.c!==c.dataset.f))});
$("#f").onsubmit=ev=>{ev.preventDefault();location.href="mailto:divinemarieparedes@gmail.com?subject="+encodeURIComponent("Portfolio message from "+$("#n").value)+"&body="+encodeURIComponent($("#m").value+"\n\n— "+$("#n").value+" ("+$("#e").value+")")};

/* ============ REAL 3D SCENE ============ */
(function(){
/* The 3D scene can lose its WebGL context (GPU reset, driver hiccup, too much GPU load,
   switching tabs). When that happens the browser blanks the canvas and the 3D objects vanish.
   We rebuild the whole scene on a fresh canvas instead of leaving it empty. */
let gen=0,tries=0,waiting=false;
function fallback(){gen++;document.body.style.background="radial-gradient(circle at 70% 30%,#0b2a5c,#030a1c)";const c=$("#gl");if(c)c.style.display="none"}
function restart(){
 if(waiting)return;
 if(document.hidden){waiting=true;document.addEventListener("visibilitychange",function v(){if(document.hidden)return;document.removeEventListener("visibilitychange",v);waiting=false;restart()});return}
 if(tries>=6)return fallback();
 const old=$("#gl"),nc=document.createElement("canvas");nc.id="gl";old.replaceWith(nc);boot()}
function boot(){
tries++;const ME=++gen,live=()=>ME===gen;
try{
if(!window.THREE)throw "no-three";
const cv=$("#gl"),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"});
cv.addEventListener("webglcontextlost",e=>{e.preventDefault();if(!live())return;gen++;setTimeout(restart,500)},false);
setTimeout(()=>{if(live())tries=0},20000); // stayed healthy for 20s: reset the retry budget
R.setPixelRatio(1);R.shadowMap.enabled=false;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputEncoding=THREE.sRGBEncoding;
const S=new THREE.Scene();S.background=new THREE.Color(0x030a1c);S.fog=new THREE.FogExp2(0x030a1c,.04);
const cam=new THREE.PerspectiveCamera(42,1,.1,300);
const cvs=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
// environment for realistic reflections
const env=cvs(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#0b2a5c");gr.addColorStop(.5,"#0f4c96");gr.addColorStop(1,"#020814");g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.fillStyle="#9bd4f5";[[90,60,70,30],[300,50,120,20],[430,90,50,40]].forEach(a=>{g.filter="blur(8px)";g.fillRect(...a)})});
env.mapping=THREE.EquirectangularReflectionMapping;
const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromEquirectangular(env).texture;
// lights
S.add(new THREE.HemisphereLight(0x7dd3fc,0x020814,.35));
const key=new THREE.DirectionalLight(0xffffff,1.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});key.shadow.bias=-.0004;S.add(key,key.target);
const rim=new THREE.PointLight(0x38bdf8,20,30);S.add(rim);
// floor
const floor=new THREE.Mesh(new THREE.PlaneGeometry(900,80),new THREE.MeshStandardMaterial({color:0x04122b,metalness:.5,roughness:.4}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const grid=new THREE.GridHelper(900,450,0x38bdf8,0x0e4a80);grid.position.y=.01;grid.material.transparent=true;grid.material.opacity=.14;S.add(grid);
const M=(c,m=.9,r=.25,e)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e||0,envMapIntensity:.7});
const sh=o=>{o.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}});return o};
const X=i=>i*14;const st=[];for(let i=0;i<7;i++){const g=new THREE.Group();g.position.x=X(i);S.add(g);st.push(g)}
const SCRN=(()=>{const c=document.createElement("canvas");c.width=760;c.height=480;const x=c.getContext("2d"),tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
const L=["const portfolio = {","  name: 'Divine Marie D. Paredes',","  course: 'BS Information Technology',","  location: 'Ozamis City',","  goal: 'learn, build, grow',","};","portfolio.start();"],tot=L.join("").length;
return{tex,draw(t){const g=x.createLinearGradient(0,0,760,480);g.addColorStop(0,"#1a0f4a");g.addColorStop(.55,"#0a3a8a");g.addColorStop(1,"#0ea5e9");x.fillStyle=g;x.fillRect(0,0,760,480);
x.fillStyle="rgba(255,255,255,.08)";x.fillRect(0,0,760,40);["#fb7185","#fbbf24","#34d399"].forEach((cl,i)=>{x.fillStyle=cl;x.beginPath();x.arc(24+i*24,20,7,0,7);x.fill()});
x.font="24px monospace";const n=Math.floor(t*16)%(tot+34);let k=0,cx=30,cy=90;
L.forEach((ln,i)=>{const ty=Math.max(0,Math.min(ln.length,n-k));k+=ln.length;x.fillStyle=i%2?"#cfe9ff":"#7dd3fc";x.fillText(ln.slice(0,ty),30,90+i*40);if(ty>0&&ty<=ln.length){cx=30+ty*14.4;cy=90+i*40}});
if(Math.floor(t*2.5)%2){x.fillStyle="#38bdf8";x.fillRect(cx+2,cy-20,12,26)}
x.fillStyle="rgba(125,211,252,.07)";x.fillRect(0,(t*120)%480,760,8);tex.needsUpdate=true}}})();
// ===== REALISTIC OBJECTS =====
const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const rbox=(w,h,d,r,b)=>{const g=new THREE.ExtrudeGeometry(rr(w-2*b,h-2*b,Math.max(r-b,.001)),{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:10});g.translate(0,0,-(d-2*b)/2);return g};
const alu=(c=0xaeb9ca,r=.3)=>new THREE.MeshStandardMaterial({color:c,metalness:1,roughness:r});
const blk=(c=0x070c1a,r=.55)=>new THREE.MeshStandardMaterial({color:c,metalness:.2,roughness:r});
const cyl=(a,b,l,m,seg=32)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,l,seg),m);
// 0 LAPTOP
{const g=st[0],L=new THREE.Group();
 const bg=rbox(4,2.7,.16,.12,.04);bg.rotateX(-Math.PI/2);const base=new THREE.Mesh(bg,alu());base.position.y=.08;L.add(base);
 const well=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.55),blk(0x060b18,.7));well.rotation.x=-Math.PI/2;well.position.set(0,.166,-.28);L.add(well);
 const gl=new THREE.Mesh(new THREE.PlaneGeometry(3.5,1.45),new THREE.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.3}));gl.rotation.x=-Math.PI/2;gl.position.set(0,.17,-.28);L.add(gl);
 const keys=new THREE.InstancedMesh(new THREE.BoxGeometry(.21,.05,.2),new THREE.MeshStandardMaterial({color:0x111c36,roughness:.45,metalness:.3}),70),mt=new THREE.Matrix4();
 let n=0;for(let a=0;a<5;a++)for(let k=0;k<14;k++){mt.setPosition(-1.69+k*.26,.2,-.88+a*.25);keys.setMatrixAt(n++,mt)}L.add(keys);
 const tpd=new THREE.Mesh(rbox(1.3,.75,.02,.06,.008),alu(0xc7d3e4,.2));tpd.geometry.rotateX(-Math.PI/2);tpd.position.set(0,.17,.95);L.add(tpd);
 [[-1.8,-1.15],[1.8,-1.15],[-1.8,1.15],[1.8,1.15]].forEach(p=>{const f=cyl(.08,.08,.04,blk(0x05070f,.9),12);f.position.set(p[0],-.01,p[1]);L.add(f)});
 const lid=new THREE.Group();lid.position.set(0,.17,-1.34);
 const back=new THREE.Mesh(rbox(4,2.6,.1,.12,.04),alu());back.position.y=1.3;lid.add(back);
 const bez=new THREE.Mesh(rbox(3.9,2.5,.03,.1,.012),blk(0x03050c,.25));bez.position.set(0,1.3,.062);lid.add(bez);
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(3.7,2.28),new THREE.MeshBasicMaterial({map:SCRN.tex}));scr.position.set(0,1.3,.082);lid.add(scr);
 const logo=new THREE.Mesh(new THREE.CircleGeometry(.17,32),new THREE.MeshBasicMaterial({color:0xff9ec7,side:THREE.DoubleSide}));logo.position.set(0,1.3,-.056);logo.rotation.y=Math.PI;lid.add(logo);
 const hg=cyl(.06,.06,3.4,alu(0x6b7a91,.4),16);hg.rotation.z=Math.PI/2;lid.add(hg);
 lid.rotation.x=-.28;L.add(lid);
 const lg=new THREE.PointLight(0x7dd3fc,8,9);lg.position.set(0,1.6,1.6);L.add(lg);
 L.position.y=.3;g.add(sh(L));g.userData.f=t=>{if((SCRN.n=(SCRN.n||0)+1)%3===0)SCRN.draw(t);L.position.y=.3+Math.sin(t)*.05;L.rotation.y=Math.sin(t*.5)*.1-.3;gl.material.color.setHSL((t*.06)%1,.85,.7)}}
// 1 FRAMED PORTRAIT
{const g=st[1],F=new THREE.Group();
 const fs=rr(3,3.6,.12);fs.holes.push(rr(2.5,3.1,.06));
 const fg=new THREE.ExtrudeGeometry(fs,{depth:.18,bevelEnabled:true,bevelThickness:.04,bevelSize:.04,bevelSegments:3,curveSegments:10});fg.translate(0,0,-.09);
 F.add(new THREE.Mesh(fg,new THREE.MeshStandardMaterial({color:0xe0a0b8,metalness:.95,roughness:.22})));
 const mat=new THREE.Mesh(new THREE.PlaneGeometry(2.62,3.22),new THREE.MeshStandardMaterial({color:0xdfe9f5,roughness:.9}));mat.position.z=-.03;F.add(mat);
 const tx=new THREE.Texture($("#photo"));tx.encoding=THREE.sRGBEncoding;tx.repeat.set(.8125,1);tx.offset.set(.09375,0);if($("#photo").complete)tx.needsUpdate=true;else $("#photo").addEventListener("load",()=>tx.needsUpdate=true);
 const ph=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.83),new THREE.MeshBasicMaterial({map:tx}));ph.position.z=.005;F.add(ph);
 const gls=new THREE.Mesh(new THREE.PlaneGeometry(2.5,3.1),new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0,transparent:true,opacity:.1,clearcoat:1,depthWrite:false}));gls.position.z=.05;F.add(gls);
 [-1,1].forEach(s=>{const lg=new THREE.Mesh(new THREE.BoxGeometry(.09,3.5,.09),alu(0xc79ab8,.3));lg.position.set(s*1.0,-.15,-.58);lg.rotation.x=.3;F.add(lg)});
 F.position.y=2.25;g.add(sh(F));
 const pl=cyl(.95,1.15,.2,alu(0x8b6fb0,.3),64);pl.position.y=.26;pl.receiveShadow=true;g.add(pl);
 g.userData.f=t=>{F.position.y=2.25+Math.sin(t*.8)*.04}}
// 2 SKILL CUBES (glass acrylic around glowing icon cubes)
{const g=st[2],R2=new THREE.Group();const it=[["computer","Computer"],["bulb","Logic"],["book","Learner"],["team","Teamwork"],["clock","Time"]];
 const PC=[["#0b3a7a","#0ea5e9"],["#8a1c5a","#ff7ab0"],["#3b2a8a","#a78bfa"],["#0f6b55","#5eead4"],["#9a4a14","#fdba74"]];
 const cubes=it.map((s,ci)=>{const t=cvs(256,256,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,PC[ci][0]);gr.addColorStop(1,PC[ci][1]);c.fillStyle=gr;c.fillRect(0,0,w,h);c.strokeStyle="#7dd3fc";c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);
   c.save();c.translate(64,28);c.scale(5.5,5.5);c.lineWidth=1.5;c.lineCap="round";c.lineJoin="round";c.strokeStyle="#cfeeff";c.stroke(new Path2D(ICON[s[0]]));c.restore();c.fillStyle="#fff";c.font="bold 34px sans-serif";c.textAlign="center";c.fillText(s[1],128,222)});
  const G=new THREE.Group();G.add(new THREE.Mesh(new THREE.BoxGeometry(1.25,1.25,1.25),new THREE.MeshStandardMaterial({map:t,emissive:0x0a2a5a,emissiveMap:t,emissiveIntensity:.7,roughness:.4})));
  G.add(new THREE.Mesh(rbox(1.55,1.55,1.55,.2,.07),new THREE.MeshPhysicalMaterial({color:[0xa8dcff,0xffc2dc,0xd9ccff,0xb8f5e6,0xffd8b0][ci],metalness:.1,roughness:.04,clearcoat:1,transparent:true,opacity:.2,envMapIntensity:1.6,depthWrite:false})));
  R2.add(G);return G});
 R2.position.y=2.1;g.add(sh(R2));
 g.userData.f=t=>{R2.rotation.y=t*.25;cubes.forEach((m,i)=>{const a=i/5*Math.PI*2;m.position.set(Math.cos(a)*2.9,Math.sin(t+i)*.2,Math.sin(a)*2.9);m.rotation.y=-t*.25+Math.sin(t*.7+i)*.3;m.rotation.x=Math.sin(t*.5+i)*.12})}}
// 3 GRADUATION CAP
{const g=st[3],C=new THREE.Group(),cloth=new THREE.MeshStandardMaterial({color:0x0a1a3a,roughness:.88,metalness:0});
 const bd=new THREE.Mesh(rbox(3.3,3.3,.1,.05,.02),cloth);bd.geometry.rotateX(-Math.PI/2);bd.position.y=.45;C.add(bd);
 const cr=cyl(1,1.12,.85,cloth,48);cr.position.y=-.02;C.add(cr);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(1.12,.05,12,64),cloth);rim.rotation.x=Math.PI/2;rim.position.y=-.44;C.add(rim);
 const bt=new THREE.Mesh(new THREE.SphereGeometry(.11,24,24),alu(0xf5c97a,.25));bt.position.y=.52;C.add(bt);
 const silk=new THREE.MeshStandardMaterial({color:0xff7fb2,roughness:.35,metalness:.1});
 const cord=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,.55,0),new THREE.Vector3(.5,.58,.5),new THREE.Vector3(1.1,.53,1.1),new THREE.Vector3(1.55,.2,1.55),new THREE.Vector3(1.6,-.25,1.6)]),30,.028,8),silk);C.add(cord);
 const tas=new THREE.Group();tas.position.set(1.6,-.25,1.6);
 const cap=cyl(.07,.1,.16,alu(0xf5c97a,.25),16);tas.add(cap);
 for(let i=0;i<28;i++){const a=i/28*6.283,s=cyl(.008,.008,.62,silk,5);s.position.set(Math.cos(a)*.06,-.38,Math.sin(a)*.06);s.rotation.set(Math.sin(a)*.06,0,-Math.cos(a)*.06);tas.add(s)}
 C.add(tas);C.position.y=2.2;C.rotation.y=.6;g.add(sh(C));
 g.userData.f=t=>{C.rotation.y=.6+t*.35;C.position.y=2.2+Math.sin(t)*.12;C.rotation.z=Math.sin(t*.7)*.06;tas.rotation.z=Math.sin(t*2)*.08}}
// 4 ARCHERY TARGET
{const g=st[4],T=new THREE.Group();
 const straw=cyl(2.05,2.05,.35,new THREE.MeshStandardMaterial({color:0x4a4030,roughness:1}),64);straw.rotation.x=Math.PI/2;T.add(straw);
 [[1.9,0xf1f6ff],[1.5,0xff9ec7],[1.1,0xc4b5fd],[.7,0x38bdf8],[.32,0xffffff]].forEach(([r,c],i)=>{const d=cyl(r,r,.04,new THREE.MeshStandardMaterial({color:c,roughness:.7,metalness:.05}),64);d.rotation.x=Math.PI/2;d.position.z=.19+i*.012;T.add(d)});
 const rm=new THREE.Mesh(new THREE.TorusGeometry(2.05,.07,12,80),alu(0x1b3f73,.35));rm.position.z=.0;T.add(rm);
 const arrow=new THREE.Group(),shaft=cyl(.028,.028,3.1,alu(0xdbeafe,.25),10);shaft.rotation.x=Math.PI/2;shaft.position.z=1.6;arrow.add(shaft);
 const tip=new THREE.Mesh(new THREE.ConeGeometry(.06,.25,12),alu(0xcbd5e1,.2));tip.rotation.x=-Math.PI/2;tip.position.z=.07;arrow.add(tip);
 for(let i=0;i<3;i++){const v=new THREE.Mesh(new THREE.PlaneGeometry(.5,.18),new THREE.MeshStandardMaterial({color:i?0xf1f6ff:0xff9ec7,side:THREE.DoubleSide,roughness:.6}));v.position.z=2.95;v.rotation.z=i*Math.PI*2/3;v.geometry.translate(0,.09,0);v.rotation.y=Math.PI/2;arrow.add(v)}
 arrow.position.set(.28,.22,.22);arrow.rotation.set(-.1,.3,0);T.add(arrow);
 for(let i=0;i<3;i++){const a=i/3*6.283+Math.PI/2,l=cyl(.06,.06,4,alu(0x24457a,.4),10);l.position.set(Math.cos(a)*.9,-1.0,-.9);l.rotation.set(.0,0,Math.cos(a)*.18);l.rotation.x=-.25;T.add(l)}
 T.position.y=2.6;g.add(sh(T));
 g.userData.f=t=>{T.rotation.y=Math.sin(t*.5)*.35;T.position.y=2.6+Math.sin(t*.9)*.06;arrow.rotation.z=Math.sin(t*13)*.01*Math.max(0,1-((t%5)/1.2))}}
// 5 WORKS (pedestal for the glowing butterfly)
{const g=st[5],p1=cyl(1.5,1.7,.3,alu(0x0c2a5c,.25),64),p2=cyl(1.1,1.3,.3,alu(0x8b6fb0,.2),64);p1.position.y=.3;p2.position.y=.6;g.add(sh(p1),sh(p2))}
// 6 GLOBE
{const g=st[6],B=new THREE.Group(),Rd=1.6;
 const ball=new THREE.Mesh(new THREE.SphereGeometry(Rd,64,64),new THREE.MeshPhysicalMaterial({color:0x2a3f9e,metalness:.2,roughness:.22,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.1}));
 const p=[];for(let la=-60;la<=60;la+=30){const y=Math.sin(la*Math.PI/180)*Rd*1.003,r=Math.cos(la*Math.PI/180)*Rd*1.003;for(let i=0;i<64;i++){const a=i/64*6.2832,b=(i+1)/64*6.2832;p.push(new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),new THREE.Vector3(Math.cos(b)*r,y,Math.sin(b)*r))}}
 for(let lo=0;lo<180;lo+=30){const c=lo*Math.PI/180;for(let i=0;i<64;i++){const a=i/64*6.2832,b=(i+1)/64*6.2832,f=t=>new THREE.Vector3(Math.cos(t)*Rd*1.003*Math.cos(c),Math.sin(t)*Rd*1.003,Math.cos(t)*Rd*1.003*Math.sin(c));p.push(f(a),f(b))}}
 const grat=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineBasicMaterial({color:0xc4b5fd,transparent:true,opacity:.55}));
 const globe=new THREE.Group();globe.add(ball,grat);
 const pin=new THREE.Group(),pm=new THREE.MeshStandardMaterial({color:0xff5a6a,roughness:.3,metalness:.3,emissive:0x400008});
 const pc=new THREE.Mesh(new THREE.ConeGeometry(.1,.4,16),pm);pc.rotation.x=Math.PI;pc.position.y=.2;const ph=new THREE.Mesh(new THREE.SphereGeometry(.13,20,20),pm);ph.position.y=.46;pin.add(pc,ph);
 pin.position.set(0,Rd*.8,Rd*.6);pin.rotation.x=.64;globe.add(pin);
 const stand=new THREE.Group();const arc=new THREE.Mesh(new THREE.TorusGeometry(Rd+.25,.055,16,80,Math.PI),alu(0xe9b4c8,.28));arc.rotation.z=Math.PI/2;
 const stem=cyl(.07,.07,1.1,alu(0xe9b4c8,.3),16);stem.position.y=-Rd-.5;const foot=cyl(.9,1.05,.14,alu(0x7a4f8a,.28),48);foot.position.y=-Rd-1.05;
 stand.add(arc,stem,foot);
 B.add(stand,globe);B.rotation.z=.2;B.position.y=2.95;g.add(sh(B));
 g.userData.f=t=>{globe.rotation.y=t*.3;B.position.y=2.95+Math.sin(t)*.06}}
// contact shadows
{const k=document.createElement("canvas");k.width=k.height=128;const x=k.getContext("2d"),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,"rgba(0,0,0,.75)");gr.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=gr;x.fillRect(0,0,128,128);const bt=new THREE.CanvasTexture(k);
 st.forEach(g=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.6),new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,opacity:.55}));b.rotation.x=-Math.PI/2;b.position.y=.19;g.add(b)})}
// particles
{const n=140,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=Math.random()*100-8;p[i*3+1]=Math.random()*9;p[i*3+2]=Math.random()*24-12}
 const gm=new THREE.BufferGeometry();gm.setAttribute("position",new THREE.BufferAttribute(p,3));
 S.add(new THREE.Points(gm,new THREE.PointsMaterial({color:0x7dd3fc,size:.05,transparent:true,opacity:.4,depthWrite:false})))}
// ===== FX =====
const gt=c=>{const k=document.createElement("canvas");k.width=k.height=128;const x=k.getContext("2d"),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.25,c);g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(k)};
const glowT=gt("rgba(56,189,248,.55)"),dotT=gt("rgba(125,211,252,.9)");
const spr=(t,s,o)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:o}));m.scale.set(s,s,1);return m};
const PAL=[0x7dd3fc,0xff9ec7,0xc4b5fd,0x86efac,0xfdba74,0x7dd3fc,0xff9ec7],rgba=(c,a)=>`rgba(${c>>16&255},${c>>8&255},${c&255},${a})`,GT=PAL.map(c=>gt(rgba(c,.55)));
const halos=[],waves=[];
st.forEach((g,gi)=>{
 const pd=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.7,.16,64),M(0x08224a,.6,.4));pd.position.y=.08;pd.receiveShadow=true;g.add(pd);
 const rg=new THREE.Mesh(new THREE.TorusGeometry(3.5,.05,12,96),new THREE.MeshBasicMaterial({color:PAL[gi]}));rg.rotation.x=Math.PI/2;rg.position.y=.17;g.add(rg);
 const fl=spr(GT[gi],9,.3);fl.position.y=.3;g.add(fl);
 const hl=spr(GT[gi],6,.22);hl.position.y=2.3;g.add(hl);halos.push(hl)});
const N2=90,sp=new Float32Array(N2*3);for(let i=0;i<N2;i++){sp[i*3]=Math.random()*96-6;sp[i*3+1]=Math.random()*7;sp[i*3+2]=Math.random()*16-8}
const sg=new THREE.BufferGeometry();sg.setAttribute("position",new THREE.BufferAttribute(sp,3));
S.add(new THREE.Points(sg,new THREE.PointsMaterial({map:dotT,size:.35,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.9})));
const stars=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(3,.05),new THREE.MeshBasicMaterial({color:0xbfe9ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.userData={t:Math.random()*4};S.add(m);return m});
const mlight=new THREE.PointLight(0x7dd3fc,5,10);S.add(mlight);let popT=-9;
const WGEO=[],BODY=[];
const mkWing=ty=>{const G=new THREE.Group(),ink=ty===1,bl=ty===2;
 const up=new THREE.Shape();up.moveTo(0,.02);up.bezierCurveTo(.07,.5,.7,.62,1.18,.44);up.bezierCurveTo(1.2,.18,.8,.06,.3,0);up.lineTo(0,.02);
 const lo=new THREE.Shape();lo.moveTo(0,-.02);lo.bezierCurveTo(.33,-.01,.82,-.1,.97,-.36);lo.bezierCurveTo(.9,-.58,.4,-.6,.06,-.22);lo.lineTo(0,-.02);
 const H0=ink?0x12306b:bl?0xfff0f7:0xbfe9ff,H1=ink?0x06173a:bl?0xff9ec7:0x38bdf8,H2=ink?0x020a1c:bl?0x5bb8f0:0x04427a,c0=new THREE.Color(H0),c1=new THREE.Color(H1),c2=new THREE.Color(H2),rim=ink?0x7dd3fc:0xffffff;
 [up,lo].forEach(sh=>{const geo=new THREE.ShapeGeometry(sh,18),p=geo.attributes.position,col=new Float32Array(p.count*3),tmp=new THREE.Color();
  for(let i=0;i<p.count;i++){const d=Math.min(1,Math.hypot(p.getX(i),p.getY(i))/1.2);if(d<.5)tmp.copy(c0).lerp(c1,d*2);else tmp.copy(c1).lerp(c2,(d-.5)*2);col[i*3]=tmp.r;col[i*3+1]=tmp.g;col[i*3+2]=tmp.b}
  geo.setAttribute("color",new THREE.BufferAttribute(col,3));WGEO.push({geo,H:[H0,H1,H2]});
  G.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
  const pts=sh.getPoints(24).map(v=>new THREE.Vector3(v.x,v.y,.006));G.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:rim})))});
 [[.9,.38],[1.02,.3],[.82,-.34],[.62,-.4]].forEach(([x,y])=>{const d=new THREE.Mesh(new THREE.CircleGeometry(.04,10),new THREE.MeshBasicMaterial({color:rim,side:THREE.DoubleSide}));d.position.set(x,y,.008);G.add(d)});
 return G};
const WG=[mkWing(0),mkWing(1),mkWing(2)];
const bf=(ty,s)=>{const g=new THREE.Group(),wr=WG[ty].clone(),wl=WG[ty].clone();wl.scale.x=-1;const bc=ty===1?0x7dd3fc:ty===2?0xff7fb2:0x04122e;
 const bd=new THREE.Mesh(new THREE.CylinderGeometry(.03,.05,.55,8),new THREE.MeshBasicMaterial({color:bc}));BODY.push({m:bd.material,h:bc});
 const an=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.27,0),new THREE.Vector3(-.2,.62,.02),new THREE.Vector3(0,.27,0),new THREE.Vector3(.2,.62,.02)]),new THREE.LineBasicMaterial({color:bc}));BODY.push({m:an.material,h:bc});
 const gl=spr(GT[ty===2?1:ty===1?2:0],3.6,.5);g.add(wr,wl,bd,an,gl);g.scale.setScalar(s);g.userData={wr,wl,gl};return g};
const flies=[];const addF=(i,ty,s,r,y,sp,ph)=>{const g=bf(ty,s);st[i].add(g);flies.push({g,r,y,sp,ph})};
st.forEach((_,i)=>addF(i,[0,2,1,2,0,2,1][i],.75,3.3,2.8,i%2?.5:-.5,i));
addF(0,2,1.5,2.1,3.2,.3,0);addF(5,2,2.4,0,3.3,.25,0);
const pk=new THREE.PointLight(0xff9ec7,6,16);S.add(pk);
// colour customizer: recolour 3D butterflies + accent lights/grid when the theme changes
function recolor(){if(!live()||!window.THEME)return;const C=(h,c)=>new THREE.Color(THEME.hex(h,c)),tmp=new THREE.Color();
 WGEO.forEach(({geo,H})=>{const c0=C(H[0],"bf"),c1=C(H[1],"bf"),c2=C(H[2],"bf"),p=geo.attributes.position,col=geo.attributes.color;
  for(let i=0;i<p.count;i++){const d=Math.min(1,Math.hypot(p.getX(i),p.getY(i))/1.2);if(d<.5)tmp.copy(c0).lerp(c1,d*2);else tmp.copy(c1).lerp(c2,(d-.5)*2);col.setXYZ(i,tmp.r,tmp.g,tmp.b)}col.needsUpdate=true});
 BODY.forEach(b=>b.m.color.set(THEME.hex(b.h,"bf")));
 {const ca=grid.geometry.attributes.color,o=grid.userData.o||(grid.userData.o=ca.array.slice()),A=new THREE.Color(THEME.hex(0x38bdf8)),B=new THREE.Color(THEME.hex(0x0e4a80));for(let i=0;i<ca.count;i++){const k=o[i*3]>.1?A:B;ca.setXYZ(i,k.r,k.g,k.b)}ca.needsUpdate=true}rim.color.set(THEME.hex(0x38bdf8));mlight.color.set(THEME.hex(0x7dd3fc));pk.color.set(THEME.hex(0xff9ec7))}
recolor();addEventListener("themechange",recolor);

R.toneMappingExposure=.95;
// camera rig
const pos=new THREE.Vector3(-6,4,12),look=new THREE.Vector3(0,1.8,0),tp=new THREE.Vector3(),tl=new THREE.Vector3();
let mx=0,my=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;
 const mob=w<820;cam.fov=cam.userData.b=mob?55:42;cam.clearViewOffset();cam.setViewOffset(w,h,mob?0:-w*.2,mob?h*.2:0,w,h);cam.updateProjectionMatrix()}
size();addEventListener("resize",()=>{if(live())size()});
const rc=new THREE.Raycaster(),m2=new THREE.Vector2();
addEventListener("pointerdown",e=>{if(!live())return;if(e.target.closest&&e.target.closest("a,button,input,textarea,.fc,.chip,nav,.g"))return;
 m2.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rc.setFromCamera(m2,cam);
 const hit=rc.intersectObjects(S.children,true).find(x=>x.object.isMesh&&x.object!==floor&&x.object.material.depthWrite!==false&&x.object.material.blending!==THREE.AdditiveBlending);if(!hit)return;
 let o=hit.object;
 const F=flies.find(k=>{let p=o;while(p){if(p===k.g)return true;p=p.parent}});if(F){F.b=1;SND.play("flutter");return}
 let p=o;while(p&&!st.includes(p))p=p.parent;SND.play("bell",p?st.indexOf(p):0);window.__pop=1});
const clk=new THREE.Clock();
let last=0;function loop(now){if(!live())return;if(now-last<32){requestAnimationFrame(loop);return}last=now||0;const t=clk.getElapsedTime(),x=X(station);
 if(station===1){tp.set(x+mx*.15,2.25,8.4);tl.set(x,2.25,0)}else{tp.set(x+mx*.9,3.1-my*.5+(station===0?0:.3),station===0?8.4:9.2);tl.set(x,station===0?1.2:2.1,0)}
 pos.lerp(tp,.09);look.lerp(tl,.12);cam.position.copy(pos);cam.lookAt(look);cam.rotateZ(window.__roll||0);window.__roll*=.9;cam.fov=cam.userData.b+(window.__kick||0);window.__kick*=.92;cam.updateProjectionMatrix();
 key.position.set(look.x+5,10,7);key.target.position.set(look.x,0,0);rim.position.set(look.x-4,3,4);
 if(window.__pop){popT=t;window.__pop=0;st.forEach(g=>g.scale.setScalar(1))}
 {const x=Math.min(1,(t-popT)/1.1),e=1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2);if(x<1)st[station].scale.setScalar(.55+.45*e)}
 flies.forEach((f,i)=>{const a=t*f.sp+f.ph,sg=f.sp>0?1:-1,fl=Math.sin(t*(11+i%4+(f.b=(f.b||0)*.96)*14)+i)*.95;f.g.userData.wr.rotation.y=fl;f.g.userData.wl.rotation.y=-fl;f.g.position.set(Math.cos(a)*f.r,f.y+Math.sin(a*2.1)*.5,Math.sin(a)*f.r*.8+1.2);f.g.rotation.set(-.7,Math.sin(a)*.5,-Math.cos(a)*.4*sg);f.g.userData.gl.material.opacity=.32+Math.sin(t*3+i)*.14});
 stars.forEach(m=>{const u=m.userData;u.t-=.016;if(u.t<0){u.t=3+Math.random()*5;u.x=look.x-10+Math.random()*10;u.y=5+Math.random()*3;u.p=0}
  if(u.p!==undefined&&u.p<1){u.p+=.02;m.position.set(u.x+u.p*14,u.y-u.p*4,-7);m.rotation.z=-.28;m.material.opacity=Math.sin(u.p*Math.PI)*.9}else m.material.opacity=0});
 mlight.position.set(look.x+mx*9,3-my*3,5);pk.position.set(look.x-5,2.5,4);
 st.forEach(g=>g.userData.f&&g.userData.f(t));
 halos.forEach((hh,i)=>hh.material.opacity=.2+Math.sin(t*1.6+i)*.06);
 for(let i=0;i<N2;i++){let y=sp[i*3+1]+.004+(i%5)*.0008;if(y>7)y=0;sp[i*3+1]=y}sg.attributes.position.needsUpdate=true;
 R.render(S,cam);requestAnimationFrame(loop)}
loop();
}catch(e){if(!live())return;if(e==="no-three")return fallback();gen++;setTimeout(restart,1500)}
}
boot();
})();
