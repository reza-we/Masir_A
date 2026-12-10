function getQuizQuestions(roadmapKey, topicId) {
      const group = QUIZ_DATA[roadmapKey];
      if (!group) return [];
      return group[String(topicId)] || group[topicId] || [];
    }

    const quizSessionOrders = {};

    function secureRandomFloat() {
      if (window.crypto && window.crypto.getRandomValues) {
        const arr = new Uint32Array(1);
        window.crypto.getRandomValues(arr);
        return arr[0] / 4294967296;
      }
      return Math.random();
    }

    function shuffleArray(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(secureRandomFloat() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    function isValidOptionPermutation(perm) {
      if (!Array.isArray(perm) || perm.length !== 4) return false;
      let mask = 0;
      for (let i = 0; i < 4; i++) {
        const v = perm[i];
        if (!Number.isInteger(v) || v < 0 || v > 3) return false;
        mask |= (1 << v);
      }
      return mask === 15;
    }

    function normalizeOptionOrders(rawOrders, totalQuestions) {
      if (totalQuestions <= 0 || !Array.isArray(rawOrders) || rawOrders.length !== totalQuestions) {
        return null;
      }
      const clean = [];
      for (let i = 0; i < totalQuestions; i++) {
        if (!isValidOptionPermutation(rawOrders[i])) return null;
        clean.push([rawOrders[i][0], rawOrders[i][1], rawOrders[i][2], rawOrders[i][3]]);
      }
      return clean;
    }

    function generateBalancedOptionOrders(qs) {
      const total = Array.isArray(qs) ? qs.length : 0;
      if (!total) return [];

      const baseSlots = [];
      const fullSets = Math.floor(total / 4);
      for (let k = 0; k < fullSets; k++) {
        baseSlots.push(0, 1, 2, 3);
      }
      const rem = total % 4;
      if (rem > 0) {
        baseSlots.push(...shuffleArray([0, 1, 2, 3]).slice(0, rem));
      }

      let targetSlots = shuffleArray(baseSlots);
      for (let attempt = 0; attempt < 12; attempt++) {
        let hasLongStreak = false;
        for (let i = 2; i < targetSlots.length; i++) {
          if (targetSlots[i] === targetSlots[i - 1] && targetSlots[i] === targetSlots[i - 2]) {
            hasLongStreak = true;
            break;
          }
        }
        if (!hasLongStreak) break;
        targetSlots = shuffleArray(baseSlots);
      }

      return qs.map((q, idx) => {
        const correctIdx = q[2];
        const targetSlot = targetSlots[idx];
        const distractors = shuffleArray([0, 1, 2, 3].filter(i => i !== correctIdx));
        const perm = new Array(4);
        let dPos = 0;
        for (let slot = 0; slot < 4; slot++) {
          perm[slot] = (slot === targetSlot) ? correctIdx : distractors[dPos++];
        }
        return perm;
      });
    }

    function getOrCreateOptionOrders(roadmapKey, topicId, entry) {
      const qs = getQuizQuestions(roadmapKey, topicId);
      if (!qs.length) return [];
      const cacheKey = `${roadmapKey}:${topicId}`;
      const validEntryOrders = entry ? normalizeOptionOrders(entry.optionOrders, qs.length) : null;
      if (validEntryOrders) {
        quizSessionOrders[cacheKey] = validEntryOrders;
        return validEntryOrders;
      }
      const cached = normalizeOptionOrders(quizSessionOrders[cacheKey], qs.length);
      if (cached) {
        return cached;
      }
      const fresh = generateBalancedOptionOrders(qs);
      quizSessionOrders[cacheKey] = fresh;
      return fresh;
    }

    // Keep the original question numbers even when navigation skips correct answers.
    function quizQuestionIndices(qs, answers, mistakesOnly) {
      return qs.map((_, idx) => idx).filter(idx => !mistakesOnly ||
        (answers[idx] !== undefined && answers[idx] !== qs[idx][2]));
    }

    function normalizeQuizEntry(rawEntry, qs) {
      const totalQuestions = qs.length;
      const normalized = {
        answers: {},
        currentIndex: 0,
        showSummary: false,
        mistakesOnly: false,
        bestScore: null,
        attempts: 0,
        optionOrders: null
      };
      if (!rawEntry || typeof rawEntry !== "object") return normalized;
      const maxQ = Math.max(0, totalQuestions);
      if (rawEntry.answers && typeof rawEntry.answers === "object") {
        Object.entries(rawEntry.answers).forEach(([qIdxStr, optVal]) => {
          const qIdx = Number(qIdxStr);
          const opt = typeof optVal === "string" && /^[0-3]$/.test(optVal) ? Number(optVal) : optVal;
          if (String(qIdx) === qIdxStr && Number.isInteger(qIdx) && qIdx >= 0 && qIdx < maxQ && Number.isInteger(opt) && opt >= 0 && opt <= 3) {
            normalized.answers[qIdx] = opt;
          }
        });
      }
      if (Number.isInteger(rawEntry.currentIndex) && maxQ > 0) {
        normalized.currentIndex = Math.max(0, Math.min(maxQ - 1, rawEntry.currentIndex));
      }
      normalized.showSummary = Boolean(rawEntry.showSummary);
      if (rawEntry.mistakesOnly === true && !normalized.showSummary && Object.keys(normalized.answers).length === maxQ) {
        const missed = quizQuestionIndices(qs, normalized.answers, true);
        normalized.mistakesOnly = missed.length > 0;
        if (missed.length && !missed.includes(normalized.currentIndex)) normalized.currentIndex = missed[0];
      }
      if (Number.isInteger(rawEntry.bestScore) && rawEntry.bestScore >= 0 && rawEntry.bestScore <= maxQ) {
        normalized.bestScore = rawEntry.bestScore;
      }
      if (Number.isInteger(rawEntry.attempts) && rawEntry.attempts >= 0) {
        normalized.attempts = rawEntry.attempts;
      }
      const validOrders = normalizeOptionOrders(rawEntry.optionOrders, maxQ);
      if (validOrders) {
        normalized.optionOrders = validOrders;
      }
      return normalized;
    }

    function hasQuizProgress(entry) {
      return Object.keys(entry.answers).length > 0 || entry.bestScore !== null || entry.attempts > 0 ||
        entry.currentIndex > 0 || Array.isArray(entry.optionOrders);
    }

    function normalizeQuizzesMap(rawQuizzes, roadmapKey) {
      const result = {};
      if (!rawQuizzes || typeof rawQuizzes !== "object") return result;
      const cfg = ROADMAP_CONFIG[roadmapKey];
      const validIds = cfg ? new Set(cfg.topics.map(item => item.id)) : null;

      const entries = Array.isArray(rawQuizzes)
        ? rawQuizzes.filter(entry => entry && typeof entry === "object").map(entry => [entry.id, entry])
        : Object.entries(rawQuizzes);
      for (const [key, entry] of entries) {
        const id = Number(key);
        if (!validIds || !validIds.has(id)) continue;
        const qs = getQuizQuestions(roadmapKey, id);
        const norm = normalizeQuizEntry(entry, qs);
        if (qs.length && hasQuizProgress(norm)) result[id] = norm;
      }
      return result;
    }

    function getTopicQuizStats(roadmapKey, topicId, rawEntry) {
      const qs = getQuizQuestions(roadmapKey, topicId);
      const total = qs.length;
      const entry = normalizeQuizEntry(rawEntry, qs);
      let answeredCount = 0;
      let correctCount = 0;
      for (let i = 0; i < total; i++) {
        if (entry.answers[i] !== undefined) {
          answeredCount++;
          if (entry.answers[i] === qs[i][2]) {
            correctCount++;
          }
        }
      }
      const wrongCount = answeredCount - correctCount;
      const isCompleted = total > 0 && answeredCount === total;
      const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      const passed = isCompleted && pct >= 70;
      const bestScore = entry.bestScore !== null
        ? Math.max(entry.bestScore, isCompleted ? correctCount : 0)
        : (isCompleted ? correctCount : null);
      return {
        entry,
        total,
        answeredCount,
        correctCount,
        wrongCount,
        isCompleted,
        pct,
        passed,
        bestScore,
        attempts: entry.attempts
      };
    }

    function formatNum(n) {
      return currentLang === "en" ? String(n) : toPersianDigits(n);
    }

    const STUDY_TIME_MINUTES = {
      "5m": 5, "15m": 15, "1h": 60, "3h": 180, "6h": 360,
      "12h": 720, "24h": 1440, "2d": 2880, "4d": 5760, "1w": 10080
    };

    function isStudyTimeKey(key) {
      return typeof key === "string" && Object.prototype.hasOwnProperty.call(STUDY_TIME_MINUTES, key);
    }

    function loadStateForKey(storageKey, roadmapKey) {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          const ids = new Set(ROADMAP_CONFIG[roadmapKey].topics.map(topic => topic.id));
          const cleanMap = (map, accept) => Object.fromEntries(Object.entries(
            map && typeof map === "object" && !Array.isArray(map) ? map : {}
          ).filter(
            ([id, value]) => ids.has(Number(id)) && String(Number(id)) === id && accept(value)
          ));
          return {
            done: Array.isArray(parsed.done) ? [...new Set(parsed.done.filter(id => ids.has(id)))] : [],
            notes: cleanMap(parsed.notes, note => typeof note === "string"),
            studyTimes: cleanMap(parsed.studyTimes, isStudyTimeKey),
            quizzes: normalizeQuizzesMap(parsed.quizzes, roadmapKey)
          };
        }
      } catch (e) {}
      return { done: [], notes: {}, studyTimes: {}, quizzes: {} };
    }

    // Hydrate once, after the loader and all of its dependencies are ready.
    const states = Object.fromEntries(Object.entries(ROADMAP_CONFIG).map(([key, cfg]) =>
      [key, loadStateForKey(cfg.storageKey, key)]
    ));
    let state = states[activeRoadmap];

    function saveState() {
      try {
        localStorage.setItem(ROADMAP_CONFIG[activeRoadmap].storageKey, JSON.stringify(state));
      } catch (e) {}
    }

    function toPersianDigits(str) {
      return String(str).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    }

    let toastTimer;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
    }

    const HTML_ESCAPE_MAP = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    function escapeHtml(text) {
      return String(text).replace(/[&<>"']/g, ch => HTML_ESCAPE_MAP[ch]);
    }

    function updateProgressHUD() {
      const total = TOPICS.length;
      const doneCount = state.done.length;

      completeBanner.classList.toggle("show", doneCount === total);

      // Update Filter counts
      const timeCount = TOPICS.filter(topic => getStudyMinutes(topic.id) > 0).length;
      const quizDoneCount = TOPICS.filter(topic => {
        const st = state.quizzes && state.quizzes[topic.id];
        return getTopicQuizStats(activeRoadmap, topic.id, st).isCompleted;
      }).length;
      if (allFilterBtn) allFilterBtn.textContent = t("filterAll")(total);
      if (timeFilterBtn) timeFilterBtn.textContent = t("filterTime")(timeCount);
      if (quizFilterBtn) quizFilterBtn.textContent = t("filterQuiz")(quizDoneCount, total);

      if (levelBasicBadge) {
        levelBasicBadge.textContent = t("levelBasicBadge")(states["network-basic"].done.length, NET_BASIC_TOPICS.length);
      }

      if (linuxBasicBadge) {
        linuxBasicBadge.textContent = t("levelBasicBadge")(states["linux-basic"].done.length, LINUX_BASIC_TOPICS.length);
      }
    }

    function getStudyMinutes(id) {
      const key = state.studyTimes && state.studyTimes[id];
      return STUDY_TIME_MINUTES[key] || 0;
    }

    function getStudyLabel(id) {
      const key = state.studyTimes && state.studyTimes[id];
      if (!key) return "";
      const opt = t("studyTimeOptions").find(o => o.key === key);
      return opt ? opt.label : "";
    }

    function formatTotalStudyTime(totalMinutes) {
      const isEn = currentLang === "en";
      const days = Math.floor(totalMinutes / 1440);
      const remAfterDays = totalMinutes % 1440;
      const hours = Math.floor(remAfterDays / 60);
      const mins = remAfterDays % 60;
      const parts = [];

      if (days > 0) parts.push(isEn ? `${days}d` : `${toPersianDigits(days)} روز`);
      if (hours > 0) parts.push(isEn ? `${hours}h` : `${toPersianDigits(hours)} ساعت`);
      if (mins > 0 || parts.length === 0) parts.push(isEn ? `${mins}m` : `${toPersianDigits(mins)} دقیقه`);

      return parts.join(isEn ? " " : " و ");
    }

    function getFilteredTopics() {
      return TOPICS.filter(t => {
        if (activeFilter === "time" && getStudyMinutes(t.id) <= 0) return false;
        return true;
      });
    }

    let selectedTopicId = null;
    let inlineQuizTopicId = null;

    function polarToCartesian(cx, cy, r, angleDeg) {
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad)
      };
    }

    function describeDonutSlice(cx, cy, innerR, outerR, startAngle, endAngle) {
      if (endAngle - startAngle >= 359.5) {
        const mid = startAngle + 180;
        const o1 = polarToCartesian(cx, cy, outerR, startAngle);
        const o2 = polarToCartesian(cx, cy, outerR, mid);
        const i1 = polarToCartesian(cx, cy, innerR, startAngle);
        const i2 = polarToCartesian(cx, cy, innerR, mid);
        return [
          `M ${o1.x} ${o1.y}`,
          `A ${outerR} ${outerR} 0 1 1 ${o2.x} ${o2.y}`,
          `A ${outerR} ${outerR} 0 1 1 ${o1.x} ${o1.y}`,
          `M ${i1.x} ${i1.y}`,
          `A ${innerR} ${innerR} 0 1 0 ${i2.x} ${i2.y}`,
          `A ${innerR} ${innerR} 0 1 0 ${i1.x} ${i1.y}`,
          "Z"
        ].join(" ");
      }
      const outerStart = polarToCartesian(cx, cy, outerR, endAngle);
      const outerEnd = polarToCartesian(cx, cy, outerR, startAngle);
      const innerStart = polarToCartesian(cx, cy, innerR, endAngle);
      const innerEnd = polarToCartesian(cx, cy, innerR, startAngle);
      const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
      return [
        `M ${outerStart.x} ${outerStart.y}`,
        `A ${outerR} ${outerR} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
        `L ${innerEnd.x} ${innerEnd.y}`,
        `A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerStart.x} ${innerStart.y}`,
        "Z"
      ].join(" ");
    }

    function renderQuizPanel(topic) {
      const isEn = currentLang === "en";
      const qs = getQuizQuestions(activeRoadmap, topic.id);
      const cardTitle = isEn ? topic.enTopic : topic.faTitle;

      if (!qs.length) {
        return `
          <article class="quiz-card" style="--glow: ${topic.color}">
            <div class="empty-state">${escapeHtml(t("quizNoQuestions"))}</div>
          </article>
        `;
      }

      const rawEntry = state.quizzes && state.quizzes[topic.id];
      const stats = getTopicQuizStats(activeRoadmap, topic.id, rawEntry);
      const { entry, total, answeredCount, correctCount, wrongCount, isCompleted, pct, passed, bestScore } = stats;
      const curIdx = entry.currentIndex;
      const indices = quizQuestionIndices(qs, entry.answers, entry.mistakesOnly);
      const position = indices.indexOf(curIdx);
      const progressPct = Math.round((answeredCount / total) * 100);

      const dotsHtml = qs.map((q, idx) => {
        const chosen = entry.answers[idx];
        let cls = "";
        if (chosen !== undefined) {
          cls = chosen === q[2] ? "correct" : "wrong";
        }
        const isCurrent = !entry.showSummary && idx === curIdx;
        return `
          <button
            type="button"
            class="quiz-dot ${cls} ${isCurrent ? "current" : ""}"
            ${entry.mistakesOnly && !indices.includes(idx) ? "disabled" : `onclick="quizGoTo(${topic.id}, ${idx})"`}
            ${isCurrent ? 'aria-current="step"' : ""}
            aria-label="${escapeHtml(t("quizQuestionCounter")(idx + 1, total))}"
          >${formatNum(idx + 1)}</button>
        `;
      }).join("");

      const topicIdx = TOPICS.findIndex(item => item.id === topic.id);
      const nextTopic = topicIdx >= 0 && topicIdx + 1 < TOPICS.length ? TOPICS[topicIdx + 1] : null;

      let bodyHtml = "";
      if (entry.showSummary && isCompleted) {
        const ringClass = pct >= 70 ? "" : (pct >= 50 ? "mid" : "low");
        let resTitle = t("quizResultTitleLow");
        let resSub = t("quizResultSubLow");
        if (pct >= 90) {
          resTitle = t("quizResultTitleHigh");
          resSub = t("quizResultSubHigh");
        } else if (pct >= 70) {
          resTitle = t("quizResultTitlePass");
          resSub = t("quizResultSubPass");
        } else if (pct >= 50) {
          resTitle = t("quizResultTitleMid");
          resSub = t("quizResultSubMid");
        }

        const isTopicDone = state.done.includes(topic.id);
        const bestText = bestScore !== null ? `${formatNum(bestScore)}/${formatNum(total)}` : `${formatNum(correctCount)}/${formatNum(total)}`;

        bodyHtml = `
          <div class="quiz-result-panel" id="quizResultPanel">
            <div class="quiz-score-ring ${ringClass}">
              <div class="quiz-score-num">${formatNum(correctCount)}/${formatNum(total)}</div>
              <div class="quiz-score-pct">${formatNum(pct)}${isEn ? "%" : "٪"}</div>
            </div>
            <div class="quiz-result-title">${escapeHtml(resTitle)}</div>
            <div class="quiz-result-sub">${escapeHtml(resSub)}</div>
            <div class="quiz-result-stats">
              <div class="quiz-result-stat correct">
                <strong>${formatNum(correctCount)}</strong>
                <span>${escapeHtml(t("quizStatCorrectLabel"))}</span>
              </div>
              <div class="quiz-result-stat wrong">
                <strong>${formatNum(wrongCount)}</strong>
                <span>${escapeHtml(t("quizStatWrongLabel"))}</span>
              </div>
              <div class="quiz-result-stat best">
                <strong>${bestText}</strong>
                <span>${escapeHtml(t("quizStatBestLabel"))}</span>
              </div>
            </div>
            <div class="quiz-result-actions">
              <button type="button" class="quiz-nav-btn" onclick="quizShowSummary(${topic.id}, false)">
                ${escapeHtml(t("quizReviewAll"))}
              </button>
              ${wrongCount > 0 ? `
                <button type="button" class="quiz-nav-btn" onclick="quizReviewMistakes(${topic.id})">
                  ${escapeHtml(t("quizReviewMistakes"))} (${formatNum(wrongCount)})
                </button>
              ` : ""}
              <button type="button" class="quiz-nav-btn primary" onclick="restartTopicQuiz(${topic.id}, true)">
                ${escapeHtml(t("quizRestart"))}
              </button>
              ${passed && !isTopicDone ? `
                <button type="button" class="quiz-nav-btn success" onclick="quizMarkTopicDone(${topic.id})">
                  ✓ ${escapeHtml(t("quizMarkDoneBtn"))}
                </button>
              ` : ""}
              ${nextTopic ? `
                <button type="button" class="quiz-nav-btn" onclick="quizNextTopic(${topic.id})">
                  ${escapeHtml(t("quizNextTopicBtn"))}
                </button>
              ` : ""}
            </div>
          </div>
        `;
      } else {
        const rawQ = qs[curIdx];
        const qText = isEn ? rawQ[4] : rawQ[0];
        const qOpts = isEn ? rawQ[5] : rawQ[1];
        const correctIdx = rawQ[2];
        const qExp = isEn ? rawQ[6] : rawQ[3];
        const chosenIdx = entry.answers[curIdx];
        const isAnswered = chosenIdx !== undefined;
        const isUserCorrect = isAnswered && chosenIdx === correctIdx;
        const letters = t("quizOptionLetters");
        const optionOrders = getOrCreateOptionOrders(activeRoadmap, topic.id, entry);
        const perm = optionOrders[curIdx] || [0, 1, 2, 3];

        const optionsHtml = perm.map((origIdx, displayIdx) => {
          const optText = qOpts[origIdx];
          let cls = "";
          let mark = "";
          if (isAnswered) {
            if (origIdx === correctIdx) {
              cls = "is-correct";
              mark = "✓";
            } else if (origIdx === chosenIdx) {
              cls = "is-wrong";
              mark = "✕";
            } else {
              cls = "is-dimmed";
            }
          }
          return `
            <button
              type="button"
              class="quiz-option-btn ${cls}"
              data-opt="${origIdx}"
              data-slot="${displayIdx}"
              ${isAnswered ? "disabled" : `onclick="selectQuizOption(${topic.id}, ${curIdx}, ${origIdx})"`}
            >
              <span class="quiz-opt-letter">${escapeHtml(letters[displayIdx] || String(displayIdx + 1))}</span>
              <span class="quiz-opt-text">${escapeHtml(optText)}</span>
              ${mark ? `<span class="quiz-opt-mark" aria-hidden="true">${mark}</span>` : ""}
            </button>
          `;
        }).join("");

        const explanationHtml = isAnswered ? `
          <div class="quiz-explanation ${isUserCorrect ? "is-correct" : "is-wrong"}" id="quizExplanation">
            <div class="quiz-exp-title">${escapeHtml(t("quizExplanationTitle"))}</div>
            <div class="quiz-exp-text">${escapeHtml(qExp)}</div>
          </div>
        ` : "";

        const isLastQ = position === indices.length - 1;

        bodyHtml = `
          <div class="quiz-question-box">
            <div class="quiz-q-head">
              <span class="quiz-q-badge">${escapeHtml(t("quizQuestionCounter")(curIdx + 1, total))}</span>
              ${isAnswered ? `
                <span class="quiz-q-status ${isUserCorrect ? "correct" : "wrong"}">
                  ${escapeHtml(isUserCorrect ? t("quizCorrectTag") : t("quizWrongTag"))}
                </span>
              ` : ""}
            </div>
            <div class="quiz-question-text">${escapeHtml(qText)}</div>
          </div>

          <div class="quiz-options" role="group" aria-label="${escapeHtml(t("quizQuestionCounter")(curIdx + 1, total))}">
            ${optionsHtml}
          </div>

          ${explanationHtml}

          <div class="quiz-nav-footer">
            <div class="quiz-nav-group">
              <button
                type="button"
                class="quiz-nav-btn"
                id="quizPrevBtn"
                ${position === 0 ? "disabled" : `onclick="quizStep(${topic.id}, -1)"`}
              >${escapeHtml(t("quizPrev"))}</button>
            </div>
            <div class="quiz-nav-group">
              ${isCompleted ? `
                <button
                  type="button"
                  class="quiz-nav-btn success"
                  id="quizSummaryBtn"
                  onclick="quizShowSummary(${topic.id}, true)"
                >${escapeHtml(t("quizViewResults"))}</button>
              ` : ""}
              ${!isLastQ ? `
                <button
                  type="button"
                  class="quiz-nav-btn primary"
                  id="quizNextBtn"
                  onclick="quizStep(${topic.id}, 1)"
                >${escapeHtml(t("quizNext"))}</button>
              ` : (!isCompleted ? `
                <button
                  type="button"
                  class="quiz-nav-btn primary"
                  id="quizNextBtn"
                  disabled
                >${escapeHtml(t("quizViewResults"))}</button>
              ` : "")}
            </div>
          </div>
        `;
      }

      return `
        <article class="quiz-card" id="quiz-topic-${topic.id}" style="--glow: ${topic.color}">
          <div class="quiz-header">
            <div class="quiz-title-wrap">
              <div class="neon-orb-badge">${topic.num}</div>
              <h2 class="fa-title">${escapeHtml(cardTitle)}</h2>
            </div>
            <div class="quiz-meta-bar">
              <span class="quiz-pill">${escapeHtml(entry.mistakesOnly ? t("quizMistakeCounter")(position + 1, indices.length) : t("quizQuestionCounter")(curIdx + 1, total))}</span>
              <span class="quiz-pill score">${escapeHtml(t("quizScorePill")(correctCount, answeredCount))}</span>
              ${answeredCount > 0 ? `
                <button type="button" class="quiz-icon-btn danger" onclick="restartTopicQuiz(${topic.id}, false)" title="${escapeHtml(t("quizRestart"))}">
                  ↻ ${escapeHtml(t("quizRestart"))}
                </button>
              ` : ""}
              <button type="button" class="quiz-icon-btn" onclick="closeQuizPanel()" title="${escapeHtml(activeFilter !== "quiz" && inlineQuizTopicId === topic.id ? t("quizBackToTopic") : t("quizClose"))}" aria-label="${escapeHtml(activeFilter !== "quiz" && inlineQuizTopicId === topic.id ? t("quizBackToTopic") : t("quizClose"))}">✕</button>
            </div>
          </div>

          <div class="quiz-progress-track" aria-hidden="true">
            <div class="quiz-progress-fill" style="width: ${progressPct}%"></div>
          </div>

          <div class="quiz-dots-row" aria-label="Questions">
            ${dotsHtml}
          </div>

          ${bodyHtml}
        </article>
      `;
    }

    function renderQuizOverview(list) {
      const isEn = currentLang === "en";
      let completedCount = 0;
      let pctSum = 0;

      const chipsHtml = list.map(topic => {
        const stats = getTopicQuizStats(activeRoadmap, topic.id, state.quizzes && state.quizzes[topic.id]);
        if (stats.isCompleted) {
          completedCount++;
          pctSum += stats.pct;
        }
        const labelTitle = isEn ? topic.enTopic : topic.faTitle;
        let stateClass = "";
        let badgeText = t("quizStartLabel");
        if (stats.isCompleted) {
          stateClass = stats.passed ? "passed" : "review";
          badgeText = `${formatNum(stats.correctCount)}/${formatNum(stats.total)}`;
        } else if (stats.answeredCount > 0) {
          stateClass = "in-progress";
          badgeText = `${formatNum(stats.answeredCount)}/${formatNum(stats.total)}`;
        }

        return `
          <button
            type="button"
            class="quiz-topic-chip ${stateClass}"
            style="--glow: ${topic.color}"
            onclick="selectSlice(${topic.id})"
          >
            <span class="quiz-chip-left">
              <span class="quiz-chip-num">${topic.num}</span>
              <span class="quiz-chip-title">${escapeHtml(labelTitle)}</span>
            </span>
            <span class="quiz-chip-badge">${escapeHtml(badgeText)}</span>
          </button>
        `;
      }).join("");

      const avgPct = completedCount > 0 ? Math.round(pctSum / completedCount) : null;

      return `
        <section class="quiz-overview-card" id="quizOverviewCard">
          <div class="quiz-overview-header">
            <div class="quiz-overview-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
              ${escapeHtml(t("quizOverviewTitle"))}
            </div>
            <div class="quiz-overview-stats">
              <span class="quiz-stat-pill">${escapeHtml(t("quizStatCompleted")(completedCount, list.length))}</span>
              ${avgPct !== null ? `<span class="quiz-stat-pill success">${escapeHtml(t("quizStatAvg")(avgPct))}</span>` : ""}
            </div>
          </div>
          <div class="quiz-topic-grid">
            ${chipsHtml}
          </div>
        </section>
      `;
    }

    