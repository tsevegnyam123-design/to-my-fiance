/* A winter surprise for Amina. No database writes; uses the existing memory gallery. */
(() => {
  'use strict';
  const hero = document.querySelector('#siteContent .hero');
  if (!hero) return;
  const css = document.createElement('style');
  css.textContent = `
    #ny27-launch{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:18px auto 12px;max-width:930px;width:calc(100% - 24px);padding:18px 20px;border:1px solid #d2a9a5;border-radius:20px;background:radial-gradient(ellipse at 90% 0,#66403e,transparent 62%),linear-gradient(132deg,#241c37,#122b32);color:#fff0dd;box-shadow:0 12px 30px #54324525;text-align:left;cursor:pointer}
    #ny27-launch .ny27-launchtext{display:grid;gap:3px}
    #ny27-launch small{color:#ebbfbc;letter-spacing:.13em;font-size:11px;text-transform:uppercase}
    #ny27-launch b{font-family:Georgia,serif;font-size:clamp(20px,4vw,28px);font-weight:500;line-height:1.2}
    #ny27-launch .ny27-launchgo{border:1px solid #edc6a26b;border-radius:50%;width:42px;height:42px;display:grid;place-items:center;flex:none;font-size:22px}
    #ny27[hidden],#ny27 [hidden]{display:none!important}
    #ny27,#ny27 *{box-sizing:border-box}
    #ny27{position:fixed;inset:0;z-index:10000;isolation:isolate;overflow:auto;overscroll-behavior:contain;color:#fce9d3;background:radial-gradient(ellipse at 50% 24%,#263b4b 0%,#111c30 47%,#110e21 100%);font:15px/1.45 system-ui,-apple-system,sans-serif;text-align:center;-webkit-tap-highlight-color:transparent}
    #ny27 .ny27-shell{position:relative;display:flex;flex-direction:column;min-height:100%;min-height:100dvh;width:min(100%,760px);margin:0 auto;padding:calc(13px + env(safe-area-inset-top,0px)) 17px calc(18px + env(safe-area-inset-bottom,0px));gap:7px}
    #ny27 button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;border:0;background:none;box-shadow:none}
    #ny27 button:focus-visible{outline:2px solid #ffe4b5;outline-offset:4px}
    #ny27 .ny27-top{display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;z-index:2}
    #ny27 .ny27-icon{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#161b2cbb;border:1px solid #e9c6a44d;font-size:20px}
    #ny27 .ny27-kicker{color:#f1b6b3;text-transform:uppercase;letter-spacing:.19em;font-size:10px}
    #ny27 .ny27-brand{display:grid;gap:1px;flex:1;min-width:0}
    #ny27 .ny27-brand strong{font-weight:500;font-size:14px;color:#fff1df}
    #ny27 .ny27-heading{position:relative;z-index:1;margin:7px 0 0;pointer-events:none}
    #ny27 .ny27-heading h1{font:400 clamp(51px,10vw,87px)/.95 Georgia,serif;margin:0;color:#f2c7af;text-shadow:0 0 30px #e9b49c54;letter-spacing:.025em}
    #ny27 .ny27-heading p{margin:9px 0 0;font:400 clamp(15px,4vw,21px)/1.2 Georgia,serif;color:#fff1db}
    #ny27 .ny27-count{font-size:11px;color:#e6bec5;letter-spacing:.045em;margin-top:7px;min-height:17px}
    #ny27 .ny27-stage{position:relative;min-height:320px;flex:1 1 auto;height:clamp(320px,49vh,520px);height:clamp(320px,49dvh,520px);overflow:hidden;isolation:isolate;border-radius:26px}
    #ny27 canvas.ny27-scene{position:absolute;inset:0;width:100%;height:100%;display:block}
    #ny27 .ny27-photos{position:absolute;inset:0;pointer-events:none;overflow:hidden}
    #ny27 .ny27-photo{position:absolute;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:2px;background:#fff4e9;color:#4a2838;border-radius:7px;padding:4px 4px 6px;box-shadow:0 5px 20px #000a;left:0;top:0;transform:translate3d(0,0,0) translate(-50%,-50%);width:clamp(45px,12vw,75px);aspect-ratio:.77;pointer-events:auto;transition:width .65s cubic-bezier(.2,.8,.2,1);will-change:transform,opacity;overflow:hidden}
    #ny27 .ny27-photo:focus-visible{outline:3px solid #fff4c5;outline-offset:2px}
    #ny27 .ny27-photo img{display:block;width:100%;height:100%;min-height:0;object-fit:cover;border-radius:3px;background:#dfb8b6}
    #ny27 .ny27-photo span{font:500 8px/1.15 Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    #ny27 .ny27-photos.is-spread .ny27-photo{width:min(clamp(80px,25vw,152px),var(--photoWidth,105px));padding:6px 6px 9px}
    #ny27 .ny27-photos.is-spread .ny27-photo span{font-size:clamp(9px,2.4vw,12px)}
    #ny27 .ny27-scene-note{position:absolute;bottom:8px;left:8px;right:8px;pointer-events:none;text-align:center;font-size:11px;color:#ecddd4;text-shadow:0 2px 5px #000}
    #ny27 .ny27-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px;width:min(100%,460px);margin:0 auto;z-index:3}
    #ny27 .ny27-mainbtn{border-radius:16px;min-height:50px;padding:10px 11px;color:#281e2a;background:linear-gradient(135deg,#f9daba,#e6a8b0);font-weight:700;font-size:14px}
    #ny27 .ny27-mainbtn.secondary{background:#293242b8;color:#fff0de;border:1px solid #d4b4ae4d}
    #ny27 .ny27-tools{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:4px 0}
    #ny27 .ny27-tool{padding:8px 12px;min-height:40px;border-radius:30px;border:1px solid #dfb4b44a;color:#f6d8d7;background:#22263a9c;font-size:12px}
    #ny27 .ny27-tool[aria-pressed=true]{background:#edb6b7;color:#292036;border-color:#ffddc4}
    #ny27 .ny27-help{font-size:11px;color:#e5c7c7;margin:0}
    #ny27 .ny27-camera{display:flex;gap:10px;align-items:center;padding:10px;border-radius:18px;border:1px solid #e4b5b340;background:#15192eea;text-align:left;margin:0 auto;width:min(100%,460px)}
    #ny27 .ny27-preview{position:relative;width:94px;height:94px;flex:none;border-radius:12px;overflow:hidden;background:#080c19}
    #ny27 video,#ny27 .ny27-landmarks{position:absolute;width:100%;height:100%;object-fit:cover;inset:0;transform:scaleX(-1)}
    #ny27 .ny27-landmarks{pointer-events:none}
    #ny27 .ny27-camera-text{min-width:0;flex:1;font-size:11px;color:#d6bdc9}
    #ny27 .ny27-camera-text strong{display:block;color:#afebcd;font-size:13px;margin-bottom:3px}
    #ny27 .ny27-gestures{display:flex;gap:4px;flex-wrap:wrap;margin-top:5px}
    #ny27 .ny27-gesture{border:1px solid #d4b4ae4d;border-radius:9px;padding:5px 7px;min-width:31px;font-size:20px;line-height:1.25;background:#fff1ed0d}
    #ny27 .ny27-gesture.active{background:#edb6b7;border-color:#ffe5ca}
    #ny27 .ny27-modal{position:fixed;inset:0;z-index:10;display:flex;align-items:center;justify-content:center;padding:22px;background:#0b1022d8;backdrop-filter:blur(10px);overflow:auto}
    #ny27 .ny27-sheet{position:relative;max-width:430px;width:100%;max-height:100%;overflow:auto;border:1px solid #d8a89988;border-radius:24px;padding:20px;background:linear-gradient(145deg,#322942,#192d35);box-shadow:0 20px 60px #0008;color:#fce7d8;text-align:center}
    #ny27 .ny27-sheet .ny27-eyebrow{color:#f0b3b5;letter-spacing:.15em;font-size:11px;text-transform:uppercase;margin:4px 36px 12px}
    #ny27 .ny27-sheet h2{margin:3px 0 14px;font:400 29px/1.2 Georgia,serif;color:#ffe0b9}
    #ny27 .ny27-sheet p{font-size:15px;line-height:1.7;margin:12px 0}
    #ny27 .ny27-sheet .ny27-sign{color:#f1b5c1;font-family:Georgia,serif;font-style:italic;margin-top:20px}
    #ny27 .ny27-sheet .ny27-closemodal{position:absolute;right:10px;top:10px;width:34px;height:34px;border:1px solid #edd2c555;border-radius:50%;font-size:23px}
    #ny27 .ny27-largephoto{display:block;width:100%;max-height:54dvh;min-height:120px;object-fit:contain;border:8px solid #fff4e9;border-bottom-width:18px;background:#fff4e9;border-radius:8px}
    #ny27 .ny27-photo-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}
    #ny27 .ny27-photo-nav button{padding:8px 18px;border:1px solid #edd2c555;border-radius:30px;color:#ffe5d2}
    #ny27 .ny27-intro{position:fixed;inset:0;z-index:20;display:grid;place-content:center;gap:13px;text-align:center;background:radial-gradient(ellipse at center,#313d47,#100e21 72%);pointer-events:none;animation:ny27-introout .7s 1.45s forwards}
    #ny27 .ny27-intro strong{font:400 clamp(72px,23vw,140px)/.95 Georgia,serif;color:#f6cdad}
    #ny27 .ny27-intro span{color:#f4c1c0;letter-spacing:.15em}
    @keyframes ny27-introout{to{opacity:0;visibility:hidden}}
    @media(min-width:700px){#ny27 .ny27-stage{height:clamp(355px,54dvh,620px)}}
    @media(max-height:700px){#ny27 .ny27-heading h1{font-size:52px}#ny27 .ny27-stage{min-height:285px;height:41dvh}#ny27 .ny27-shell{gap:4px}}
    @media(prefers-reduced-motion:reduce){#ny27 .ny27-photo{transition:none}#ny27 .ny27-intro{display:none}}
  `;
  document.head.append(css);
  const launch = document.createElement('button');
  launch.type = 'button'; launch.id = 'ny27-launch';
  launch.innerHTML = '<span class="ny27-launchtext"><small>01.01.2027 · Jookhno &amp; Amina</small><b>Шинэ жилийн шидэт дурсамж</b></span><span class="ny27-launchgo" aria-hidden="true">✦</span>';
  hero.after(launch);

  const root = document.createElement('section');
  root.id = 'ny27'; root.hidden = true; root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-labelledby','ny27-title');
  root.innerHTML = `
    <div class="ny27-shell">
      <div class="ny27-top">
        <button type="button" class="ny27-icon" data-act="exit" aria-label="Үндсэн сайт руу буцах">‹</button>
        <div class="ny27-brand"><span class="ny27-kicker">Our winter · 2027</span><strong>jookhno × Amina</strong></div>
        <button type="button" class="ny27-icon" data-act="help" aria-label="Хэрхэн ашиглах вэ?">?</button>
      </div>
      <header class="ny27-heading">
        <h1 id="ny27-title">2027</h1><p>Шинэ оны мэнд, хайр аа!</p><div class="ny27-count" aria-live="off"></div>
      </header>
      <div class="ny27-stage">
        <canvas class="ny27-scene" aria-hidden="true"></canvas>
        <div class="ny27-photos" aria-label="Бидний дурсамжууд"></div>
        <div class="ny27-scene-note"></div>
      </div>
      <div class="ny27-actions">
        <button type="button" class="ny27-mainbtn" data-act="spread">Дурсамжаа үзэх</button>
        <button type="button" class="ny27-mainbtn secondary" data-act="letter">Захиа нээх ♡</button>
      </div>
      <div class="ny27-tools">
        <button type="button" class="ny27-tool" data-act="camera" aria-pressed="false">Камер асаах</button>
        <button type="button" class="ny27-tool" data-act="rotate" aria-pressed="false">Эргүүлэх</button>
        <button type="button" class="ny27-tool" data-act="tree">Гацуур</button>
      </div>
      <p class="ny27-help" role="status">Гацуур болон зургууд хамт эргэлдэнэ.</p>
      <div class="ny27-camera" hidden>
        <div class="ny27-preview"><video muted playsinline></video><canvas class="ny27-landmarks" width="140" height="140"></canvas></div>
        <div class="ny27-camera-text"><strong class="ny27-hand-status" aria-live="polite">Камер бэлдэж байна…</strong><span>Дохиогоо түр барина уу.</span>
          <div class="ny27-gestures">
            <button type="button" class="ny27-gesture" data-act="spread" data-gesture="Open_Palm" aria-label="Алга дэлгэх: зургууд" title="Зургийг дэлгэх">🖐</button>
            <button type="button" class="ny27-gesture" data-act="rotate" data-gesture="Victory" aria-label="Хоёр хуруу: эргүүлэх" title="Эргүүлэх">✌</button>
            <button type="button" class="ny27-gesture" data-act="point" data-gesture="Pointing_Up" aria-label="Нэг хуруу: зураг томруулах" title="Зураг томруулах">☝</button>
            <button type="button" class="ny27-gesture" data-act="tree" data-gesture="Closed_Fist" aria-label="Атгах: гацуур" title="Гацуурт буцаах">✊</button>
          </div>
        </div>
      </div>
      <div class="ny27-modal" hidden>
        <article class="ny27-sheet" aria-label="Дурсамжийн дэлгэрэнгүй">
          <button type="button" class="ny27-closemodal" data-act="closemodal" aria-label="Хаах">×</button>
          <div class="ny27-modalbody"></div>
        </article>
      </div>
    </div>
    <div class="ny27-intro" hidden aria-hidden="true"><span>ШИНЭ ОНЫ МЭНД</span><strong>2027</strong><span>ХАЙРТАЙ ХҮНДЭЭ</span></div>`;
  document.body.append(root);

  const q = s => root.querySelector(s);
  const canvas = q('.ny27-scene'), ctx = canvas.getContext('2d');
  const stage = q('.ny27-stage'), photosLayer = q('.ny27-photos');
  const note = q('.ny27-scene-note'), help = q('.ny27-help');
  const modal = q('.ny27-modal'), modalBody = q('.ny27-modalbody');
  const video = q('video'), landmarksCanvas = q('.ny27-landmarks');
  const landctx = landmarksCanvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a,b)=>a+Math.random()*(b-a);
  const points = [], snow = [];
  const GREENS = ['#35695e','#27564e','#479581','#7dbba5','#22675b','#5d9d87'];
  const ORBS = ['#f8d5a8','#f5adbb','#a4e6db','#e5919f','#ecb98b'];
  const LIGHTS = ['#ffebbd','#fff7df','#f4c3d0','#aeece3'];
  function makePoint(kind, i) {
    const y=rand(-1.04,1.02), height=(y+1.04)/2.06;
    const tier = Math.floor(height*9)/9;
    const r = (0.07+height*0.89)*(kind==='needle'?rand(.25,1):rand(.88,1.04));
    const a = rand(0,Math.PI*2);
    const taper = 1-0.19*((height-tier)*9);
    return {kind,x:Math.cos(a)*r*taper,y:y+(kind==='needle'?rand(-.03,.03):0),z:Math.sin(a)*r*taper,
      sx:rand(-1,1),sy:rand(-1,1),sz:rand(-1,1),c:(kind==='needle'?GREENS:kind==='ornament'?ORBS:LIGHTS)[i%(kind==='needle'?GREENS:kind==='ornament'?ORBS:LIGHTS).length],
      size:kind==='needle'?rand(1.3,3.2):kind==='ornament'?rand(3,7):rand(1.2,3),p:rand(0,Math.PI*2)};
  }
  for(let i=0;i<1750;i++)points.push(makePoint('needle',i));
  for(let i=0;i<285;i++)points.push(makePoint('light',i));
  for(let i=0;i<115;i++)points.push(makePoint('ornament',i));
  for(let i=0;i<86;i++)snow.push({x:Math.random(),y:Math.random(),r:rand(.35,1.7),s:rand(.009,.035),p:rand(0,6.28)});

  let W=0,H=0,DPR=1,raf=0,last=0,angle=.3,mix=0,spread=false,fast=false,opened=false,previousOverflow='',previousFocus=null,modalFocus=null;
  let memories=[],cardButtons=[],selected=0,loadGeneration=0;
  function resize(){
    const rect=stage.getBoundingClientRect();
    W=Math.max(1,rect.width); H=Math.max(1,rect.height); DPR=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);
    photosLayer.style.setProperty("--photoWidth", Math.max(76,Math.min(W*.28,H*.19))+"px");
  }
  function polygonStar(x,y,r,inner,rotation){
    ctx.beginPath();
    for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5+rotation,rr=i%2?inner:r;const xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}
    ctx.closePath();
  }
  function draw(t){
    const dt=Math.min(.15,Math.max(0,(t-last)/1000||.016));last=t;
    // Rotation is the central interaction; reduced-motion still lowers the pace.
    angle=(angle+dt*(fast ? 1.05 : reduced ? .20 : .48))%(Math.PI*2);
    mix += ((spread?1:0)-mix)*(reduced?1:Math.min(1,dt*4.6));
    if(Math.abs(mix-(spread?1:0))<.002)mix=spread?1:0;
    ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
    const scale=Math.min(W*.47,H*.39),centerY=H*.51;
    const glow=ctx.createRadialGradient(W/2,centerY,scale*.1,W/2,centerY,scale*1.8);
    glow.addColorStop(0,'#6b898a23');glow.addColorStop(1,'#15192f00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    for(const s of snow){
      if(!reduced){s.y+=dt*s.s;if(s.y>1)s.y-=1;}
      ctx.globalAlpha=.3+.3*Math.sin(t*.001+s.p);ctx.fillStyle='#e4ede8';ctx.beginPath();ctx.arc(s.x*W,s.y*H,s.r,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    // Velvet ground with a luminous halo beneath the rotating three-dimensional fir.
    ctx.save();ctx.translate(W*.5,centerY+scale*1.14);ctx.scale(1,.20);
    const ground=ctx.createRadialGradient(0,0,0,0,0,scale*1.25);ground.addColorStop(0,'#ebacac50');ground.addColorStop(.5,'#a0d8cf25');ground.addColorStop(1,'#a0d8cf00');
    ctx.fillStyle=ground;ctx.beginPath();ctx.arc(0,0,scale*1.25,0,Math.PI*2);ctx.fill();ctx.restore();
    const ca=Math.cos(angle),sa=Math.sin(angle);
    const projected=points.map(p=>{
      let x=p.x*(1-mix)+p.sx*1.25*mix,y=p.y*(1-mix)+p.sy*1.14*mix,z=p.z*(1-mix)+p.sz*.95*mix;
      const px=x*ca-z*sa,pz=x*sa+z*ca;const perspective=3.6/(3.6-pz);
      return {p,z:pz,x:W/2+px*scale*perspective,y:centerY+y*scale*perspective,k:perspective};
    }).sort((a,b)=>a.z-b.z);
    for(const v of projected){
      const p=v.p,r=p.size*v.k*Math.min(1.2,Math.max(.7,scale/165));
      if(v.x<-10||v.x>W+10||v.y<-10||v.y>H+10)continue;
      if(p.kind==='needle'){
        ctx.globalAlpha=(.4+.28*(v.z+1)/2)*(1-.75*mix);ctx.strokeStyle=p.c;ctx.lineWidth=Math.max(.8,r*.7);
        ctx.beginPath();ctx.moveTo(v.x,v.y);ctx.lineTo(v.x+(v.z>.1?1:-1)*r*1.5,v.y+r*2.1);ctx.stroke();
      }else if(p.kind==='light'){
        ctx.globalAlpha=.62+.38*Math.sin(t*.002+p.p);ctx.fillStyle=p.c;
        ctx.beginPath();ctx.arc(v.x,v.y,r*.69,0,Math.PI*2);ctx.fill();
        if(v.z>.5&&p.size>2.1){ctx.globalAlpha=.17;ctx.beginPath();ctx.arc(v.x,v.y,r*2.8,0,Math.PI*2);ctx.fill();}
      }else{
        ctx.globalAlpha=.92;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(v.x,v.y,r,0,Math.PI*2);ctx.fill();
        ctx.globalAlpha=.65;ctx.fillStyle='#fff3dc';ctx.beginPath();ctx.arc(v.x-r*.23,v.y-r*.28,r*.29,0,Math.PI*2);ctx.fill();
        ctx.globalAlpha=.6;ctx.fillStyle='#8c7878';ctx.fillRect(v.x-r*.3,v.y-r-1,r*.6,r*.35);
      }
    }
    ctx.globalAlpha=1;
    const starX=W/2,starY=centerY-scale*1.13,starR=Math.max(15,scale*.16);
    ctx.globalAlpha=1-mix*.82;
    let halo=ctx.createRadialGradient(starX,starY,0,starX,starY,starR*3.2);
    halo.addColorStop(0,'#ffe4cba0');halo.addColorStop(.22,'#ffd3ba70');halo.addColorStop(1,'#e6b0cf00');
    ctx.fillStyle=halo;ctx.fillRect(starX-starR*3.2,starY-starR*3.2,starR*6.4,starR*6.4);
    ctx.fillStyle='#ffe7c3';polygonStar(starX,starY,starR,starR*.43,0);ctx.fill();
    ctx.globalAlpha=1;
    animateCards(scale,centerY);
    if(opened)raf=requestAnimationFrame(draw);
  }
  const resizeObserver = new ResizeObserver(()=>{if(opened)resize()});resizeObserver.observe(stage);
  function updateCount(){
    const end=new Date('2027-01-01T00:00:00+08:00').getTime();
    const secs=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(!secs){q('.ny27-count').textContent='Бидний шинэ он эхэллээ ♡';return;}
    const d=Math.floor(secs/86400), h=Math.floor(secs/3600)%24,m=Math.floor(secs/60)%60,s=secs%60;
    q('.ny27-count').textContent='Шинэ он хүртэл  '+(d?d+' өдөр · ':'')+[h,m,s].map(v=>String(v).padStart(2,'0')).join(':');
  }
  function goodImage(src){
    return new Promise(resolve=>{const im=new Image();const timer=setTimeout(()=>resolve(false),3200);im.onload=()=>{clearTimeout(timer);resolve(true)};im.onerror=()=>{clearTimeout(timer);resolve(false)};im.src=src;});
  }
  const holidayPhotos=Array.from({length:6},(_,i)=>({
    src:new URL('assets/new-year/memory-'+(i+1)+'.webp',document.baseURI).href,
    caption:'Дурсамж '+(i+1),detail:''
  }));
  async function getMemories(generation){
    let result=[];
    try{
      if(typeof sbReady==='function'&&sbReady()){
        const r=await sb('/rest/v1/memories?select=image_path,caption,place,taken_on&order=taken_on.desc.nullslast,created_at.desc&limit=60');
        if(r.ok){const rows=await r.json();result=rows.filter(m=>m.image_path).map(m=>({src:pubUrl(m.image_path),caption:m.caption||'Бидний дурсамж',detail:[m.taken_on,m.place].filter(Boolean).join(' · ')}));}
      }
    }catch(_){}
    // Reuse the actual gallery's pictures. Missing static placeholders are ignored.
    const extras=Array.from(document.querySelectorAll('#memories .memory-card img')).filter(im=>im.getAttribute('src')).map(im=>({src:im.src,caption:im.closest('.memory-card')?.querySelector('.memory-caption')?.textContent||'Бидний дурсамж',detail:im.closest('.memory-card')?.querySelector('.date-label')?.textContent||''}));
    const seen=new Set(result.map(m=>m.src));
    const valid=await Promise.all(extras.filter(m=>!seen.has(m.src)).slice(0,12).map(async m=>await goodImage(m.src)?m:null));
    result=holidayPhotos.concat(result,valid.filter(Boolean));
    result=result.filter((m,i,a)=>a.findIndex(x=>x.src===m.src)===i);
    if(!opened||generation!==loadGeneration)return;
    memories=result;selected=Math.min(selected,Math.max(0,memories.length-1));buildCards();
  }
  // Photo ornaments are anchored to the same 3D cone and rotation angle as the fir.
  const orbitLevels=[-.62,-.34,-.06,.22,.50,.78];
  // In the expanded view every photo stays visible on a wider rotating carousel.
  function buildCards(){
    photosLayer.replaceChildren();
    cardButtons=memories.slice(0,6).map((m,i)=>{
      const btn=document.createElement('button');btn.type='button';btn.className='ny27-photo';btn.setAttribute('aria-label',m.caption+' — зураг нээх');
      const img=document.createElement('img');img.src=m.src;img.alt='';img.addEventListener('error',()=>{btn.hidden=true;});
      const cap=document.createElement('span');cap.textContent=m.caption;
      btn.append(img,cap);btn.addEventListener('click',()=>showPhoto(i));photosLayer.append(btn);return btn;
    });
    positionCards();
  }
  function positionCards(){
    photosLayer.classList.toggle('is-spread',spread);
    animateCards(Math.min(W*.47,H*.39),H*.51);
    note.textContent=memories.length?(spread?'Зураг дээр дарж томруулна. '+memories.length+' дурсамж':'Дурсамжуудаар чимэглэсэн гацуур'):(spread?'Одоогоор зураг алга. Үндсэн сайтад дурсамж нэмээрэй.':'');
  }
  function animateCards(scale,centerY){
    const clamp01=n=>Math.max(0,Math.min(1,n));
    const blend=clamp01(mix);
    cardButtons.forEach((btn,i)=>{
      const y=orbitLevels[i];
      const radius=(.12+((y+1.04)/2.06)*.91)*1.10;
      const phase=angle+i*2.399963+1.0;
      const side=Math.cos(phase),front=Math.sin(phase);
      const depth=radius*front,perspective=3.6/(3.6-depth);
      const treeX=W/2+side*radius*scale*perspective;
      const treeY=centerY+y*scale*perspective;
      const galleryPhase=angle+i*Math.PI*2/Math.max(cardButtons.length,1);
      const galleryRadiusX=cardButtons.length===1?W*.08:W*.31;
      const galleryRadiusY=cardButtons.length===1?H*.07:H*.32;
      const galleryX=W/2+Math.cos(galleryPhase)*galleryRadiusX;
      const galleryY=H/2+Math.sin(galleryPhase)*galleryRadiusY;
      const x=treeX+(galleryX-treeX)*blend;
      const top=treeY+(galleryY-treeY)*blend;
      // Fade photos as they travel behind the branches, then reveal them as they return.
      const visibility=clamp01((front+.30)/.65);
      const opacity=visibility+(1-visibility)*blend;
      const face=.42+.58*Math.abs(front);
      const size=perspective*(.83+.17*clamp01((front+1)/2));
      const tilt=side*13+(i%2?4:-4);
      btn.style.left='0px';btn.style.top='0px';
      btn.style.opacity=opacity.toFixed(3);
      btn.style.zIndex=String(10+Math.round((depth+1.2)*50*(1-blend))+Math.round(blend*i));
      const faceScale=(face+(1-face)*blend).toFixed(3);
      const depthScale=(size+(1-size)*blend).toFixed(3);
      const galleryTilt=6*Math.cos(galleryPhase);
      const turn=(tilt+(galleryTilt-tilt)*blend).toFixed(2);
      btn.style.transform='translate3d('+x.toFixed(2)+'px,'+top.toFixed(2)+'px,0) translate(-50%,-50%) rotate('+turn+'deg) scale('+depthScale+') scaleX('+faceScale+')';
      btn.style.pointerEvents=opacity<.20?'none':'auto';
      btn.tabIndex=opacity<.20?-1:0;
    });
  }
  function setSpread(value){
    spread=value;positionCards();q('[data-act="spread"].ny27-mainbtn').textContent=value?'Гацууртаа буцах':'Дурсамжаа үзэх';
  }
  function setRotate(value){
    fast=value;q('.ny27-tool[data-act="rotate"]').setAttribute('aria-pressed',String(value));
    help.textContent=value?'Гацуур болон зургууд хурдан эргэлдэж байна.':'Гараараа эсвэл товчоор удирдаарай.';
  }
  function openModal(){
    if(modal.hidden)modalFocus=document.activeElement;
    modal.hidden=false;q('.ny27-closemodal').focus();
  }
  function closeModal(){modal.hidden=true;modalBody.replaceChildren();modalFocus?.focus?.();modalFocus=null;}
  function addText(tag,text,cls){
    const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=text;modalBody.append(e);return e;
  }
  function showPhoto(i){
    if(!memories.length){help.textContent='Зураг нэмсний дараа дурсамжаа үзээрэй.';return;}
    selected=(i+memories.length)%memories.length;
    const m=memories[selected];modalBody.replaceChildren();
    addText('div','БИДНИЙ ДУРСАМЖ','ny27-eyebrow');
    const img=document.createElement('img');img.className='ny27-largephoto';img.src=m.src;img.alt=m.caption;modalBody.append(img);
    addText('p',m.caption);if(m.detail)addText('small',m.detail);
    const nav=document.createElement('div');nav.className='ny27-photo-nav';
    const left=document.createElement('button');left.type='button';left.textContent='‹';left.setAttribute('aria-label','Өмнөх зураг');left.onclick=()=>showPhoto(selected-1);
    const right=document.createElement('button');right.type='button';right.textContent='›';right.setAttribute('aria-label','Дараагийн зураг');right.onclick=()=>showPhoto(selected+1);
    const num=document.createElement('span');num.textContent=(selected+1)+' / '+memories.length;nav.append(left,num,right);modalBody.append(nav);openModal();
  }
  function showLetter(){
    modalBody.replaceChildren();addText('div','Jookhno-оос Amina-д','ny27-eyebrow');addText('h2','Хайртай huurhnuu минь,');
    addText('p','2026 онд чамтай учирсан нь миний хувьд үнэхээр үнэ цэнтэй дурсамж байлаа. Чамтай хамт өнгөрүүлсэн мөч бүрээ нандигнадаг шүү.');
    addText('p','Ирэх 2027 онд бид хоёр илүү олон удаа хамт инээж, шинэ газраар аялж, бие биедээ түшиг болж, өчнөөн сайхан дурсамж бүтээх болтугай.');
    addText('p','Чамд эрүүл энх, аз жаргал, хүссэн бүхэндээ хүрэх сайхан жил ирээсэй. Шинэ оны мэнд хүргэе, хайртай шүү!');addText('p','Чиний jookhno ♡','ny27-sign');openModal();
  }
  function showHelp(){
    modalBody.replaceChildren();addText('div','Гарын дохио','ny27-eyebrow');addText('h2','Шидэт гацуураа удирдах');
    addText('p','🖐 Алгаа дэлгэх — дурсамжийн зургуудыг дэлгэнэ.');
    addText('p','✌ Хоёр хуруу — эргэлтийг асаана эсвэл зогсооно.');
    addText('p','☝ Долоовор хуруу — эхний эсвэл дараагийн зургийг томруулна.');
    addText('p','✊ Гараа атгах — зургуудыг гацуурт буцаана.');
    addText('p','Камер заавал хэрэггүй. Доорх товч, эсвэл зураг дээр дарж бүх үйлдлийг хийж болно. Камерын дүрс таны төхөөрөмж дээр л боловсруулагдана.');openModal();
  }

  let recognizer=null,stream=null,camRAF=0,camGeneration=0,camStarting=false,camActive=false,lastFrame=-1,lastDetection=0,lastGesture='',heldSince=0,fired=false;
  const handStatus=q('.ny27-hand-status'),cameraBtn=q('.ny27-tool[data-act="camera"]');
  function stopCamera(){
    camGeneration++;camStarting=false;camActive=false;cancelAnimationFrame(camRAF);
    if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
    video.pause();video.srcObject=null;
    if(recognizer){try{recognizer.close()}catch(_){}recognizer=null;}
    q('.ny27-camera').hidden=true;cameraBtn.setAttribute('aria-pressed','false');cameraBtn.textContent='Камер асаах';
    lastFrame=-1;lastDetection=0;lastGesture='';fired=false;
    root.querySelectorAll('.ny27-gesture').forEach(b=>b.classList.remove('active'));
    if(landctx)landctx.clearRect(0,0,140,140);
  }
  async function startCamera(){
    if(camStarting||camActive){stopCamera();return;}
    if(!navigator.mediaDevices?.getUserMedia){help.textContent='Камер ашиглахын тулд HTTPS хаягаар нээнэ үү. Товчоор удирдах боломжтой.';return;}
    camStarting=true;const token=++camGeneration;
    q('.ny27-camera').hidden=false;cameraBtn.setAttribute('aria-pressed','true');cameraBtn.textContent='Камер унтраах';
    handStatus.textContent='Камерын зөвшөөрөл хүлээж байна…';
    try{
      const newStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:320},height:{ideal:320}},audio:false});
      if(token!==camGeneration||!opened){newStream.getTracks().forEach(t=>t.stop());return;}
      stream=newStream;video.srcObject=stream;await video.play();
      handStatus.textContent='Гарын дохио танигчийг ачаалж байна…';
      const {FilesetResolver,GestureRecognizer}=await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
      if(token!==camGeneration)return;
      const vision=await FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
      if(token!==camGeneration)return;
      const model=await GestureRecognizer.createFromOptions(vision,{baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task',delegate:'CPU'},runningMode:'VIDEO',numHands:1});
      if(token!==camGeneration){model.close();return;}
      recognizer=model;camStarting=false;camActive=true;lastFrame=-1;handStatus.textContent='Гараа камерын өмнө харуулаарай';
      camRAF=requestAnimationFrame(scan);
    }catch(err){
      if(token!==camGeneration)return;
      stopCamera();
      help.textContent=err?.name==='NotAllowedError'?'Камерын зөвшөөрөл өгөөгүй байна. Товчуудаар үргэлжлүүлээрэй.':'Камер эсвэл дохио танигчийг ачаалж чадсангүй. Товчуудаар үргэлжлүүлээрэй.';
    }
  }
  function paintHand(landmarks){
    if(!landctx)return;
    const c=landmarksCanvas;landctx.clearRect(0,0,c.width,c.height);
    if(!landmarks)return;
    // Match the center crop applied by the square camera preview.
    const vw=video.videoWidth||1,vh=video.videoHeight||1,scale=Math.max(c.width/vw,c.height/vh);
    const pos=p=>[(p.x*vw*scale+(c.width-vw*scale)/2),(p.y*vh*scale+(c.height-vh*scale)/2)];
    const chains=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]];
    landctx.strokeStyle='#ffd2cf';landctx.lineWidth=2;chains.forEach(chain=>{landctx.beginPath();chain.forEach((i,j)=>{const [x,y]=pos(landmarks[i]);j?landctx.lineTo(x,y):landctx.moveTo(x,y)});landctx.stroke()});
    landctx.fillStyle='#e2ffe7';landmarks.forEach(p=>{const [x,y]=pos(p);landctx.beginPath();landctx.arc(x,y,2.3,0,6.29);landctx.fill()});
  }
  const states={Open_Palm:'Алга дэлгэсэн',Victory:'Хоёр хуруу',Pointing_Up:'Долоовор хуруу',Closed_Fist:'Гар атгасан'};
  function scan(t){
    if(!camActive||!recognizer)return;
    if(t-lastDetection>90&&video.readyState>=2&&video.currentTime!==lastFrame){
      lastDetection=t;lastFrame=video.currentTime;
      try{
        const result=recognizer.recognizeForVideo(video,t);
        const lm=result.landmarks?.[0];paintHand(lm);
        const gesture=result.gestures?.[0]?.[0],name=gesture?.score>=.65&&states[gesture.categoryName]?gesture.categoryName:'';
        handStatus.textContent=name?states[name]:lm?'Гар олдлоо — дохио үзүүлээрэй':'Гар хайж байна…';
        root.querySelectorAll('[data-gesture]').forEach(b=>b.classList.toggle('active',b.dataset.gesture===name));
        if(name!==lastGesture){lastGesture=name;heldSince=t;fired=false;}
        if(name&&!fired&&t-heldSince>380){fired=true;gestureAction(name);}
      }catch(_){stopCamera();help.textContent='Дохио таних үед алдаа гарлаа. Товчуудаар удирдаарай.';return;}
    }
    camRAF=requestAnimationFrame(scan);
  }
  function gestureAction(name){
    if(name==='Open_Palm'){if(!modal.hidden)closeModal();setSpread(true);}
    else if(name==='Closed_Fist'){if(!modal.hidden)closeModal();setSpread(false);setRotate(false);}
    else if(name==='Victory'){setRotate(!fast);}
    else if(name==='Pointing_Up'){setSpread(true);showPhoto(modal.hidden?selected:selected+1);}
  }
  let countdown=0,introTimer=0;
  function open(){
    if(opened)return;opened=true;previousOverflow=document.body.style.overflow;previousFocus=document.activeElement;
    document.body.style.overflow='hidden';root.hidden=false;document.querySelector('main')?.setAttribute('inert','');
    const intro=q('.ny27-intro');intro.hidden=false;intro.style.animation='none';void intro.offsetWidth;intro.style.animation='';
    clearTimeout(introTimer);introTimer=setTimeout(()=>{intro.hidden=true;},2300);
    resize();last=performance.now();mix=0;setSpread(false);setRotate(false);memories=[...holidayPhotos];selected=0;buildCards();
    const generation=++loadGeneration;getMemories(generation);
    updateCount();countdown=setInterval(updateCount,1000);raf=requestAnimationFrame(draw);q('[data-act="exit"]').focus();
  }
  function exit(){
    if(!opened)return;opened=false;loadGeneration++;stopCamera();cancelAnimationFrame(raf);clearInterval(countdown);clearTimeout(introTimer);closeModal();
    root.hidden=true;document.body.style.overflow=previousOverflow;document.querySelector('main')?.removeAttribute('inert');previousFocus?.focus?.();
  }
  launch.addEventListener('click',open);
  root.addEventListener('click',e=>{
    const a=e.target.closest('[data-act]')?.dataset.act;
    if(a==='exit')exit();
    else if(a==='closemodal'||e.target===modal)closeModal();
    else if(a==='spread'){if(e.target.closest('[data-gesture]'))setSpread(true);else setSpread(!spread);}
    else if(a==='tree'){if(!modal.hidden)closeModal();setSpread(false);setRotate(false);}
    else if(a==='rotate')setRotate(!fast);
    else if(a==='point')gestureAction('Pointing_Up');
    else if(a==='camera')startCamera();
    else if(a==='letter')showLetter();
    else if(a==='help')showHelp();
  });
  document.addEventListener('keydown',e=>{
    if(!opened)return;
    if(e.key==='Escape'){e.preventDefault();if(!modal.hidden)closeModal();else exit();}
    if(e.key==='Tab'){
      const scope=modal.hidden?root:modal;const focusable=[...scope.querySelectorAll('button:not([disabled])')].filter(b=>b.getClientRects().length);
      if(!focusable.length)return;
      if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus();}
      else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus();}
    }
  });
  window.addEventListener('pagehide',stopCamera);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&opened)stopCamera();});
})();
