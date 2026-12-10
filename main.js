window.navigateTo = function (viewId, updateHash = true) {
      const target = VALID_VIEWS.includes(viewId) ? viewId : "home";
      const isLinuxView = target === "linux" || target.startsWith("linux-");
      if (isLinuxView) {
        document.body.dataset.theme = "linux";
      } else {
        delete document.body.dataset.theme;
      }
      syncThemeAccentRgb();

      const isChecklist = target === "network-basic" || target === "linux-basic";
      // Only a visible checklist has an unambiguous reset target.
      resetBtn.disabled = !isChecklist;
      if (isChecklist) {
        setActiveRoadmap(target);
      }
      const domViewId = target === "linux-basic" ? "view-network-basic" : `view-${target}`;
      viewPages.forEach(el => {
        el.classList.toggle("active", el.id === domViewId);
      });
      if (updateHash && window.location.hash !== `#${target}`) {
        window.location.hash = target;
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.addEventListener("hashchange", () => {
      // Browser Back/Forward takes precedence over a temporary tour preview.
      if (!productTourGuide.shouldApplyHashChange()) return;
      const hashView = window.location.hash.replace(/^#/, "");
      window.navigateTo(hashView || "home", false);
    });

    // Settings Dropdown & Language Switcher
    const settingsWidget = document.getElementById("settingsWidget");
    const settingsTrigger = document.getElementById("settingsTrigger");
    const exportBackupBtn = document.getElementById("exportBackupBtn");
    const importBackupBtn = document.getElementById("importBackupBtn");
    const importBackupInput = document.getElementById("importBackupInput");

    function buildBackupPayload() {
      const now = new Date();
      const exportedDate = now.toISOString().slice(0, 10);
      const summary = {};
      const completedTasks = {};
      const studyTimes = {};
      const notes = {};
      const quizzes = {};

      Object.keys(ROADMAP_CONFIG).forEach((roadmapKey) => {
        const cfg = ROADMAP_CONFIG[roadmapKey];
        const st = states[roadmapKey] || { done: [], notes: {}, studyTimes: {}, quizzes: {} };
        const topicMap = new Map(cfg.topics.map(item => [item.id, item]));

        const doneItems = [...new Set(st.done || [])]
          .filter(id => topicMap.has(id))
          .sort((a, b) => a - b)
          .map(id => {
            const topic = topicMap.get(id);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic
            };
          });

        const timeItems = Object.entries(st.studyTimes || {})
          .map(([idStr, timeKey]) => ({ id: Number(idStr), timeKey }))
          .filter(({ id, timeKey }) => topicMap.has(id) && isStudyTimeKey(timeKey))
          .sort((a, b) => a.id - b.id)
          .map(({ id, timeKey }) => {
            const topic = topicMap.get(id);
            const optFa = I18N.fa.studyTimeOptions.find(o => o.key === timeKey);
            const optEn = I18N.en.studyTimeOptions.find(o => o.key === timeKey);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic,
              timeKey,
              labelFa: optFa ? optFa.label : timeKey,
              labelEn: optEn ? optEn.label : timeKey,
              minutes: STUDY_TIME_MINUTES[timeKey]
            };
          });

        const noteItems = Object.entries(st.notes || {})
          .map(([idStr, noteText]) => ({ id: Number(idStr), note: typeof noteText === "string" ? noteText : "" }))
          .filter(({ id, note }) => topicMap.has(id) && note.trim().length > 0)
          .sort((a, b) => a.id - b.id)
          .map(({ id, note }) => {
            const topic = topicMap.get(id);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic,
              note
            };
          });

        const quizItems = Object.entries(st.quizzes || {})
          .map(([idStr, entry]) => ({ id: Number(idStr), entry }))
          .filter(({ id }) => topicMap.has(id))
          .sort((a, b) => a.id - b.id)
          .map(({ id, entry }) => {
            const topic = topicMap.get(id);
            const qStats = getTopicQuizStats(roadmapKey, id, entry);
            return {
              id,
              titleFa: topic.faTitle,
              titleEn: topic.enTopic,
              answeredCount: qStats.answeredCount,
              correctCount: qStats.correctCount,
              totalQuestions: qStats.total,
              bestScore: qStats.bestScore,
              attempts: qStats.attempts,
              currentIndex: qStats.entry.currentIndex,
              showSummary: qStats.entry.showSummary,
              mistakesOnly: qStats.entry.mistakesOnly,
              answers: qStats.entry.answers,
              ...(qStats.entry.optionOrders ? { optionOrders: qStats.entry.optionOrders } : {})
            };
          })
          .filter(hasQuizProgress);

        const completedQuizItems = quizItems.filter(item => item.totalQuestions > 0 && item.answeredCount === item.totalQuestions);
        const totalMinutes = timeItems.reduce((acc, item) => acc + item.minutes, 0);

        summary[roadmapKey] = {
          completedCount: doneItems.length,
          totalTopics: cfg.topics.length,
          studyTimeEntriesCount: timeItems.length,
          totalStudyMinutes: totalMinutes,
          notesCount: noteItems.length,
          quizzesCompletedCount: completedQuizItems.length,
          quizzesAttemptedCount: quizItems.length
        };
        completedTasks[roadmapKey] = doneItems;
        studyTimes[roadmapKey] = timeItems;
        notes[roadmapKey] = noteItems;
        quizzes[roadmapKey] = quizItems;
      });

      return {
        meta: {
          app: "Learning Roadmap (Networking & Linux)",
          formatVersion: 2,
          exportedAt: now.toISOString(),
          exportedDate
        },
        settings: {
          language: currentLang
        },
        summary,
        completedTasks,
        studyTimes,
        notes,
        quizzes
      };
    }

    function exportBackup() {
      const payload = buildBackupPayload();
      const jsonText = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonText], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `roadmap-backup-${payload.meta.exportedDate}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      settingsWidget.classList.remove("open");
      settingsTrigger.setAttribute("aria-expanded", "false");
      showToast(t("toastExported"));
    }

    function importBackupData(data) {
      if (!data || typeof data !== "object") {
        throw new Error("Invalid backup object");
      }
      // Validate section shapes before changing either roadmap. Missing sections
      // in older/partial backups are not a request to erase existing data.
      const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
      let recognized = false;
      if ("settings" in data) {
        if (!isRecord(data.settings) || !["fa", "en"].includes(data.settings.language)) {
          throw new Error("Invalid backup language");
        }
        recognized = true;
      }
      for (const section of ["completedTasks", "studyTimes", "notes", "quizzes"]) {
        if (!(section in data)) continue;
        if (!isRecord(data[section])) throw new Error(`Invalid ${section}`);
        for (const key of Object.keys(ROADMAP_CONFIG)) {
          if (!(key in data[section])) continue;
          const value = data[section][key];
          if (!Array.isArray(value) && (section === "completedTasks" || !isRecord(value))) {
            throw new Error(`Invalid ${section} for ${key}`);
          }
          recognized = true;
        }
      }
      if (!recognized) throw new Error("No recognized backup sections");

      const importedStates = {};
      Object.keys(ROADMAP_CONFIG).forEach((roadmapKey) => {
        const cfg = ROADMAP_CONFIG[roadmapKey];
        const validIds = new Set(cfg.topics.map(item => item.id));
        const nextState = { ...states[roadmapKey] };

        // 1. Completed tasks
        const rawDone = data.completedTasks && data.completedTasks[roadmapKey];
        if (Array.isArray(rawDone)) {
          const doneSet = new Set();
          rawDone.forEach(entry => {
            const id = typeof entry === "object" && entry !== null ? Number(entry.id) : Number(entry);
            if (validIds.has(id)) doneSet.add(id);
          });
          nextState.done = [...doneSet].sort((a, b) => a - b);
        }

        // 2. Study times
        const rawTimes = data.studyTimes && data.studyTimes[roadmapKey];
        if (rawTimes) nextState.studyTimes = {};
        if (Array.isArray(rawTimes)) {
          rawTimes.forEach(entry => {
            if (!entry || typeof entry !== "object") return;
            const id = Number(entry.id);
            const timeKey = entry.timeKey;
            if (validIds.has(id) && isStudyTimeKey(timeKey)) {
              nextState.studyTimes[id] = timeKey;
            }
          });
        } else if (rawTimes && typeof rawTimes === "object") {
          Object.entries(rawTimes).forEach(([idStr, timeKey]) => {
            const id = Number(idStr);
            if (validIds.has(id) && isStudyTimeKey(timeKey)) {
              nextState.studyTimes[id] = timeKey;
            }
          });
        }

        // 3. Notes
        const rawNotes = data.notes && data.notes[roadmapKey];
        if (rawNotes) nextState.notes = {};
        if (Array.isArray(rawNotes)) {
          rawNotes.forEach(entry => {
            if (!entry || typeof entry !== "object") return;
            const id = Number(entry.id);
            const note = typeof entry.note === "string" ? entry.note : "";
            if (validIds.has(id) && note.trim().length > 0) {
              nextState.notes[id] = note;
            }
          });
        } else if (rawNotes && typeof rawNotes === "object") {
          Object.entries(rawNotes).forEach(([idStr, note]) => {
            const id = Number(idStr);
            if (validIds.has(id) && typeof note === "string" && note.trim().length > 0) {
              nextState.notes[id] = note;
            }
          });
        }

        // 4. Quizzes
        const rawQuizzes = data.quizzes && data.quizzes[roadmapKey];
        if (rawQuizzes) {
          nextState.quizzes = normalizeQuizzesMap(rawQuizzes, roadmapKey);
        }

        importedStates[roadmapKey] = nextState;
      });

      // Commit only after both roadmaps have been parsed successfully.
      Object.keys(quizSessionOrders).forEach(k => delete quizSessionOrders[k]);
      Object.entries(importedStates).forEach(([roadmapKey, nextState]) => {
        states[roadmapKey] = nextState;
        try {
          localStorage.setItem(ROADMAP_CONFIG[roadmapKey].storageKey, JSON.stringify(nextState));
        } catch (e) {}
      });

      state = states[activeRoadmap];

      if (data.settings && (data.settings.language === "fa" || data.settings.language === "en")) {
        window.setLanguage(data.settings.language);
      } else {
        updateProgressHUD();
        renderCards();
        closeSettingsMenu();
      }

      showToast(t("toastImported"));
    }

    function closeSettingsMenu() {
      settingsWidget.classList.remove("open");
      settingsTrigger.setAttribute("aria-expanded", "false");
    }

    exportBackupBtn.addEventListener("click", exportBackup);

    importBackupBtn.addEventListener("click", () => {
      importBackupInput.value = "";
      importBackupInput.click();
    });

    importBackupInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          importBackupData(parsed);
        } catch (err) {
          showToast(t("toastImportError"));
        } finally {
          importBackupInput.value = "";
        }
      };
      reader.onerror = () => {
        showToast(t("toastImportError"));
        importBackupInput.value = "";
      };
      reader.readAsText(file, "utf-8");
    });

    settingsTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = settingsWidget.classList.toggle("open");
      settingsTrigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!settingsWidget.contains(e.target)) {
        closeSettingsMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSettingsMenu();
      }
    });

    window.setLanguage = function (lang, skipRender = false) {
      currentLang = lang === "en" ? "en" : "fa";
      try {
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      } catch (e) {}

      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
      document.title = t("docTitle");

      i18nNodes.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (I18N[currentLang][key] !== undefined) {
          el.textContent = I18N[currentLang][key];
        }
      });

      dirArrows.forEach(el => {
        el.textContent = currentLang === "en" ? "→" : "←";
      });

      langOptBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
      });

      resetBtn.title = t("resetTooltip");

      if (!skipRender) {
        syncRoadmapChrome();
        updateProgressHUD();
        renderCards();
      }

      closeSettingsMenu();
    };

    // Initial render
    const initialView = window.location.hash.replace(/^#/, "");
    const willRenderOnNav = initialView === "network-basic" || initialView === "linux-basic";
    window.setLanguage(currentLang, willRenderOnNav);
    window.navigateTo(initialView || "home", false);
    productTourGuide.init();
