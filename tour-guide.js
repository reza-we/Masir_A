// A local, read-only walkthrough of the real interface. Preview navigation never
// updates location.hash; leaving the tour restores the reader's working panel.
const productTourGuide = (() => {
  const dialog = document.getElementById('productTour');
  const get = id => document.getElementById(id);
  const replay = get('replayTour');
  const sheet = dialog.querySelector('.tour-sheet');
  const spot = dialog.querySelector('.tour-spot');
  const next = get('tourNext'), back = get('tourBack'), skip = get('tourSkip'), language = get('tourLanguage');
  const key = 'masira_tour_seen_v1'; // UI preference, not part of a study backup.
  const copy = {
    fa: {
      back: 'قبلی', next: 'بعدی', finish: 'پایان راهنما', skip: 'رد کردن', count: (n, total) => `گام ${n} از ${total}`,
      home: ['مسیرت را انتخاب کن', 'از صفحهٔ اصلی وارد شبکه یا لینوکس شو. پیشرفت این دو مسیر جداگانه ذخیره می‌شود. با «بعدی» مراحل را بدون تغییر پیشرفتت ببین.'],
      level: ['از سطح پایه شروع کن', 'چک‌لیست و آزمون‌ها در سطح پایه‌اند. فعلاً سطح‌های متوسط و پیشرفته سرفصلی ندارند.'],
      wheel: ['یک سرفصل را باز کن', 'در نمای «همه»، هر بخش دایره یک سرفصل است. روی آن بزن یا با Tab و Enter انتخابش کن تا کارت درس باز شود.'],
      check: ['درس تمام شد؟ تیک بزن', 'با دکمهٔ کنار عنوان، سرفصل را تکمیل‌شده علامت بزن. اگر اشتباه زدی، با انتخاب دوباره تیک را بردار.'],
      note: ['یادداشتت را همین‌جا بنویس', 'نکته یا سؤال مربوط به این درس را در کادر بنویس. وقتی ذخیره‌سازی مرورگر فعال باشد، نوشته‌ات خودکار ذخیره می‌شود.'],
      time: ['زمان مطالعه را ثبت کن', 'مدت مطالعهٔ این درس را انتخاب کن. در نمای «زمان مطالعه» مجموع زمان‌ها را می‌بینی. انتخاب دوبارهٔ همان مدت، آن را حذف می‌کند.'],
      quiz: ['یادگیری‌ات را بسنج', 'آزمون را از کارت همین سرفصل باز کن. بعد از هر پاسخ، توضیح آن را بخوان و در پایان، پاسخ‌های اشتباهت را مرور کن.'],
      settings: ['پیشرفتت را همراه ببر', 'در تنظیمات، برای انتقال پیشرفت خروجی JSON بگیر و در مرورگر دیگر وارد کن. زبان برنامه و اجرای دوبارهٔ همین راهنما هم آنجاست.']
    },
    en: {
      back: 'Back', next: 'Next', finish: 'Finish tour', skip: 'Skip tour', count: (n, total) => `Step ${n} of ${total}`,
      home: ['Choose a learning path', 'Open Networking or Linux from the home page. Each path keeps its own progress. Choose Next to look around without changing your work.'],
      level: ['Start with Basic', 'Open the Basic level for the interactive checklist and quizzes. Intermediate and Advanced do not have topics yet.'],
      wheel: ['Open a topic', 'In the All view, each slice of the wheel is a topic. Tap one, or focus it with Tab and press Enter, to open its lesson card.'],
      check: ['Mark a lesson complete', 'Use the check beside the title when you finish the lesson. Select it again to undo the check.'],
      note: ['Keep a note with the lesson', 'Write a takeaway or a question here. Your note is saved as you type when browser storage is available.'],
      time: ['Record study time', 'Choose how long you studied this topic. Open Study Time to see the total. Select the same duration again to remove it.'],
      quiz: ['Test what you learned', 'Open the quiz on this topic card. Read the explanation after each answer, then review your mistakes at the end.'],
      settings: ['Take your progress with you', 'In Settings, export a JSON backup and import it in another browser. You can also change the language or replay this tour here.']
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
    const edge = 6, bottom = sheet.getBoundingClientRect().top - 12;
    let r = target.getBoundingClientRect();
    if (target.id !== 'settingsTrigger') {
      const dy = Math.round((r.top + r.bottom - bottom) / 2);
      if (Math.abs(dy) > 1) window.scrollBy({ top: dy, behavior: 'instant' });
      r = target.getBoundingClientRect();
    }
    // Keep oversized targets (e.g. a wheel on a landscape phone) in the
    // preview area rather than extending the highlight through the controls.
    const x = Math.max(edge, r.left - edge), y = Math.max(edge, r.top - edge);
    const w = Math.min(dialog.clientWidth - edge, r.right + edge) - x;
    const h = Math.min(bottom, r.bottom + edge) - y;
    Object.assign(spot.style, {left: `${x}px`, top: `${y}px`, width: `${Math.max(0,w)}px`, height: `${Math.max(0,h)}px`});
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
      wheel: '#roadmapGrid .wheel-svg', check: '#roadmapGrid .check-btn', note: '#roadmapGrid textarea',
      time: '#roadmapGrid .study-time-options', quiz: '#roadmapGrid .topic-quiz-btn', settings: '#settingsTrigger'
    };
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
    const steps = ['wheel', 'check', 'note', 'time', 'quiz', 'settings'];
    if (!origin.endsWith('-basic')) steps.unshift('level');
    if (origin === 'home') steps.unshift('home');
    session = { origin, view: origin, parent, basic: `${parent}-basic`, levelView: origin === 'home' ? parent : origin,
      roadmap: activeRoadmap, filter: activeFilter, topic: selectedTopicId, inline: inlineQuizTopicId,
      closedNote: Boolean(document.querySelector('.note-drawer:not(.open)')), scroll: window.scrollY,
      focus: document.activeElement, hash: location.hash, steps, index: 0 };
    closeSettingsMenu();
    document.documentElement.classList.add('touring');
    dialog.showModal();
    window.addEventListener('resize', scheduleLayout);
    render(); next.focus({preventScroll:true});
  }
  function finish() {
    if (!session) return;
    const s = session; session = null; target = null;
    cancelAnimationFrame(frame); frame = 0; observer?.disconnect();
    window.removeEventListener('resize', scheduleLayout);
    remember(true);
    dialog.close(); document.documentElement.classList.remove('touring');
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
