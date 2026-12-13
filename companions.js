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
  const ears=layer('ears',520,-35,475,254);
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
  // 耳根固定在額頭後方。外緣先向側面轉，接著耳尖向前翻，露出耳背。
  function ear(near,amount) {
    const ctx=ears;
    ctx.save();
    ctx.translate(near?813:725,near?164:154);
    ctx.rotate((near?-.30:-.58)+(near ? .78 : -.68)*amount);
    const H=near?160:142;
    const h=H-amount*45, bend=(near?1:-1)*amount*31;
    const fur=gradient(ctx,-48,-30,46,-90,['#efc699','#f7d5ad','#ffebc9']);
    paint(ctx,`M-48 24 Q-58 -38 -26 ${-h*.71} Q${bend-5} ${-h-10} ${bend+2} ${-h}
      Q${bend+34} ${-h*.72} 51 22`,fur,'#38281d',4.6);
    paint(ctx,`M-35 -2 Q-34 -66 ${bend} ${-h+25} Q${bend+14} ${-h+26} 19 -1
      L5 -18 L10 -7 L-9 -22 L-7 -8 L-26 -24 L-21 1`,
      gradient(ctx,0,-h,0,0,['#a96042','#df996d','#f3c59c']),'#996442',2.6);
    paint(ctx,`M-43 -31 Q-33 ${-h+42} ${bend} ${-h+6}`,null,'#fff2d5',4);
    paint(ctx,'M-32 -9 l5 12 m5 -26 l10 14 m0 -4 l6 5 M13 -23 l6 17',null,'#8b5a40',2);
    const f=Math.max(0,(amount-.37)/.63);
    if(f>0){
      const dir=near?1:-1;
      ctx.save();ctx.globalAlpha=Math.min(1,f*3);ctx.translate(bend,-h+2);ctx.scale(dir,1);
      paint(ctx,`M-18 ${f*37} Q-6 -10 18 15 Q${21+f*33} ${18+f*20} ${21+f*18} ${16+f*58}
        Q${17+f*16} ${18+f*58} -18 ${37*f}Z`,fur,'#503526',3.5);
      paint(ctx,'M3 8 Q19 15 23 23',null,'#fff3db',3);
      ctx.restore();
    }
    ctx.restore();
  }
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
    const left=pulse(t%9.8,2.1,.19)+.52*pulse(t%9.8,2.54,.12)+.72*pulse(t%9.8,7,.26);
    const right=pulse(t%12.3,4.52,.25)+.59*pulse(t%12.3,4.97,.14)+.8*pulse(t%12.3,7.17,.2);
    ears.clearRect(520,-35,475,254);
    ear(false,Math.min(1,left+pulse(dt,.22,.15)));
    ear(true,Math.min(1,right+pulse(dt,.37,.18)+.52*pulse(dt,.78,.12)));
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
  }
  // 輕點白狐會抖耳，尾尖跟著回應。點擊導覽或按鈕不會觸發。
  home.addEventListener('click',e=>{
    if(e.target.closest('button,a')||!glade.classList.contains('active'))return;
    const box=pair.getBoundingClientRect();
    const x=1440*(e.clientX-box.left)/box.width, y=900*(e.clientY-box.top)/box.height;
    if(x>625&&x<1360&&y>0&&y<610)reply=elapsed;
  });
  pose(0);
  pair.classList.add('rigged');
  new MutationObserver(sync).observe(glade,{attributes:true,attributeFilter:['class']});
  sync();
})();
