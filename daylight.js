// 時間只來自訪客裝置。沿用原始遠山和雲層，色光在相鄰時段間連續變化。
(() => {
  'use strict';
  const glade=document.querySelector('#home .glade');
  const scene=glade.querySelector('img.scene');
  const sky=document.createElement('canvas');
  sky.className='scene daylight';
  sky.setAttribute('aria-hidden','true');
  const ctx=sky.getContext('2d');
  if(!ctx)return;
  // 當地小時、天頂、地平線、遠山、環境光、星月亮度
  const night=['#395889','#8db8db','#7192b5','#8698bc',1];
  const day=['#f5ffff','#ffffff','#ffffff','#ffffff',0];
  const stops=[
    [0,...night],[4.5,...night],
    [5.5,'#6b779c','#f7b89d','#98849a','#b3afc1',.4],
    [6.5,'#b4c6de','#ffdfba','#edc3aa','#f4dcd0',0],
    [8,...day],[10.5,'#b9deef','#f4faff','#e3f4fe','#fbffff',0],
    [14,'#bfdfef','#f5fbff','#e7f6ff','#fcffff',0],[16,...day],
    [17.5,'#c5a6ad','#ffd1a4','#d7b5aa','#ffeddd',0],
    [18.5,'#82799b','#ffa58f','#a18da0','#ceafaf',.12],
    [19.5,'#384f76','#8788ae','#627193','#8b96b4',.82],
    [21,...night],[24,...night]
  ];
  function palette(hours) {
    const j=stops.findIndex(s=>s[0]>hours);
    const a=stops[j-1], b=stops[j];
    const u=(hours-a[0])/(b[0]-a[0]), k=u*u*(3-2*u);
    const mix=(x,y)=>x+(y-x)*k;
    const colors=[1,2,3,4].map(i=>'rgb('+[1,3,5].map(c=>Math.round(mix(
      parseInt(a[i].slice(c,c+2),16),parseInt(b[i].slice(c,c+2),16)))).join(',')+')');
    return [...colors,mix(a[5],b[5])];
  }
  function lights(alpha){
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.fillStyle='#fff0c6';
    ctx.shadowColor='#ffdeb3';
    ctx.shadowBlur=5;
    const stars=[[179,102,2],[208,136,3.4],[228,71,1.9],[247,109,2.4],[265,58,2.3],
      [281,82,1.8],[339,45,1.6],[350,117,2.8],[367,83,1.5],[394,124,1.9],[415,167,3.2],
      [446,128,1.7],[466,95,2.1],[483,151,2.1],[501,189,1.7],[154,216,1.8],[214,186,1.3],
      [257,162,1.5],[289,182,2.7],[372,187,1.5],[124,185,1.8],[75,232,2.6]];
    for(const [x,y,r] of stars){
      ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
      if(r>3)ctx.fill(new Path2D(`M${x} ${y-10}l2 8 6 2-6 2-2 8-2-8-6-2 6-2Z`));
    }
    // 月牙及月暈位於兩串垂藤之間，避開上方導覽。
    ctx.translate(311,125);
    ctx.rotate(-.33);
    const halo=ctx.createRadialGradient(0,0,16,0,0,80);
    halo.addColorStop(0,'rgba(255,231,178,.22)');halo.addColorStop(1,'rgba(255,232,197,0)');
    ctx.shadowBlur=0; ctx.fillStyle=halo;ctx.fillRect(-82,-82,164,164);
    ctx.fillStyle='#fff1cb';ctx.shadowBlur=5;
    ctx.fill(new Path2D('M-2 -32 A32 32 0 1 0 29 14 A34 34 0 0 1 -2 -32'));
    ctx.restore();
  }
  let stamp='',timer;
  function render(){
    if(!scene.complete||!scene.naturalWidth)return;
    const now=new Date(),hours=now.getHours()+now.getMinutes()/60;
    const key=scene.currentSrc+'@'+hours;
    if(key===stamp)return;
    stamp=key;
    const [top,horizon,hills,ambient,nightlight]=palette(hours);
    const w=scene.naturalWidth,h=scene.naturalHeight;
    const mobile=w<h;
    sky.width=w; sky.height=h;
    ctx.drawImage(scene,0,0);
    ctx.globalCompositeOperation='multiply';
    ctx.fillStyle=ambient;ctx.fillRect(0,0,w,h);
    // 拱門在兩種原畫上的支點。漸層在門框外淡出，保留室內較暖的反射光。
    ctx.save();
    if(mobile)ctx.setTransform(.81,0,0,.81,738,793);
    else ctx.translate(2173,147);
    // 在畫布上以羽化遮罩接合拱門和山谷，避免石柱上出現硬邊。
    const veil=document.createElement('canvas');
    veil.width=1080;veil.height=1260;
    const v=veil.getContext('2d');
    v.translate(250,225);
    const g=v.createLinearGradient(0,0,0,875);
    for(const [k,c] of [[0,top],[.113,top],[.292,horizon],[.42,hills],[.72,hills],[1,'white']])g.addColorStop(k,c);
    v.fillStyle=g;v.fillRect(-250,-225,1080,1260);
    v.globalCompositeOperation='destination-in';
    v.translate(290,383); v.scale(1,1.36);
    const edge=v.createRadialGradient(0,0,272,0,0,477);
    edge.addColorStop(0,'white');edge.addColorStop(.18,'rgba(255,255,255,.94)');
    edge.addColorStop(.8,'rgba(255,255,255,.09)');edge.addColorStop(1,'transparent');
    v.fillStyle=edge;v.fillRect(-540,-540,1080,1080);
    ctx.drawImage(veil,-250,-225);
    ctx.globalCompositeOperation='source-over';
    if(nightlight>0)lights(nightlight);
    ctx.restore();
    ctx.globalCompositeOperation='source-over';
    if(!sky.isConnected)scene.parentNode.after(sky);
    glade.style.setProperty('--dusk',nightlight.toFixed(3));
    glade.dataset.hour=String(now.getHours());
  }
  function schedule(){
    clearTimeout(timer);
    if(document.hidden)return;
    render();
    timer=setTimeout(schedule,60100-Date.now()%60000);
  }
  scene.addEventListener('load',schedule);
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('pageshow',schedule);
  window.addEventListener('focus',schedule);
  schedule();
})();
