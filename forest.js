// 森林首頁使用原生圖層。只有在捲動、移動指標或改變視窗時才安排繪製。
(() => {
  'use strict';
  const root = document.querySelector('#home');
  const scene = root.querySelector('.glade');
  const button = root.querySelector('#wind');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const planes = [
    // 圖層、指標水平與垂直行程、捲動行程（相對於首頁寬高）
    // 背景包含石座腳下的路面。整塊地面只套用一次位移，確保接地點不變。
    ['.terrain', .005, .005, .048],
    ['.meadow', -.008, -.012, .021],
    ['.tendrils', -.014, -.018, -.088],
    ['.bracken', -.013, -.008, -.022]
  ].map(([selector, ...amounts]) => [scene.querySelector(selector), ...amounts]);

  let width, height, targetX = 0, targetY = 0, x = 0, y = 0, frame = 0, time = 0;
  let paused = false, visible = true, active = false;
  const clamp = t => Math.max(-1, Math.min(1,t));
  const queue = () => { if (active && !frame) frame = requestAnimationFrame(draw); };
  function draw(now) {
    frame = 0;
    const step = 1 - Math.exp(-Math.min(44, now - time) / 95);
    time = now;
    x += (targetX - x) * step;
    y += (targetY - y) * step;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > .002) queue();
    else { x = targetX; y = targetY; }
    const scroll = Math.min(height, Math.max(0, window.scrollY));
    for (const [el, dx, dy, speed] of planes) {
      const tx = width * x * dx;
      const ty = scroll * speed + height * y * dy;
      el.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0)';
    }
  }
  function center() { targetX = targetY = 0; queue(); }
  function measure() {
    width = root.clientWidth;
    height = root.clientHeight;
    center();
  }
  function update() {
    active = !paused && visible && !document.hidden && !reduced.matches;
    button.hidden = reduced.matches;
    button.classList.toggle('still', paused);
    button.title = paused ? '繼續森林動態' : '暫停森林動態';
    button.setAttribute('aria-label',button.title);
    scene.classList.toggle('active', active);
    if (active) queue();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
      targetX = targetY = x = y = 0;
      if (paused || reduced.matches) for (const [el] of planes) el.style.removeProperty('transform');
    }
  }
  button.addEventListener('click', () => { paused = !paused; update(); });
  root.addEventListener('pointermove', event => {
    if (!active || !fine.matches || event.pointerType === 'touch') return;
    targetX = clamp(event.clientX / width * 2 - 1);
    targetY = clamp((event.clientY + window.scrollY) / height * 2 - 1);
    queue();
  }, {passive:true});
  root.addEventListener('pointerleave', center);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
  fine.addEventListener('change', center);
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', measure);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(root);
  measure();
  update();
})();
