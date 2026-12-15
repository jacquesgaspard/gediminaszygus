// Keep the range for keyboard and VoiceOver. Capture touches on an ordinary
// element so the browser's native range gesture cannot take over a drag.
function touchSlider(input, preview, commit) {
  if (!window.PointerEvent || (!navigator.maxTouchPoints && !matchMedia('(pointer:coarse)').matches)) return;
  const track = document.createElement('span');
  track.className = 'touch-track';
  input.before(track);
  track.append(input);
  let pointer = null;
  function move(e) {
    if (pointer !== e.pointerId) return;
    const rect = input.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    input.value = String(Number(input.min) + x * (input.max - input.min));
    preview();
  }
  track.addEventListener('pointerdown', e => {
    if (pointer !== null || e.button !== 0) return;
    e.preventDefault();
    pointer = e.pointerId;
    track.setPointerCapture(pointer);
    input.dataset.dragging = 'true';
    move(e);
  });
  track.addEventListener('pointermove', move);
  function finish(e) {
    if (pointer !== e.pointerId) return;
    if (e.type === 'pointerup') move(e);
    pointer = null;
    delete input.dataset.dragging;
    commit?.();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    track.addEventListener(type, finish);
  }
  track.addEventListener('click', e => e.preventDefault());
}
