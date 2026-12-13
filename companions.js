// 原畫以 1440 × 900 為座標。只有兩個小畫布會重繪，石階、書包與腳底保持原位。
(() => {
  'use strict';
  const home = document.querySelector('#home');
  const glade = home.querySelector('.glade');
  const pair = glade.querySelector('.sketchbook');
  function layer(name,x,y,w,h) {
    const c = document.createElement('canvas');
    c.className=name;
    c.width=w; c.height=h;
    Object.assign(c.style,{position:'absolute',left:x/14.4+'%',top:y/9+'%',width:w/14.4+'%',height:h/9+'%'});
    const ctx=c.getContext('2d');
    ctx.translate(-x,-y);
    ctx.lineJoin=ctx.lineCap='round';
    pair.prepend(c);
    return ctx;
  }
  const ears=layer('ears',622,0,368,224);
  const tail=layer('dragon',0,344,400,336);
  function paint(ctx,path,fill,stroke,width=3.4) {
    const p=new Path2D(path);
    if(fill){ctx.fillStyle=fill;ctx.fill(p)}
    if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke(p)}
  }
  function gradient(ctx,x,y,a,b,colors){
    const g=ctx.createLinearGradient(x,y,a,b);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  // NB3 的兩張透明畫格表以雙眼對位。只替換耳朵和額頂，保留原畫臉部與眨眼。
  const sheet = new Image();
  const earWidth = 368, earHeight = 224;
  let lastFrame = -1;
  // 每個時間點以秒為單位。短促轉向、停留、放鬆，最後回到原畫。
  const listen = [[0,0],[.05,1],[.10,2],[.15,3],[.20,4],[.24,5],[.30,6],
    [.36,7],[.41,12],[.46,8],[.59,12],[.64,7],[.70,10],[.76,11],
    [.82,4],[.90,3],[.97,2],[1.04,1],[1.12,0]];
  const flick = [[0,0],[.04,1],[.10,2],[.16,3],[.25,2],[.32,1],[.39,0]];
  function frameAt(keys, seconds) {
    let frame = 0;
    for (const [at, cell] of keys) {
      if (seconds < at) break;
      frame = cell;
    }
    return frame;
  }
  function showEars(frame) {
    if (lastFrame === frame || !sheet.complete || !sheet.naturalWidth) return;
    lastFrame = frame;
    ears.clearRect(622,0,earWidth,earHeight);
    function draw(cell, start, width) {
      const x = (cell%4)*earWidth, y = Math.floor(cell/4)*earHeight;
      ears.drawImage(sheet,x+start,y,width,earHeight,622+start,0,width,earHeight);
    }
    if (frame === 12) {
      // 兩耳不同步。左耳先停一格，右耳再往後轉。
      draw(7,0,132);
      draw(9,132,earWidth-132);
    } else draw(frame,0,earWidth);
  }
  // 將固定部分畫一次，避免瀏覽器合成遮罩與視差時又露出原本的耳朵和毛尾。
  const original = pair.querySelector('img');
  const seated = layer('seated',0,0,1440,900);
  const outline = new Path2D('M0 0 H1440 V900 H0 V644 H178 L216 657 264 665 314 662 333 657 319 643 323 622 330 600 328 596 335 568 351 554 367 555 375 535 350 489 H0 Z');
  function placePortrait() {
    if (!original.complete || !original.naturalWidth) return;
    seated.clearRect(0,0,1440,900);
    seated.save();
    seated.clip(outline);
    seated.drawImage(original,0,0,1440,900);
    seated.restore();
    if (sheet.complete && sheet.naturalWidth) {
      seated.clearRect(622,0,368,191);
      showEars(0);
      pair.classList.add('ear-ready');
    }
    pair.classList.add('rigged');
  }
  original.addEventListener('load',placePortrait);
  sheet.onload = placePortrait;
  sheet.src = 'assets/fox-ears.webp?v=121';
  placePortrait();

  // 每一節都保持長度。波由尾根傳向末端，腹甲和鱗斑沿同一組法線生長。
  const angles=[173,174,176,179,181,184,190,202,217,232,248,265,278,290,303,314,324];
  function dragon(t,swish) {
    const ctx=tail;
    ctx.clearRect(0,344,400,336);
    let x=367,y=610;
    const ring=angles.map((angle,i)=>{
      const u=i/(angles.length-1);
      const phase=t*1.65-u*2.65;
      const a=(angle+u*u*(33*Math.sin(phase)+10*Math.sin(t*2.56-u*3.5)+swish*46))*Math.PI/180;
      const dx=Math.cos(a),dy=Math.sin(a);
      const r=51*(1-Math.pow(u,1.52))+1;
      const cx=x,cy=y;
      x+=dx*20; y+=dy*20;
      return (v,along=0)=>[cx+dy*r*v+along*dx,cy-dx*r*v+along*dy];
    });
    // 以相鄰節點的中點作為曲線接點，避免內彎處出現銳角。
    function curve(points) {
      let d='M'+points[0];
      for(let i=1;i<points.length-1;i++){
        const [a,b]=points[i], [c,e]=points[i+1];
        d+=' Q'+points[i]+' '+[(a+c)/2,(b+e)/2];
      }
      return d+' L'+points.at(-1);
    }
    const edge=v=>ring.map(p=>p(v));
    const back=edge(-1),belly=edge(1);
    const contour=curve(back)+curve(belly.reverse()).replace('M','L')+'Z';
    const jade=gradient(ctx,173,484,296,676,['#b6d5bd','#95b9ab','#6e978a','#456961']);
    paint(ctx,contour,jade);
    ctx.save();ctx.clip(new Path2D(contour));
    paint(ctx,curve(edge(.46))+curve(edge(1.3).reverse()).replace('M','L')+'Z',
      gradient(ctx,170,495,320,666,['#fff0c9','#dcc6a6','#9f8870']),'#795e47',1.8);
    for(let i=2;i<13;i++) {
      const p=ring[i];
      paint(ctx,'M'+p(.49)+' Q'+p(.77,5)+' '+p(1,1),null,'#835e467d',2);
    }
    paint(ctx,curve(edge(-.86).slice(4,15)),null,'#ffedba9e',4.2);
    for(const i of [3,5,6,9,11]){
      const p=ring[i];
      paint(ctx,'M'+p(-.34,-6)+' Q'+p(.02,1)+' '+p(-.32,7),null,'#365e536b',2.8);
      paint(ctx,'M'+p(-.51,2)+' L'+p(-.53,6),null,'#fff6d78a',2.6);
    }
    ctx.restore();
    paint(ctx,contour,null,'#322820',4.1);
  }

  let elapsed=0, previous=0, timer=0, reply=-8;
  const pulse=(t,at,w)=>Math.exp(-(((t-at)/w)**2));
  function pose(t) {
    const dt=t-reply;
    const cycle=t%16.8;
    let frame=0;
    if(dt<1.3) frame=frameAt(listen,dt);
    else if(cycle>=11.4) frame=frameAt(flick,cycle-11.4);
    else if(cycle>=6.7) frame=frameAt(listen,cycle-6.7);
    else if(cycle>=1.8) frame=frameAt(flick,cycle-1.8);
    showEars(frame);

    dragon(t,Math.sin(dt*8)*pulse(dt,.68,.44));
  }
  function animate() {
    const now=performance.now();
    if(previous)elapsed+=Math.min(90,now-previous)/1000;
    previous=now;
    pose(elapsed);
    timer=setTimeout(animate,1000/30);
  }
  function sync(){
    clearTimeout(timer);
    previous=0;
    if(glade.classList.contains('active')) animate();
    else showEars(0);
  }
  // 輕點白狐會抖耳，尾尖跟著回應。點擊導覽或按鈕不會觸發。
  home.addEventListener('click',e=>{
    if(e.target.closest('button,a')||!glade.classList.contains('active'))return;
    const box=pair.getBoundingClientRect();
    const x=1440*(e.clientX-box.left)/box.width, y=900*(e.clientY-box.top)/box.height;
    if(elapsed-reply>1.15&&x>625&&x<1360&&y>0&&y<610)reply=elapsed;
  });
  pose(0);

  new MutationObserver(sync).observe(glade,{attributes:true,attributeFilter:['class']});
  sync();
})();
