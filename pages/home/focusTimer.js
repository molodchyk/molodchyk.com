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
  const storageKey = 'focusDemo';

  // A language change opens a separate HTML document. Carry just this tab's
  // countdown across that navigation. Stale or blocked storage is harmless.
  function remember() {
    try {
      if (deadline !== null || (remaining > 0 && remaining < demoDuration)) {
        const state = { deadline, remaining, savedAt: Date.now() };
        sessionStorage.setItem(storageKey, JSON.stringify(state));
      } else {
        sessionStorage.removeItem(storageKey);
      }
    } catch { /* The demo can run without storage. */ }
  }

  function restore() {
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(storageKey)); } catch { return; }
    if (!saved || typeof saved !== 'object') return;
    const age = Date.now() - saved.savedAt;
    if (!Number.isSafeInteger(saved.savedAt) || age < 0 || age > 5 * demoDuration ||
        !Number.isSafeInteger(saved.remaining) || saved.remaining <= 0 || saved.remaining > demoDuration) return;
    if (saved.deadline === null) {
      remaining = saved.remaining;
      setLabel(toggle, 'timerResume');
      setLabel(caption, 'timerPaused');
      showTime();
    } else if (Number.isSafeInteger(saved.deadline) && saved.deadline > saved.savedAt &&
               saved.deadline - saved.savedAt <= demoDuration) {
      deadline = saved.deadline;
      interval = setInterval(tick, 200);
      setLabel(toggle, 'timerPause');
      setLabel(caption, 'timerRunning');
      tick();
    }
  }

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
    if (deadline === null) return;
    remaining = Math.min(demoDuration, Math.max(0, deadline - Date.now()));
    showTime();
    if (remaining === 0) {
      stop();
      setLabel(toggle, 'timerRestart');
      setLabel(caption, 'timerComplete');
      remember();
    }
  }

  toggle.addEventListener('click', () => {
    if (deadline !== null) {
      tick();
      if (remaining > 0) {
        stop();
        setLabel(toggle, 'timerResume');
        setLabel(caption, 'timerPaused');
        remember();
      }
      return;
    }

    remaining ||= demoDuration;
    deadline = Date.now() + remaining;
    interval = setInterval(tick, 200);
    showTime();
    setLabel(toggle, 'timerPause');
    setLabel(caption, 'timerRunning');
    remember();
  });

  reset.addEventListener('click', () => {
    stop();
    remaining = demoDuration;
    showTime();
    setLabel(toggle, 'timerStart');
    setLabel(caption, 'timerCaption');
    remember();
  });

  restore();
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    stop();
    remaining = demoDuration;
    setLabel(toggle, 'timerStart');
    setLabel(caption, 'timerCaption');
    showTime();
    restore();
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  controls.hidden = false;
}
