'use strict';
// /factory 시연 영상: 화면에 보일 때만 소리 없이 반복 재생. 움직임 줄이기·데이터 절약이면 포스터(정지 이미지)로 두고 버튼으로만 재생.
// 멈춤 버튼을 누르면 사용자가 다시 누를 때까지 멈춘 채로 둔다. JS가 없으면 기본 조작 막대(controls)로 직접 재생.
(() => {
  const v = document.getElementById('f-video');
  const btn = document.getElementById('f-play');
  if (!v || !btn) return;
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const saving = () => !!navigator.connection?.saveData;
  v.controls = false;
  v.removeAttribute('controls');
  btn.hidden = false;
  let userPaused = null; // null: 사용자가 아직 안 누름, true/false: 사용자가 정함
  let visible = false;
  const wantPlay = () => visible && (userPaused === false || (userPaused === null && !mq.matches && !saving()));
  const label = () => {
    const playing = !v.paused;
    btn.textContent = playing ? '멈춤' : '재생';
    btn.setAttribute('aria-pressed', String(!playing));
    btn.setAttribute('aria-label', playing ? '시연 영상 멈춤' : '시연 영상 재생');
  };
  const sync = () => {
    if (wantPlay()) v.play().catch(e => { if (e.name === 'NotAllowedError') v.controls = true; label(); }); // 저전력 모드 등으로 막히면 기본 조작 막대로 직접 재생
    else if (!v.paused) v.pause();
    label();
  };
  v.addEventListener('play', label);
  v.addEventListener('pause', label);
  btn.addEventListener('click', () => { userPaused = !v.paused; if (!userPaused) visible = true; sync(); });
  new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; sync(); }, { threshold: 0.2 }).observe(v);
  mq.addEventListener?.('change', () => { if (userPaused === null) sync(); });
  label();
})();
