'use strict';
const $ = (selector) => document.querySelector(selector);
const gh = 'https://github.com/Teafox113';
const icons = {
  github:'<path stroke="none" fill="currentColor" d="M12 .9a11.3 11.3 0 0 0-3.6 22c.57.1.78-.24.78-.54v-2.12c-3.15.69-3.82-1.34-3.82-1.34-.51-1.31-1.25-1.66-1.25-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1 1.73 2.66 1.23 3.31.94.1-.73.4-1.23.72-1.51-2.52-.29-5.16-1.26-5.16-5.6 0-1.24.44-2.26 1.17-3.06-.12-.28-.51-1.44.11-3 0 0 .95-.3 3.12 1.17a10.8 10.8 0 0 1 5.68 0C17 5.19 17.95 5.5 17.95 5.5c.62 1.56.23 2.72.11 3 .73.8 1.17 1.82 1.17 3.06 0 4.35-2.65 5.3-5.17 5.59.41.35.77 1.04.77 2.1v3.12c0 .3.2.65.79.54A11.3 11.3 0 0 0 12 .9Z"/>',
  folder:'<path d="M3 18V5a1 1 0 0 1 1-1h5l2.5 3H19a1 1 0 0 1 1 1v2M3 19l2.6-8.3a1 1 0 0 1 1-.7H22l-2.8 9H3z"/>',
  search:'<circle cx="10.4" cy="10.4" r="6.9"/><path d="m16 16 5 5"/>',
  grid:'<g fill="currentColor" stroke="none"><rect x="3" y="3" width="7.7" height="7.7" rx="1.3"/><rect x="13.3" y="3" width="7.7" height="7.7" rx="1.3"/><rect x="3" y="13.3" width="7.7" height="7.7" rx="1.3"/><rect x="13.3" y="13.3" width="7.7" height="7.7" rx="1.3"/></g>',
  list:'<path stroke-width="2.2" d="M8.5 5.5H21M8.5 12H21M8.5 18.5H21M3 5.5h.6M3 12h.6M3 18.5h.6"/>',
  reset:'<path d="M4 4v6h6M4 10a8.4 8.4 0 1 1 .3 6"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  globe:'<circle cx="12" cy="12" r="9.4"/><path d="M3 12h18M12 2.6c-5.4 5-5.4 13.8 0 18.8 5.4-5 5.4-13.8 0-18.8Z"/>',
  mute:'<path d="m12 4-6 5H3v6h3l6 5ZM16.5 9.5l5 5m0-5-5 5"/>',
  sound:'<path d="m12 4-6 5H3v6h3l6 5ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  game:'<path d="M8 6h8c4.4 0 5.5 6.3 6 10.3.3 3-2.2 3.8-4.1 2l-2.4-2.4h-7l-2.4 2.4c-2 1.8-4.5 1-4.1-2C2.5 12.3 3.6 6 8 6ZM6 11h4M8 9v4M15.5 12h.1M18 10h.1"/>',
  book:'<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  releases:'<path d="m12 3 9 5-9 5-9-5Zm9 5v9l-9 5-9-5V8m9 5v9M7.5 5.5l9 5"/>',
  link:'<path d="M9 15l6-6M7 11l-2 2a4.4 4.4 0 0 0 6.2 6.2l2.2-2.2m3.6-4 2-2a4.4 4.4 0 0 0-6.2-6.2L10.6 7"/>'
};
function icon(key){
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
}
document.querySelectorAll('[data-i]').forEach(node=>node.outerHTML=icon(node.dataset.i));

const search=$('#query'), gallery=$('#gallery'), panel=$('#panel');
const groups=['全部','互動網站','遊戲','創作工具','實用工具'];
const catBar=$('#categories');
let group='全部';

function urlFor(p){return p.site || gh+'/'+p.repo}
function external(url,body,classes,label){
  return '<a target="_blank" rel="noopener noreferrer" class="'+classes+'" href="'+url+'" title="'+label+'（另開分頁）" aria-label="'+label+'（另開分頁）">'+body+'</a>';
}
function imageQuery(p){return p.imageVersion?'?v='+encodeURIComponent(p.imageVersion):''}
function card(p,i){
  const status = p.status ? '<span class="work-status" aria-hidden="true">'+p.status+'</span>' : '';
  const cue = p.status ? '・'+p.status : '';
  const shortcut = (p.site?external(p.site,icon('globe'),'jump',p.name+cue+'・'+p.action):'')
    + (p.repo?external(gh+'/'+p.repo,icon('github'),'jump',p.name+'・GitHub'):'');
  return '<article><div class="cover"><img src="assets/'+p.id+'.webp'+imageQuery(p)+'" alt="" '+(i>2?'loading="lazy"':'')+'>'+status+'</div>'+
    '<div class="caption"><h3><button class="card-link" data-open="'+p.id+'" aria-haspopup="dialog">'+p.name+(cue?'<span class="sr">'+cue+'</span>':'')+'</button></h3>'+
    '<div class="jumps">'+shortcut+'</div><p>'+p.line+'</p><span class="kind">'+p.category+'</span></div></article>';
}
function normalize(value){return value.normalize('NFKC').toLowerCase().replace(/[\s._/·-]/g,'')}
catBar.innerHTML=groups.map(c=>'<button aria-pressed="false">'+c+'</button>').join('');
function render(){
  for(const b of catBar.children)b.setAttribute('aria-pressed',String(b.textContent===group));
  const terms=search.value.trim().split(/\s+/).map(normalize);
  const results=projects.filter(p=>{
    const s=normalize([p.name,p.category,p.status,p.platform,p.line,p.body,p.tags,p.repo,p.site?'網站 Sites':'',p.repo?'GitHub':''].join(' '));
    return (group==='全部'||p.category===group) && terms.every(t=>s.includes(t));
  });
  gallery.innerHTML=results.filter(p=>p.id!=='ferrea').map(card).join('');
  gallery.hidden=!gallery.children.length;
  $('#type').hidden=!results.some(p=>p.id==='ferrea');
  $('#empty').hidden=results.length!==0;
  $('#count').textContent=group+'，共 '+results.length+' 件作品';
}
catBar.onclick=e=>{if(e.target.matches('button')){group=e.target.textContent;render()}};
$('#layouts').onclick=e=>{
  const current=e.target.closest('button');
  if(!current)return;
  for(const b of $('#layouts').children)b.setAttribute('aria-pressed',String(b===current));
  gallery.classList.toggle('list',current.dataset.mode==='list');
};
search.oninput=render;
$('#clear').onclick=()=>{search.value='';group='全部';render();search.focus()};
document.addEventListener('keydown',e=>{
  if(panel.open||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  if(e.key==='/'&&!e.target.matches('input')){e.preventDefault();search.focus()}
});
const textInput=$('#test-text');
function typeset(){
  $('#spec-text').textContent=textInput.value.trim()||'Vulpes Ferrea';
  const length=Array.from($('#spec-text').textContent).length;
  $('.sample').style.setProperty('--scale',(length>14?8.2:12.6)+'cqi');
}
textInput.oninput=typeset;
$('#reset').onclick=()=>{textInput.value=textInput.defaultValue;typeset();textInput.select()};
render();

const action=(url,label,symbol,main=false)=>external(url,icon(symbol)+label,main?'primary':'secondary',label);
function detail(p){
  const site=p.site?action(p.site,p.status?p.action+'（'+p.status+'）':p.action,p.category==='遊戲'?'game':'globe',true):'';
  const repo=p.repo?action(gh+'/'+p.repo,'GitHub 專案','github',!site&&!p.release):'';
  const release=p.release?action(urlFor(p)+'/releases','查看發行版本','releases',true):'';
  const other=p.related?action(gh+'/'+p.related,'擴充功能政策','book'):'';
  const shot=p.screen?'<figure><img src="assets/'+p.id+'-screen.'+p.screen+imageQuery(p)+'" alt="'+p.name+' '+(p.caption||'實際畫面')+'"><figcaption>'+(p.caption||'實際畫面')+'</figcaption></figure>':
    '<img class="still" src="assets/'+p.id+'.webp" alt="">';
  return '<div class="copy"><h2 id="panel-title">'+p.name+'</h2><div class="byline">'+p.platform+'</div><p>'+p.body+
    '</p><div class="actions">'+site+release+repo+other+'</div></div>'+shot;
}
function about(){
  return '<div class="copy bio"><img src="assets/creator-avatar.png" alt="FloofyFox 頭像" width="90" height="90"><h2 id="panel-title">嗨，我是 FloofyFox。</h2>'+
    '<p>我喜歡做可以動手玩的東西。有時候，是試著讓書架上的光跟著手指走。有時候，是想知道四張牌能藏進多少線索。</p>'+
    '<p>我也把寫小說、畫像素圖、整理文件時會用到的功能，做成自己能天天打開的工具。這裡收著這些小實驗和它們長成的作品。</p>'+
    '<div class="actions">'+action(gh,'我的 GitHub','github',true)+'</div></div>';
}
function info(){
  return '<div class="copy info"><h2 id="panel-title">網站資訊</h2><div class="byline">FloofyFox · 作品集 v1.2.1 · 2026-12-14</div>'+
    '<h3>本版內容</h3><p>輕點白狐，牠會把耳朵轉向兩側，再慢慢豎起來。工匠的龍尾會跟著輕擺。拱門外的晨昏依裝置的當地時間呈現，不使用定位。「公主的防線」仍在開發中，可開啟試玩版。首頁有 FloofyFox 的原創角色和白狐。石座和草地會一起移動，前方的藤蔓、蝴蝶與蕨葉各有不同的速度。可按右下角的按鈕暫停動態，也會依裝置的減少動態設定顯示靜態插畫。</p><p>作品集收錄互動網站、遊戲與工具，可搜尋、切換清單、查看作品畫面和試寫鐵狐體。深淵彈珠的封面取自遊戲主畫面，其餘封面為作品意象插畫。各作品的支援環境與授權請見原專案。</p>'+
    '<h3>隱私與使用</h3><p>搜尋、試字與音樂都在瀏覽器內處理。本站沒有加入訪客追蹤，重新整理即清除輸入。外部網站和代管服務依各自的政策處理連線。作品清單由作者整理，沒有即時同步。</p>'+
    '<h3>素材與授權</h3><p>首頁插畫使用 imagegen 與 Nano Banana 3 輔助繪製，作品意象插畫使用 imagegen。頭像由 FloofyFox 提供。配樂由瀏覽器合成。本站使用原生 JavaScript。</p>'+
    '<div class="credits"><a href="assets/OFL-Fraunces.txt" target="_blank" rel="noopener">Fraunces · OFL 1.1</a><a href="assets/OFL-Vulpes.txt" target="_blank" rel="noopener">鐵狐體 · OFL 1.1</a><a href="credits.txt" target="_blank" rel="noopener">完整素材來源</a></div></div>';
}
function show(key){
  const project=projects.find(p=>p.id===key);
  if(!project&&!['info','about'].includes(key))return;
  $('#content').innerHTML=project?detail(project):key==='about'?about():info();
  panel.showModal();panel.scrollTop=0;
}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-open]');
  if(trigger)show(trigger.dataset.open);
});
$('#close').onclick=()=>panel.close();
panel.onclick=e=>{
  if(e.target!==panel)return;
  const rect=panel.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)panel.close();
};
// 輕柔的原創音型，只在訪客按下播放後建立聲音。
const music=$('#music');
let context,timer,bus,bar=0;
function phrase(){
  const chords=[[50,57,62,66,69],[45,52,61,64,69],[47,54,62,66,73],[43,50,59,62,69]];
  const notes=chords[bar++%chords.length];
  const t=context.currentTime+0.05;
  [0,2,3,4,1,2,3].forEach((step,i)=>{
    const o=context.createOscillator(),g=context.createGain(),start=t+[0,.5,1,1.75,2.5,3,3.5][i];
    o.frequency.value=440*2**((notes[step]-69)/12);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(i === 0 ? .072 : .042,start+.065);
    g.gain.exponentialRampToValueAtTime(.0001,start+3.6);
    o.connect(g).connect(bus);o.start(start);o.stop(start+3.7);
  });
  timer=setTimeout(phrase,4800);
}
function musicState(on){
  music.setAttribute('aria-pressed',String(on));music.title=on?'關閉背景音樂':'播放背景音樂';
  music.innerHTML=icon(on?'sound':'mute');
}
function stop(){
  clearTimeout(timer);
  if(bus){const b=bus;b.gain.setTargetAtTime(0,context.currentTime,.04);setTimeout(()=>b.disconnect(),300);bus=null}
  musicState(false);
}
music.onclick=async()=>{
  if(bus){stop();return}
  music.disabled=true;
  try{
    context??=new (window.AudioContext||window.webkitAudioContext)();
    await context.resume();
    bus=context.createGain();bus.connect(context.destination);phrase();musicState(true);
  }catch{stop();music.title='此瀏覽器無法播放音樂';music.hidden=true}
  finally{music.disabled=false}
};
window.addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&bus)stop()});
