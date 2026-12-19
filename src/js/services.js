

/* One auto-advancing service carousel at a time, on all screens. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const panels = [...document.querySelectorAll('.evxShowcase')];
  const update = [];
  let active = -1, frame = 0;
  function setActive(index) {
    if (index === active) return;
    active = index;
    refresh();
  }
  function followScroll() {
    frame = 0;
    let next = -1, best = Infinity;
    panels.forEach((panel, i) => {
      const {top, bottom, height} = panel.getBoundingClientRect();
      const visible = Math.min(innerHeight, bottom) - Math.max(0, top);
      if (!height || visible < Math.min(height, innerHeight) * .48) return;
      // A small buffer prevents flickering when scrolling near a boundary.
      const distance = Math.abs((top + bottom - innerHeight) / 2) - (i === active ? 32 : 0);
      if (distance < best) { next = i; best = distance; }
    });
    setActive(next);
  }
  function queueScroll() {
    if (!frame) frame = requestAnimationFrame(followScroll);
  }
  const snapshot = document.getElementById('snapshot');
  const catalogs = [...document.querySelectorAll('dialog.evxCatalog')];

  panels.forEach((panel, position) => {
    const caption = panel.querySelector('.evxCaptions');
    const art = panel.querySelector('.evxArtwork');
    const layers = [Array.from(caption.children), Array.from(art.children)];
    const name = panel.querySelector('h2').textContent;
    const dots = [...panel.querySelectorAll('.evxDots button')];
    const toggle = panel.querySelector('.evxPlay');
    const catalog = catalogs[position];
    const length = dots.length;
    let selected = 0, paused = reduced.matches, timer, drag;

    function schedule() {
      clearTimeout(timer);
      const playing = !paused && active === position && !drag && !document.hidden && !document.querySelector('dialog[open]');
      toggle.setAttribute('aria-label', (!playing ? 'Play ' : 'Pause ') + name + ' services');
      toggle.querySelector('path').setAttribute('d', !playing ? 'M5 3L16 10L5 17Z' : 'M5 3H8.5V17H5ZM11.5 3H15V17H11.5Z');
      caption.setAttribute('aria-live', playing ? 'off' : 'polite');
      if (playing) timer = setTimeout(() => select(selected+1, 1, false), 6000);
    }

    function select(index, direction, manual = true) {
      if (manual) paused = true;
      const last = selected;
      selected = (index + length) % length;
      panel.dataset.slide = selected;
      schedule();
      if (last === selected) return;
      dots.forEach((dot,i) => dot.setAttribute('aria-current', String(i === selected)));
      layers.forEach(group => {
        group.forEach((el,i) => {
          el.getAnimations().forEach(a => { a.onfinish = null; a.cancel(); });
          el.classList.remove('evxDepart');
          el.setAttribute('aria-hidden', String(i !== selected));
        });
        if (reduced.matches) return;
        const old = group[last], current = group[selected];
        const timing = {duration:510,easing:'cubic-bezier(.45,0,.2,1)'};
        const frame = x => ({transform:'translate3d('+x+'%,0,0)'});
        old.classList.add('evxDepart');
        const leaving = old.animate([frame(0),frame(-100*direction)],timing);
        current.animate([frame(100*direction),frame(0)],timing);
        leaving.onfinish = () => old.classList.remove('evxDepart');
      });
    }

    panel.querySelector('.evxPrev').onclick = () => select(selected-1,-1);
    panel.querySelector('.evxNext').onclick = () => select(selected+1,1);
    dots.forEach((dot,i) => dot.onclick = () => select(i, Math.sign(i-selected)));
    toggle.onclick = () => {
      paused = active === position && !paused;
      if (active !== position) setActive(position);
      else schedule();
    };
    panel.addEventListener('focusin', e => {
      if (e.target.matches(':focus-visible') && e.target !== toggle) { paused = true; schedule(); }
    });
    panel.addEventListener('keydown', e => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const dir = e.key === 'ArrowLeft' ? -1 : 1;
        select(selected+dir,dir);
        if (dots.includes(e.target)) dots[selected].focus({preventScroll:true});
      }
    });
    art.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !e.isPrimary) return;
      drag = [e.clientX,e.clientY,e.pointerId];
      art.setPointerCapture(e.pointerId);
      clearTimeout(timer);
    });
    art.addEventListener('pointerup', e => {
      if (!drag || drag[2] !== e.pointerId) return;
      const dx=e.clientX-drag[0], dy=e.clientY-drag[1];
      drag=null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)*1.4) {
        const dir=dx>0?-1:1;
        select(selected+dir,dir);
      } else schedule();
    });
    art.addEventListener('lostpointercapture', () => { if (drag) {drag=null;schedule();} });

    panel.querySelector('.evxExplore').onclick = () => {
      catalog.showModal();
      catalog.scrollTop = 0;
      catalog.querySelector('h2').focus({preventScroll:true});
    };
    catalog.querySelector('.evxDismiss').onclick = () => catalog.close();
    catalog.addEventListener('click', e => {
      if (e.target !== catalog) return;
      const r=catalog.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) catalog.close();
    });
    catalog.querySelector('.evxBook').addEventListener('click',()=>catalog.close(),true);

    reduced.addEventListener('change', () => { paused = reduced.matches;schedule(); });
    update.push(schedule);
    schedule();
  });
  function refresh() { update.forEach(fn => fn()); }
  window.addEventListener('scroll',queueScroll,{passive:true});
  window.addEventListener('resize',queueScroll);
  window.addEventListener('pageshow',queueScroll);
  followScroll();
  const observer=new MutationObserver(refresh);
  [snapshot,...catalogs].forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['open']}));
  document.addEventListener('visibilitychange',refresh);

})();

