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
      home: ['مسیرت را انتخاب کن', 'شبکه یا لینوکس؟ هر مسیر پیشرفت خودش را دارد. «بعدی» فقط پیش‌نمایش را عوض می‌کند.'],
      level: ['از سطح پایه شروع کن', 'برای دیدن چک‌لیست درس‌ها و آزمون‌ها، سطح «پایه» را باز کن.'],
      wheel: ['یک سرفصل را باز کن', 'هر برش یک درس است. روی آن بزن یا با Tab و Enter کارت درس را باز کن.'],
      check: ['درس تمام شد؟ تیک بزن', 'دکمهٔ کنار عنوان را بزن تا درس تکمیل شود. با یک بار دیگر، تیک برداشته می‌شود.'],
      search: ['در گوگل جست‌وجو کن', 'ذره‌بین، عنوان انگلیسی همین درس را در یک زبانهٔ جدید در گوگل جست‌وجو می‌کند.'],
      copyTopic: ['از هوش مصنوعی بپرس', 'عنوان انگلیسی درس را کپی کن، در چت هوش مصنوعی بچسبان و بپرس: «با یک مثال توضیحش می‌دهی؟»'],
      note: ['یک یادداشت بنویس', 'نکته یا سؤالت را اینجا بنویس. اگر ذخیره‌سازی مرورگر فعال باشد، خودکار ذخیره می‌شود.'],
      time: ['زمان مطالعه را ثبت کن', 'مدت مطالعه را انتخاب کن؛ جمع آن را در «زمان مطالعه» ببین. برای حذف، همان مدت را دوباره بزن.'],
      quiz: ['یادگیری‌ات را بسنج', 'آزمون همین درس را باز کن. بعد از هر پاسخ، توضیح را بخوان و در پایان اشتباه‌هایت را مرور کن.'],
      settings: ['پیشرفتت را همراه ببر', 'برای انتقال پیشرفت، از تنظیمات خروجی JSON بگیر. تغییر زبان و مرور دوبارهٔ راهنما هم همین‌جاست.']
    },
    en: {
      back: 'Back', next: 'Next', finish: 'Finish tour', skip: 'Skip tour', count: (n, total) => `Step ${n} of ${total}`,
      home: ['Choose a learning path', 'Networking and Linux keep separate progress. Choose Next to preview without changing your work.'],
      level: ['Start with Basic', 'Open Basic for the lesson checklist and quizzes.'],
      wheel: ['Open a topic', 'Each slice is a lesson. Tap one, or use Tab and Enter to open its card.'],
      check: ['Mark a lesson complete', 'Tap the check beside the title when you finish. Tap again to undo.'],
      search: ['Search on Google', 'The magnifying glass opens a Google search for this lesson’s English title in a new tab.'],
      copyTopic: ['Ask an AI assistant', 'Copy the English title, paste it into your AI chat and ask, “Can you explain this with an example?”'],
      note: ['Keep a lesson note', 'Write a takeaway or question here. It saves as you type if browser storage is available.'],
      time: ['Record study time', 'Choose a duration. See your total in Study Time, or tap the duration again to remove it.'],
      quiz: ['Test what you learned', 'Open the lesson quiz. Read the explanation after each answer and review mistakes at the end.'],
      settings: ['Take your progress with you', 'Export a JSON backup in Settings. You can also change the language or replay this tour here.']
    }
  };
  let session = null, target = null, frame = 0;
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
    if (target.id !== 'settingsTrigger') {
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

  function render() {
    const s = session, step = s.steps[s.index], strings = copy[currentLang];
    const route = step === 'home' ? 'home' : step === 'level' ? s.levelView : step === 'settings' ? s.view : s.basic;
    if (route !== s.view) { window.navigateTo(route, false); s.view = route; }
    if (route === s.basic && step !== 'settings') {
      const id = step === 'wheel' ? null : (s.roadmap === s.basic ? s.topic : null) || TOPICS[0].id;
      if (activeFilter !== 'all' || selectedTopicId !== id || inlineQuizTopicId !== null) setRoadmapPanel('all', id, null);
    }
    const selectors = {
      home: '#view-home .select-card', level: s.levelView === s.parent ? '.view-page.active .select-card' : '.view-page.active .level-tab-btn',
      wheel: '#roadmapGrid .wheel-svg', check: '#roadmapGrid .check-btn', search: '#roadmapGrid a[data-tour="search"]',
      copyTopic: '#roadmapGrid button[data-tour="copy"]', note: '#roadmapGrid textarea',
      time: '#roadmapGrid .study-time-options', quiz: '#roadmapGrid .topic-quiz-btn', settings: '#settingsTrigger'
    };
    root.dataset.tourStep = step;
    target = document.querySelector(selectors[step]);
    observer?.disconnect(); observer?.observe(sheet);
    if (target) observer?.observe(target);
    const number = n => currentLang === 'fa' ? toPersianDigits(n) : n;
    get('tourCount').textContent = strings.count(number(s.index + 1), number(s.steps.length));
    get('tourTitle').textContent = strings[step][0];
    get('tourHint').textContent = strings[step][1];
    skip.textContent = strings.skip; back.textContent = strings.back;
    back.disabled = s.index === 0;
    next.textContent = s.index === s.steps.length - 1 ? strings.finish : strings.next;
    language.lang = currentLang === 'en' ? 'fa' : 'en';
    language.textContent = currentLang === 'en' ? 'فارسی' : 'English';
    layout(); scheduleLayout();
  }

  function start() {
    if (session || typeof dialog.showModal !== 'function') return;
    const viewId = document.querySelector('.view-page.active').id.slice(5);
    const origin = viewId === 'network-basic' ? activeRoadmap : viewId;
    const parent = origin.startsWith('linux') ? 'linux' : 'network';
    const steps = ['wheel', 'check', 'search', 'copyTopic', 'note', 'time', 'quiz', 'settings'];
    if (!origin.endsWith('-basic')) steps.unshift('level');
    if (origin === 'home') steps.unshift('home');
    session = { origin, view: origin, parent, basic: `${parent}-basic`, levelView: origin === 'home' ? parent : origin,
      roadmap: activeRoadmap, filter: activeFilter, topic: selectedTopicId, inline: inlineQuizTopicId,
      closedNote: Boolean(document.querySelector('.note-drawer:not(.open)')), scroll: window.scrollY,
      focus: document.activeElement, hash: location.hash, steps, index: 0 };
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
    dialog.close(); root.classList.remove('touring');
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
      if (session.index + 1 === session.steps.length) finish();
      else { session.index++; render(); }
    });
    back.addEventListener('click', () => {
      if (session.index > 0) { session.index--; render(); if (back.disabled) next.focus(); }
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
