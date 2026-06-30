/* =====================================================================
   1000X — interactions
   preloader · scroll progress · reveal-on-scroll · counters · nav dots
   magnetic buttons · interactive background mesh · headline write-on
   ===================================================================== */

/* preloader */
addEventListener('load',()=>setTimeout(()=>document.getElementById('pre').classList.add('done'),600));

/* sticky header + scroll progress bar */
const hdr=document.getElementById('hdr'),prog=document.getElementById('prog');let tick=false;
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{
  const y=scrollY,h=document.documentElement;hdr.classList.toggle('scrolled',y>16);
  prog.style.width=(y/(h.scrollHeight-h.clientHeight)*100)+'%';tick=false;});},{passive:true});

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.r').forEach(el=>io.observe(el));

/* animated stat counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;
  const end=+el.dataset.count,suf=el.dataset.suffix||'';let v=0,s=Math.max(1,end/40);
  const t=setInterval(()=>{v+=s;if(v>=end){v=end;clearInterval(t)}el.textContent=Math.round(v)+suf},20);cio.unobserve(el);}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));

/* side nav dots active state */
const secs=[...document.querySelectorAll('main > section')],dots=[...document.querySelectorAll('.dots a')];
const ao=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);dots.forEach(d=>d.classList.toggle('on',+d.dataset.i===i))}}),{threshold:.4});
secs.forEach(s=>ao.observe(s));

/* magnetic primary buttons */
document.querySelectorAll('.btn-primary,.btn-light').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.26 - 2}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
});

/* ---------- interactive green MESH (mouse / drag ripples + glow net) ---------- */
(function(){
  const cv=document.getElementById('wave');if(!cv)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const ctx=cv.getContext('2d');
  const DPR=Math.min(1.5,window.devicePixelRatio||1);   /* cap DPR — fewer pixels to push */
  let W,H,pts=[],gap,cols,rows;

  /* faint static grid is pre-rendered ONCE to an offscreen canvas and blitted
     each frame, so only the lit nodes/lines near the cursor are computed live */
  const base=document.createElement('canvas'),bctx=base.getContext('2d');
  function build(){
    gap=innerWidth<700?56:46;                            /* lower density */
    W=cv.width=base.width=Math.floor(innerWidth*DPR);
    H=cv.height=base.height=Math.floor(innerHeight*DPR);
    cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';
    pts=[];
    cols=Math.ceil(innerWidth/gap)+1;rows=Math.ceil(innerHeight/gap)+1;
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)pts.push({x:c*gap,y:r*gap,g:0});
    bctx.clearRect(0,0,W,H);
    bctx.fillStyle='rgba(110,120,105,0.05)';
    const sz=0.9*DPR;bctx.beginPath();
    for(let i=0;i<pts.length;i++){const p=pts[i];bctx.moveTo(p.x*DPR+sz,p.y*DPR);bctx.arc(p.x*DPR,p.y*DPR,sz,0,6.283);}
    bctx.fill();
  }
  build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();wake();},150)});

  let mx=-1e4,my=-1e4,lx=-1e4,ly=-1e4,ripples=[],running=false,idle=0,pfx=0,pfy=0;
  function wake(){if(!running){running=true;idle=0;requestAnimationFrame(frame);}}
  addEventListener('pointermove',e=>{
    mx=e.clientX;my=e.clientY;
    const dx=mx-lx,dy=my-ly;
    if(dx*dx+dy*dy>140){ripples.push({x:mx,y:my,t:0,s:1});lx=mx;ly=my;if(ripples.length>16)ripples.shift();}
    wake();
  },{passive:true});
  addEventListener('pointerdown',e=>{ripples.push({x:e.clientX,y:e.clientY,t:0,s:2.2});wake();});
  document.addEventListener('mouseleave',()=>{mx=my=-1e4});

  const LIFE=80,REACH=160;
  function frame(){
    ctx.clearRect(0,0,W,H);
    ctx.drawImage(base,0,0);
    for(let k=0;k<ripples.length;k++)ripples[k].t++;
    ripples=ripples.filter(r=>r.t<LIFE);

    const onScreen=mx>-9999,lit=[];
    for(let i=0;i<pts.length;i++){
      const p=pts[i];let glow=0;
      if(onScreen){const cdx=p.x-mx,cdy=p.y-my;
        if(cdx>-REACH&&cdx<REACH&&cdy>-REACH&&cdy<REACH){
          const cd=Math.sqrt(cdx*cdx+cdy*cdy);glow+=Math.max(0,1-cd/REACH)*0.7;}}
      for(let k=0;k<ripples.length;k++){
        const r=ripples[k],dx=p.x-r.x,dy=p.y-r.y,rad=r.t*8.0,mR=rad+110;
        if(dx>mR||dx<-mR||dy>mR||dy<-mR)continue;          /* cheap reject — no sqrt/exp far away */
        const d=Math.sqrt(dx*dx+dy*dy);
        glow+=Math.exp(-Math.abs(d-rad)/36)*(1-r.t/LIFE)*r.s;
      }
      if(glow>1)glow=1;p.g=glow;
      if(glow>0.06)lit.push(i);
    }

    /* mesh lines between lit neighbours only */
    ctx.lineWidth=DPR;
    for(let n=0;n<lit.length;n++){
      const i=lit[n],p=pts[i],c=i%cols,r=(i/cols)|0;
      if(c+1<cols){const q=pts[i+1],m=(p.g+q.g)/2;if(m>0.12){
        ctx.strokeStyle='rgba('+((120+90*m)|0)+','+((140+103*m)|0)+','+((90+30*m)|0)+','+(m*0.55).toFixed(3)+')';
        ctx.beginPath();ctx.moveTo(p.x*DPR,p.y*DPR);ctx.lineTo(q.x*DPR,q.y*DPR);ctx.stroke();}}
      if(r+1<rows){const q=pts[i+cols],m=(p.g+q.g)/2;if(m>0.12){
        ctx.strokeStyle='rgba('+((120+90*m)|0)+','+((140+103*m)|0)+','+((90+30*m)|0)+','+(m*0.55).toFixed(3)+')';
        ctx.beginPath();ctx.moveTo(p.x*DPR,p.y*DPR);ctx.lineTo(q.x*DPR,q.y*DPR);ctx.stroke();}}
    }

    /* lit nodes only (no shadowBlur — that was the lag) */
    for(let n=0;n<lit.length;n++){
      const p=pts[lit[n]],glow=p.g;
      const a=0.05+glow*0.9,rr=(110+74*glow)|0,gg=(120+123*glow)|0,bb=(105-43*glow)|0,sz=(0.9+glow*2.6)*DPR;
      ctx.beginPath();ctx.arc(p.x*DPR,p.y*DPR,sz,0,6.283);
      ctx.fillStyle='rgba('+rr+','+gg+','+bb+','+a.toFixed(3)+')';
      ctx.fill();
    }

    /* pause the loop when nothing is moving — saves battery / CPU.
       wake() restarts it instantly on the next pointer move or resize. */
    if(ripples.length===0 && mx===pfx && my===pfy){if(++idle>3){running=false;return;}}
    else idle=0;
    pfx=mx;pfy=my;
    requestAnimationFrame(frame);
  }
  wake();
})();

/* ---------- headline writes itself (once on load + one replay on first hover) ---------- */
(function(){
  const h1=document.getElementById('hero-h1');if(!h1)return;
  let i=0;
  (function walk(node){
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const frag=document.createDocumentFragment();
        for(const ch of n.textContent){
          if(ch===' '){frag.appendChild(document.createTextNode(' '));}
          else{const s=document.createElement('span');s.className='ch';s.textContent=ch;s.style.setProperty('--i',i++);frag.appendChild(s);}
        }
        n.replaceWith(frag);
      }else if(n.nodeType===1&&n.tagName!=='BR'){walk(n);}
    });
  })(h1);
  const tail=h1.querySelector('.accent')||h1;
  const caret=document.createElement('span');caret.className='caret';tail.appendChild(caret);
  let busy=false;
  function play(){if(busy)return;busy=true;h1.classList.remove('writing');void h1.offsetWidth;h1.classList.add('writing');
    setTimeout(()=>{busy=false},i*28+650);}
  /* allow exactly ONE replay on the first hover, then stop — no repeat on every hover */
  function once(){play();h1.removeEventListener('mouseenter',once);}
  h1.addEventListener('mouseenter',once);
  setTimeout(play,1000);
})();
