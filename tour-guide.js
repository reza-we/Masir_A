// A local, read-only walkthrough of the real interface. Preview navigation never
// updates location.hash; leaving the tour restores the reader's working panel.
const productTourGuide = (() => {
  const root = document.documentElement;
  const dialog = document.getElementById('productTour');
  const get = id => document.getElementById(id);
  const replay = get('replayTour');
  const dock = dialog.querySelector('.tour-dock');
  const sheet = dialog.querySelector('.tour-sheet');
  const spot = dialog.querySelector('.tour-spot');
  const next = get('tourNext'), back = get('tourBack'), skip = get('tourSkip'), language = get('tourLanguage');
  const key = 'masira_tour_seen_v1'; // UI preference, not part of a study backup.
  const copy = {
    fa: {
      back: 'قبلی', next: 'بعدی', finish: 'پایان راهنما', skip: 'رد کردن', count: (n, total) => `گام ${n} از ${total}`,
      home: ['انتخاب موضوع', 'شبکه یا لینوکس؟ روی موضوعی که دوست داری بزن.'],
      level: ['انتخاب سطح', 'روی «پایه» بزن تا درس‌ها رو ببینی.'],
      wheel: ['انتخاب درس', 'هر تکهٔ دایره یه درسه. روی یکی بزن تا باز بشه.'],
      check: ['درس رو خوندی؟', 'وقتی درس رو خوندی، این تیک رو بزن.'],
      search: ['جست‌وجو توی گوگل', 'ذره‌بین رو بزن تا گوگل اسم همین درس رو جست‌وجو کنه.'],
      copyTopic: ['کپی برای هوش مصنوعی', 'اسم درس رو توی چت هوش مصنوعی بچسبون و بپرس: «یه مثال می‌زنی؟»'],
      note: ['یادداشت من', 'یه نکته یا سؤال از این درس داری؟ اینجا بنویسش.'],
      time: ['چقدر خوندی؟', 'مدت مطالعه‌ات رو بزن. دوباره بزن تا پاک بشه.'],
      quiz: ['خودت رو بسنج', 'آزمون رو بزن تا ببینی چی یادت مونده.'],
      settings: ['پشتیبان بگیر', 'گوشی عوض می‌کنی؟ از تنظیمات یه خروجی بگیر.']
    },
    en: {
      back: 'Back', next: 'Next', finish: 'Finish tour', skip: 'Skip tour', count: (n, total) => `Step ${n} of ${total}`,
      home: ['Pick a topic', 'Tap Networking or Linux to get started.'],
      level: ['Pick a level', 'Tap Basic to see the lessons.'],
      wheel: ['Open a lesson', 'Each slice is a lesson. Tap one to open it.'],
      check: ['Finished reading?', 'Tap this check when you’ve read the lesson.'],
      search: ['Look it up', 'Tap the magnifier to Google this lesson’s title.'],
      copyTopic: ['Ask AI', 'Copy the title into your AI chat and ask for an example.'],
      note: ['Leave a note', 'Got a question or a tip? Jot it down here.'],
      time: ['How long did you study?', 'Tap a duration. Tap it again to clear it.'],
      quiz: ['Try the quiz', 'Take the quiz to see what stuck.'],
      settings: ['Back it up', 'Switching phones? Export a backup in Settings.']
    }
  };
  const steps = ['home', 'level', 'wheel', 'check', 'search', 'copyTopic', 'note', 'time', 'quiz', 'settings'];
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const message = dialog.querySelector('.tour-copy');
  let session = null, target = null, frame = 0, copyMotion = null, sceneMotion = null;
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleLayout) : null;

  // sessionStorage is a fallback for browsers that deny persistent storage.
  function seen() {
    return ['localStorage', 'sessionStorage'].some(name => {
      try { return window[name].getItem(key) === '1'; } catch (_) { return false; }
    });
  }
  function remember(value) {
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        if (!value) window[name].removeItem(key);
        else { window[name].setItem(key, '1'); break; }
      } catch (_) { /* Private/file browsing may deny either storage area. */ }
    }
  }

  function scheduleLayout() {
    if (session && !frame) frame = requestAnimationFrame(() => { frame = 0; layout(); });
  }
  function layout() {
    if (!session || !target || !target.isConnected) return;
    const pad = 4, gap = 12, bounds = dock.getBoundingClientRect(), panel = sheet.getBoundingClientRect();
    // CSS gives the guide its own narrow column on short landscape screens.
    const beside = bounds.width < dialog.clientWidth / 2;
    const top = bounds.top + pad, bottom = bounds.bottom - pad - (beside ? 0 : panel.height + gap + pad);
    if (target.matches('.wheel-svg')) root.style.setProperty('--tour-wheel-limit', `${Math.max(1, bottom - top)}px`);
    let r = target.getBoundingClientRect();
    if (target.id !== 'settingsTrigger' && (r.top < top || r.bottom > bottom)) {
      const dy = Math.round((r.top + r.bottom - top - bottom) / 2);
      if (Math.abs(dy) > 1) window.scrollBy({ top: dy, behavior: 'instant' });
      r = target.getBoundingClientRect();
    }
    const clamp = (value, limit) => Math.max(0, Math.min(value, limit));
    const x = clamp(r.left - pad, dialog.clientWidth), y = clamp(r.top - pad, dialog.clientHeight);
    const w = clamp(r.right + pad - x, dialog.clientWidth - x), h = clamp(r.bottom + pad - y, dialog.clientHeight - y);
    Object.assign(spot.style, {left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`});
    const left = clamp((r.left + r.right - panel.width) / 2 - bounds.left, bounds.width - panel.width);
    const desiredY = beside ? (r.top + r.bottom - panel.height) / 2 : r.bottom + pad + gap;
    const sheetTop = clamp(desiredY - bounds.top, bounds.height - panel.height);
    Object.assign(sheet.style, {left: `${left}px`, top: `${sheetTop}px`});
  }

  function render(stepping = false) {
    const s = session, step = steps[s.index], strings = copy[currentLang];
    const route = step === 'home' ? 'home' : step === 'level' ? s.parent : s.basic;
    const sceneChanged = route !== s.view || step === 'wheel' || root.dataset.tourStep === 'wheel';
    const previousScroll = window.scrollY;
    if (stepping) dialog.classList.add('tour-stepping');
    if (route !== s.view) { window.navigateTo(route, false); s.view = route; }
    if (route === s.basic && step !== 'settings') {
      const id = step === 'wheel' ? null : (s.roadmap === s.basic ? s.topic : null) || TOPICS[0].id;
      if (activeFilter !== 'all' || selectedTopicId !== id || inlineQuizTopicId !== null) setRoadmapPanel('all', id, null);
    }
    const selectors = {
      home: '#view-home .selection-grid', level: `#view-${s.parent} .selection-grid`,
      wheel: '#roadmapGrid .wheel-svg', check: '#roadmapGrid .check-btn', search: '#roadmapGrid a[data-tour="search"]',
      copyTopic: '#roadmapGrid button[data-tour="copy"]', note: '#roadmapGrid textarea',
      time: '#roadmapGrid .study-time-options', quiz: '#roadmapGrid .topic-quiz-btn', settings: '#settingsTrigger'
    };
    root.dataset.tourStep = step;
    target = document.querySelector(selectors[step]);
    observer?.disconnect(); observer?.observe(sheet);
    if (target) observer?.observe(target);
    const number = n => currentLang === 'fa' ? toPersianDigits(n) : n;
    get('tourCount').textContent = strings.count(number(s.index + 1), number(steps.length));
    get('tourTitle').textContent = strings[step][0];
    get('tourHint').textContent = strings[step][1];
    skip.textContent = strings.skip; back.textContent = strings.back;
    back.disabled = s.index === 0;
    next.textContent = s.index === steps.length - 1 ? strings.finish : strings.next;
    language.lang = currentLang === 'en' ? 'fa' : 'en';
    language.textContent = currentLang === 'en' ? 'فارسی' : 'English';
    layout(); scheduleLayout();
    // Only the preview and its copy fade. Controls stay live, even mid-transition.
    copyMotion?.cancel(); sceneMotion?.cancel();
    if (stepping && motion.matches && typeof message.animate === 'function') {
      copyMotion = message.animate([{opacity:0, transform:'translateY(4px)'}, {opacity:1, transform:'none'}],
        {duration:240, easing:'ease-out'});
      if (sceneChanged || Math.abs(previousScroll - window.scrollY) > 8) {
        sceneMotion = document.querySelector('.view-page.active').animate([{opacity:.35}, {opacity:1}],
          {duration:260, easing:'ease-out'});
      }
    }
  }

  function start() {
    if (session || typeof dialog.showModal !== 'function') return;
    const viewId = document.querySelector('.view-page.active').id.slice(5);
    const origin = viewId === 'network-basic' ? activeRoadmap : viewId;
    const parent = origin.startsWith('linux') ? 'linux' : 'network';
    session = { origin, view: origin, parent, basic: `${parent}-basic`,
      roadmap: activeRoadmap, filter: activeFilter, topic: selectedTopicId, inline: inlineQuizTopicId,
      closedNote: Boolean(document.querySelector('.note-drawer:not(.open)')), scroll: window.scrollY,
      focus: document.activeElement, hash: location.hash, index: 0 };
    closeSettingsMenu();
    root.classList.add('touring');
    dialog.showModal();
    window.addEventListener('resize', scheduleLayout);
    window.visualViewport?.addEventListener('resize', scheduleLayout);
    render(); next.focus({preventScroll:true});
  }
  function finish() {
    if (!session) return;
    const s = session; session = null; target = null;
    cancelAnimationFrame(frame); frame = 0; observer?.disconnect();
    window.removeEventListener('resize', scheduleLayout);
    window.visualViewport?.removeEventListener('resize', scheduleLayout);
    remember(true);
    copyMotion?.cancel(); sceneMotion?.cancel(); copyMotion = sceneMotion = null;
    dialog.close(); dialog.classList.remove('tour-stepping'); root.classList.remove('touring');
    delete root.dataset.tourStep; root.style.removeProperty('--tour-wheel-limit');
    if (activeRoadmap !== s.roadmap) setActiveRoadmap(s.roadmap);
    window.navigateTo(s.origin, false);
    setRoadmapPanel(s.filter, s.topic, s.inline);
    if (s.closedNote) document.querySelector('.note-drawer')?.classList.remove('open');
    const focus = s.focus !== document.body && s.focus?.isConnected && s.focus.getClientRects().length && !settingsWidget.contains(s.focus) ? s.focus : settingsTrigger;
    focus.focus({preventScroll:true}); window.scrollTo({top:s.scroll, behavior:'instant'});
  }

  function init() {
    if (typeof dialog.showModal !== 'function') { replay.hidden = true; return; }
    replay.addEventListener('click', start);
    next.addEventListener('click', () => {
      if (session.index + 1 === steps.length) finish();
      else { session.index++; render(true); }
    });
    back.addEventListener('click', () => {
      if (session.index > 0) { session.index--; render(true); if (back.disabled) next.focus(); }
    });
    skip.addEventListener('click', finish);
    language.addEventListener('click', () => { window.setLanguage(language.lang); render(); });
    dialog.addEventListener('cancel', e => { e.preventDefault(); finish(); });
    dialog.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === language) { e.preventDefault(); next.focus(); }
      else if (!e.shiftKey && document.activeElement === next) { e.preventDefault(); language.focus(); }
    });
    if (!seen()) start();
  }
  return {
    init,
    afterReset() { remember(false); start(); },
    shouldApplyHashChange() {
      if (!session) return true;
      // A pending hashchange from before the tour started isn't a new route.
      if (location.hash === session.hash) return false;
      finish();
      return true;
    }
  };
})();
