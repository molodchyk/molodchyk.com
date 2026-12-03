const demoDuration = 60_000;

export function initializeFocusTimer(demo, getCopy) {
  const display = demo.querySelector('.timer-value');
  const controls = demo.querySelector('.timer-actions');
  const toggle = demo.querySelector('.timer-toggle');
  const reset = demo.querySelector('.timer-reset');
  const caption = demo.querySelector('.focus-caption');
  let remaining = demoDuration;
  let deadline = null;
  let interval;

  function setLabel(element, key) {
    if (element.dataset.i18n !== key) {
      element.dataset.i18n = key;
      element.textContent = getCopy()[key];
    }
  }

  function showTime() {
    const seconds = Math.ceil(remaining / 1000);
    const minutesPart = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secondsPart = String(seconds % 60).padStart(2, '0');
    const formatted = minutesPart + ':' + secondsPart;
    if (display.textContent !== formatted) {
      display.textContent = formatted;
    }
  }

  function stop() {
    clearInterval(interval);
    deadline = null;
  }

  function tick() {
    remaining = Math.max(0, deadline - Date.now());
    showTime();
    if (remaining === 0) {
      stop();
      setLabel(toggle, 'timerRestart');
      setLabel(caption, 'timerComplete');
    }
  }

  toggle.addEventListener('click', () => {
    if (deadline !== null) {
      tick();
      if (remaining > 0) {
        stop();
        setLabel(toggle, 'timerResume');
      }
      return;
    }

    remaining ||= demoDuration;
    deadline = Date.now() + remaining;
    interval = setInterval(tick, 200);
    showTime();
    setLabel(toggle, 'timerPause');
    setLabel(caption, 'timerCaption');
  });

  reset.addEventListener('click', () => {
    stop();
    remaining = demoDuration;
    showTime();
    setLabel(toggle, 'timerStart');
    setLabel(caption, 'timerCaption');
  });

  controls.hidden = false;
}
