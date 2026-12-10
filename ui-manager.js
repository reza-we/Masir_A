function renderCards() {
      const list = getFilteredTopics();
      const isTimeMode = activeFilter === "time";
      const isQuizMode = activeFilter === "quiz";

      if (list.length === 0) {
        roadmapGrid.innerHTML = `
          <div class="empty-state">
            ${escapeHtml(isTimeMode ? t("emptyTimeFilter") : t("emptyFilter"))}
          </div>
        `;
        if (summaryBox) {
          summaryBox.style.display = isTimeMode ? "none" : "";
        }
        return;
      }

      if (selectedTopicId !== null && !list.some(item => item.id === selectedTopicId)) {
        selectedTopicId = null;
        inlineQuizTopicId = null;
      }
      if (inlineQuizTopicId !== null && inlineQuizTopicId !== selectedTopicId) {
        inlineQuizTopicId = null;
      }

      const isEn = currentLang === "en";
      const cx = 210, cy = 210, innerR = 86, outerR = 188, labelR = 140;
      const totalMinutes = isTimeMode
        ? list.reduce((sum, item) => sum + getStudyMinutes(item.id), 0)
        : 0;
      const step = 360 / list.length;
      const gap = list.length > 1 ? 2.2 : 0;
      const minTimeSweep = list.length > 1 ? Math.min(12, 360 / list.length) : 360;
      const remainingSweep = Math.max(0, 360 - minTimeSweep * list.length);
      let currentAngle = 0;

      const formatSharePct = (mins) => {
        if (!totalMinutes) return isEn ? "0%" : "۰٪";
        const raw = (mins / totalMinutes) * 100;
        if (raw > 0 && raw < 1) return isEn ? "<1%" : "کمتر از ۱٪";
        const rounded = Math.round(raw);
        return isEn ? `${rounded}%` : `${toPersianDigits(rounded)}٪`;
      };

      let quizCompletedTopics = 0;
      let quizPctSum = 0;

      const slicesSvg = list.map((topic, idx) => {
        const isDone = state.done.includes(topic.id);
        const isSelected = selectedTopicId === topic.id;
        let startAngle, endAngle, sweep;

        if (isTimeMode && totalMinutes > 0) {
          const mins = getStudyMinutes(topic.id);
          sweep = minTimeSweep + (mins / totalMinutes) * remainingSweep;
          const sliceGap = list.length > 1 ? Math.min(2.2, sweep * 0.22) : 0;
          startAngle = currentAngle + sliceGap / 2;
          endAngle = currentAngle + sweep - sliceGap / 2;
          currentAngle += sweep;
        } else {
          sweep = step;
          startAngle = idx * step + gap / 2;
          endAngle = (idx + 1) * step - gap / 2;
        }

        const midAngle = (startAngle + endAngle) / 2;
        const pathD = describeDonutSlice(cx, cy, innerR, outerR, startAngle, endAngle);
        const labelTitle = isEn ? topic.enTopic : topic.faTitle;

        let sliceExtraClass = isDone ? "completed" : "";
        let extraDesc = isTimeMode
          ? ` (${getStudyLabel(topic.id)} • ${formatSharePct(getStudyMinutes(topic.id))})`
          : "";
        let subLabelText = "";

        if (isQuizMode) {
          const qStats = getTopicQuizStats(activeRoadmap, topic.id, state.quizzes && state.quizzes[topic.id]);
          sliceExtraClass = "";
          if (qStats.isCompleted) {
            quizCompletedTopics++;
            quizPctSum += qStats.pct;
            sliceExtraClass = qStats.passed ? "quiz-passed" : "quiz-review";
            subLabelText = `${qStats.correctCount}/${qStats.total}`;
            extraDesc = ` (${qStats.correctCount}/${qStats.total} • ${qStats.pct}%)`;
          } else if (qStats.answeredCount > 0) {
            sliceExtraClass = "quiz-progress";
            subLabelText = `${qStats.answeredCount}/${qStats.total}`;
            extraDesc = ` (${qStats.answeredCount}/${qStats.total})`;
          }
        }

        const hasSubLabel = isQuizMode && subLabelText && sweep >= 16;
        const labelPos = polarToCartesian(cx, cy, hasSubLabel ? 152 : labelR, midAngle);
        const subPos = hasSubLabel ? polarToCartesian(cx, cy, 121, midAngle) : null;

        return `
          <g
            class="wheel-slice ${sliceExtraClass} ${!isTimeMode && isSelected ? "selected" : ""}"
            data-id="${topic.id}"
            style="--glow: ${topic.color}${isTimeMode ? "; cursor: default" : ""}"
            ${isTimeMode ? "" : `onclick="selectSlice(${topic.id})" role="button" tabindex="0"`}
            aria-label="${topic.num} - ${escapeHtml(labelTitle)}${escapeHtml(extraDesc)}"
          >
            <title>${topic.num} - ${escapeHtml(labelTitle)}${escapeHtml(extraDesc)}</title>
            <path class="slice-path" d="${pathD}"></path>
            ${sweep >= 10 ? `<text class="slice-num" x="${labelPos.x.toFixed(1)}" y="${labelPos.y.toFixed(1)}">${topic.num}</text>` : ""}
            ${hasSubLabel ? `<text class="slice-sub" x="${subPos.x.toFixed(1)}" y="${subPos.y.toFixed(1)}">${subLabelText}</text>` : ""}
          </g>
        `;
      }).join("");

      const selectedTopic = isTimeMode ? null : (list.find(item => item.id === selectedTopicId) || null);

      const selectedTimeSub = (selectedTopic && isTimeMode && totalMinutes > 0)
        ? `<div class="wheel-center-hint">${escapeHtml(getStudyLabel(selectedTopic.id))} • ${escapeHtml(formatSharePct(getStudyMinutes(selectedTopic.id)))}</div>`
        : "";

      const isInlineQuizActive = Boolean(selectedTopic && !isQuizMode && inlineQuizTopicId === selectedTopic.id);
      let selectedQuizSub = "";
      if (selectedTopic && (isQuizMode || isInlineQuizActive)) {
        const selStats = getTopicQuizStats(activeRoadmap, selectedTopic.id, state.quizzes && state.quizzes[selectedTopic.id]);
        selectedQuizSub = selStats.isCompleted
          ? `<div class="wheel-center-sub">${formatNum(selStats.correctCount)}/${formatNum(selStats.total)} (${formatNum(selStats.pct)}${isEn ? "%" : "٪"})</div>`
          : `<div class="wheel-center-sub">${formatNum(selStats.answeredCount)}/${formatNum(selStats.total)}</div>`;
      }

      const quizAvgCenter = quizCompletedTopics > 0
        ? `<div class="wheel-center-sub">${escapeHtml(t("quizCenterAvg")(Math.round(quizPctSum / quizCompletedTopics)))}</div>`
        : "";

      const centerHtml = selectedTopic
        ? `
            <div class="wheel-center" style="--center-glow: ${selectedTopic.color}">
              <div class="wheel-center-num">${selectedTopic.num}</div>
              <div class="wheel-center-title">${escapeHtml(isEn ? selectedTopic.enTopic : selectedTopic.faTitle)}</div>
              ${selectedTimeSub}${selectedQuizSub}
            </div>
          `
        : isTimeMode
          ? `
              <div class="wheel-center">
                <div class="wheel-center-num" style="font-size: 1.05rem; line-height: 1.4;">${escapeHtml(formatTotalStudyTime(totalMinutes))}</div>
                <div class="wheel-center-hint">${isEn ? "Total study time" : "مجموع زمان مطالعه"}</div>
              </div>
            `
          : isQuizMode
            ? `
                <div class="wheel-center">
                  <div class="wheel-center-num">${formatNum(quizCompletedTopics)}/${formatNum(TOPICS.length)}</div>
                  ${quizAvgCenter}
                  <div class="wheel-center-hint">${escapeHtml(t("quizCenterHint"))}</div>
                </div>
              `
            : `
                <div class="wheel-center">
                  <div class="wheel-center-num">${state.done.length}/${TOPICS.length}</div>
                  <div class="wheel-center-hint">${isEn ? "Click a slice" : "روی یک اسلایس کلیک کنید"}</div>
                </div>
              `;

      let detailHtml = "";

      if (selectedTopic && (isQuizMode || isInlineQuizActive)) {
        detailHtml = renderQuizPanel(selectedTopic);
      } else if (selectedTopic) {
        const topic = selectedTopic;
        const isDone = state.done.includes(topic.id);
        const noteVal = state.notes[topic.id] || "";
        const hasNote = noteVal.trim().length > 0;
        const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(topic.enTopic)}`;
        const cardTitle = isEn ? topic.enTopic : topic.faTitle;
        const cardDesc = isEn ? topic.enSummary : topic.faDesc;
        const qStats = getTopicQuizStats(activeRoadmap, topic.id, state.quizzes && state.quizzes[topic.id]);
        let topicQuizHtml = "";
        if (qStats.total > 0) {
          let qStateClass = "";
          let qStatusText = t("topicQuizCount")(qStats.total);
          let qBtnLabel = t("topicQuizStartBtn");
          if (qStats.isCompleted) {
            qStateClass = qStats.passed ? "passed" : "review";
            qStatusText = t("topicQuizCompleted")(qStats.correctCount, qStats.total, qStats.pct);
            qBtnLabel = t("topicQuizReviewBtn");
          } else if (qStats.answeredCount > 0) {
            qStateClass = "in-progress";
            qStatusText = t("topicQuizInProgress")(qStats.answeredCount, qStats.total);
            qBtnLabel = t("topicQuizContinueBtn");
          }
          topicQuizHtml = `
              <div class="topic-quiz-section ${qStateClass}" id="topic-quiz-${topic.id}">
                <div class="topic-quiz-info">
                  <span class="topic-quiz-label">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                    ${escapeHtml(t("topicQuizLabel"))}
                  </span>
                  <span class="topic-quiz-status ${qStateClass}">${escapeHtml(qStatusText)}</span>
                </div>
                <button
                  type="button"
                  class="topic-quiz-btn"
                  onclick="openTopicQuiz(${topic.id})"
                >
                  <span>${escapeHtml(qBtnLabel)}</span>
                  <span aria-hidden="true">${isEn ? "→" : "←"}</span>
                </button>
              </div>`;
        }

        const enActionsHtml = `
                <div class="en-actions">
                  <button
                    class="mini-action" type="button" data-tour="copy"
                    aria-label="${escapeHtml(t("copyTitle"))}"
                    data-topic="${escapeHtml(topic.enTopic)}"
                    onclick="copyTopic(this.dataset.topic)"
                    title="${escapeHtml(t("copyTitle"))}"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </button>
                  <a
                    class="mini-action" data-tour="search"
                    aria-label="${escapeHtml(t("searchTitle"))}"
                    href="${googleUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="${escapeHtml(t("searchTitle"))}"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.35-4.35"></path>
                    </svg>
                  </a>
                </div>`;

        const secondaryPanel = isEn
          ? `
              <div class="en-actions-bar">
                <span class="en-actions-label">${escapeHtml(topic.enTopic)}</span>
                ${enActionsHtml}
              </div>
            `
          : `
              <div class="en-panel">
                <div class="en-top-row">
                  <div class="en-topic">${escapeHtml(topic.enTopic)}</div>
                  ${enActionsHtml}
                </div>
                <div class="en-summary">${escapeHtml(topic.enSummary)}</div>
              </div>
            `;

        detailHtml = `
          <article
            class="topic-card ${isDone ? "completed" : ""} expanded"
            id="topic-${topic.id}"
            style="--glow: ${topic.color}"
            onmousemove="handleCardMouse(event, this)"
          >
            <div class="card-header" style="cursor: default">
              <div class="title-area">
                <div class="neon-orb-badge">${topic.num}</div>
                <h2 class="fa-title">${escapeHtml(cardTitle)}</h2>
              </div>

              <div class="header-controls">
                <button
                  class="check-btn"
                  onclick="event.stopPropagation(); toggleTopic(${topic.id})"
                  title="${escapeHtml(isDone ? t("markUndone") : t("markDone"))}"
                  aria-pressed="${isDone}"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </button>
              </div>
            </div>

            <div class="card-details">
              <p class="fa-desc">${escapeHtml(cardDesc)}</p>

              ${secondaryPanel}

              <div class="note-drawer open" id="note-drawer-${topic.id}">
                <textarea
                  placeholder="${escapeHtml(t("notePlaceholder"))}"
                  oninput="saveNote(${topic.id}, this.value)"
                >${escapeHtml(noteVal)}</textarea>
              </div>
              ${topicQuizHtml}
              <div class="study-time-section" id="study-time-${topic.id}">
                <div class="study-time-header">
                  <span class="study-time-label">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    ${escapeHtml(t("studyTimeLabel"))}
                  </span>
                </div>
                <div class="study-time-options">
                  ${t("studyTimeOptions").map(opt => `
                    <button
                      type="button"
                      class="study-time-btn ${state.studyTimes[topic.id] === opt.key ? "active" : ""}"
                      data-time="${opt.key}"
                      onclick="setStudyTime(${topic.id}, '${opt.key}')"
                    >${escapeHtml(opt.label)}</button>
                  `).join("")}
                </div>
              </div>

              <div class="card-footer">
                <span class="status-label">
                  ${isDone ? t("statusDone") : t("statusTodo")}
                </span>
                <button
                  class="note-toggle ${hasNote ? "has-note" : ""}"
                  id="note-btn-${topic.id}"
                  onclick="toggleNote(${topic.id})"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                  </svg>
                  ${hasNote ? t("viewNote") : t("addNote")}
                </button>
              </div>
            </div>
          </article>
        `;
      }

      let studyChartHtml = "";
      if (isTimeMode && totalMinutes > 0) {
        const sortedByTime = [...list].sort((a, b) => getStudyMinutes(b.id) - getStudyMinutes(a.id));
        const maxMinutes = getStudyMinutes(sortedByTime[0].id) || 1;
        studyChartHtml = `
          <section class="study-chart-card">
            <div class="study-chart-header">
              <div class="study-chart-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"></line>
                  <line x1="12" y1="20" x2="12" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="14"></line>
                </svg>
                ${escapeHtml(t("studyChartTitle"))}
              </div>
              <span class="study-chart-total">${escapeHtml(formatTotalStudyTime(totalMinutes))}</span>
            </div>
            <div class="study-chart-list">
              ${sortedByTime.map(topic => {
                const mins = getStudyMinutes(topic.id);
                const barWidth = Math.max(4, Math.round((mins / maxMinutes) * 100));
                const isSelected = selectedTopicId === topic.id;
                const labelTitle = isEn ? topic.enTopic : topic.faTitle;
                return `
                  <div
                    class="study-chart-row"
                    style="--glow: ${topic.color}; cursor: default"
                  >
                    <div class="study-chart-row-top">
                      <div class="study-chart-topic">
                        <span class="study-chart-num">${topic.num}</span>
                        <span class="study-chart-name">${escapeHtml(labelTitle)}</span>
                      </div>
                      <span class="study-chart-meta">${escapeHtml(getStudyLabel(topic.id))} • ${escapeHtml(formatSharePct(mins))}</span>
                    </div>
                    <div class="study-chart-track">
                      <div class="study-chart-fill" style="width: ${barWidth}%"></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        `;
      }

      const quizOverviewHtml = (isQuizMode && !selectedTopic) ? renderQuizOverview(list) : "";
      const wheelAria = activeRoadmap === "linux-basic"
        ? (isEn ? "Basic Linux Wheel" : "دایره سرفصل‌های لینوکس پایه")
        : (isEn ? "Basic Networking Wheel" : "دایره سرفصل‌های شبکه پایه");

      roadmapGrid.innerHTML = `
        <div class="wheel-stage">
          <svg class="wheel-svg" viewBox="0 0 420 420" role="${isTimeMode ? 'img' : 'group'}" aria-label="${wheelAria}">
            ${slicesSvg}
          </svg>
          ${centerHtml}
        </div>
        ${detailHtml ? `<div class="slice-detail-wrap" id="sliceDetailWrap">${detailHtml}</div>` : ""}
        ${studyChartHtml}
        ${quizOverviewHtml}
      `;

      if (summaryBox) {
        summaryBox.style.display = (selectedTopic || isTimeMode || isQuizMode) ? "none" : "";
      }
    }

    function ensureTopicQuizState(topicId) {
      if (!state.quizzes || typeof state.quizzes !== "object") {
        state.quizzes = {};
      }
      const qs = getQuizQuestions(activeRoadmap, topicId);
      const normalized = normalizeQuizEntry(state.quizzes[topicId], qs);
      if (qs.length > 0 && !normalized.optionOrders) {
        normalized.optionOrders = getOrCreateOptionOrders(activeRoadmap, topicId, normalized);
      }
      state.quizzes[topicId] = normalized;
      return { entry: normalized, qs };
    }

    window.selectQuizOption = function(topicId, qIdx, optIdx) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (qIdx < 0 || qIdx >= qs.length || optIdx < 0 || optIdx > 3) return;
      if (entry.answers[qIdx] !== undefined) return;

      entry.answers[qIdx] = optIdx;
      entry.currentIndex = qIdx;

      const stats = getTopicQuizStats(activeRoadmap, topicId, entry);
      if (stats.isCompleted) {
        entry.attempts = (entry.attempts || 0) + 1;
        entry.bestScore = entry.bestScore !== null
          ? Math.max(entry.bestScore, stats.correctCount)
          : stats.correctCount;
      }

      saveState();
      updateProgressHUD();
      renderCards();
    };

    window.quizStep = function(topicId, delta) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      const indices = quizQuestionIndices(qs, entry.answers, entry.mistakesOnly);
      const next = indices[indices.indexOf(entry.currentIndex) + delta];
      if (next === undefined) return;
      entry.currentIndex = next;
      entry.showSummary = false;
      saveState();
      renderCards();
    };

    window.quizGoTo = function(topicId, idx) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!quizQuestionIndices(qs, entry.answers, entry.mistakesOnly).includes(idx)) return;
      entry.currentIndex = idx;
      entry.showSummary = false;
      saveState();
      renderCards();
    };

    window.quizShowSummary = function(topicId, show) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      entry.showSummary = Boolean(show);
      entry.mistakesOnly = false;
      if (!show) entry.currentIndex = 0;
      saveState();
      renderCards();
    };

    window.quizReviewMistakes = function(topicId) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (Object.keys(entry.answers).length !== qs.length) return;
      const missed = quizQuestionIndices(qs, entry.answers, true);
      if (!missed.length) return;
      entry.mistakesOnly = true;
      entry.currentIndex = missed[0];
      entry.showSummary = false;
      saveState();
      renderCards();
    };

    window.restartTopicQuiz = function(topicId, skipConfirm = false) {
      const { entry, qs } = ensureTopicQuizState(topicId);
      if (!qs.length) return;
      const hasProgress = Object.keys(entry.answers).length > 0;
      if (!skipConfirm && hasProgress && !confirm(t("quizConfirmRestart"))) {
        return;
      }
      const prevBest = entry.bestScore;
      const prevAttempts = entry.attempts || 0;
      const cacheKey = `${activeRoadmap}:${topicId}`;
      const prevOrders = entry.optionOrders || quizSessionOrders[cacheKey] || null;
      let freshOrders = generateBalancedOptionOrders(qs);
      if (prevOrders && prevOrders.length > 0 && freshOrders.length > 0) {
        for (let retry = 0; retry < 6; retry++) {
          const sameFirst = freshOrders[0].every((val, i) => val === prevOrders[0][i]);
          if (!sameFirst) break;
          freshOrders = generateBalancedOptionOrders(qs);
        }
      }
      quizSessionOrders[cacheKey] = freshOrders;
      state.quizzes[topicId] = {
        answers: {},
        currentIndex: 0,
        showSummary: false,
        mistakesOnly: false,
        bestScore: prevBest,
        attempts: prevAttempts,
        optionOrders: freshOrders
      };
      saveState();
      updateProgressHUD();
      renderCards();
      showToast(t("toastQuizRestarted"));
    };

    window.quizMarkTopicDone = function(topicId) {
      if (!state.done.includes(topicId)) {
        state.done.push(topicId);
        const topic = TOPICS.find(item => item.id === topicId);
        if (topic) {
          showToast(t("toastDone")(currentLang === "en" ? topic.enTopic : topic.faTitle));
        }
        saveState();
        updateProgressHUD();
        renderCards();
      }
    };

    window.openTopicQuiz = function(topicId) {
      selectedTopicId = topicId;
      inlineQuizTopicId = activeFilter === "quiz" ? null : topicId;
      renderCards();
    };

    window.quizNextTopic = function(currentId) {
      const idx = TOPICS.findIndex(item => item.id === currentId);
      if (idx >= 0 && idx + 1 < TOPICS.length) {
        const nextId = TOPICS[idx + 1].id;
        selectedTopicId = nextId;
        if (inlineQuizTopicId !== null) {
          inlineQuizTopicId = nextId;
        }
        renderCards();
      }
    };

    window.closeQuizPanel = function() {
      if (activeFilter !== "quiz" && inlineQuizTopicId !== null) {
        inlineQuizTopicId = null;
        renderCards();
        return;
      }
      selectedTopicId = null;
      inlineQuizTopicId = null;
      renderCards();
    };

    window.selectSlice = function(id) {
      if (activeFilter === "time") return;
      inlineQuizTopicId = null;
      selectedTopicId = (selectedTopicId === id) ? null : id;
      renderCards();
    };

    let cardMouseRaf = 0;
    let pendingCardMouse = null;
    window.handleCardMouse = function(e, card) {
      pendingCardMouse = { card, x: e.clientX, y: e.clientY };
      if (cardMouseRaf) return;
      cardMouseRaf = requestAnimationFrame(() => {
        cardMouseRaf = 0;
        if (!pendingCardMouse) return;
        const { card: targetCard, x, y } = pendingCardMouse;
        pendingCardMouse = null;
        const rect = targetCard.getBoundingClientRect();
        targetCard.style.setProperty("--mx", (x - rect.left) + "px");
        targetCard.style.setProperty("--my", (y - rect.top) + "px");
      });
    };

    window.toggleTopic = function(id) {
      const idx = state.done.indexOf(id);
      if (idx > -1) {
        state.done.splice(idx, 1);
      } else {
        state.done.push(id);
        const topic = TOPICS.find(item => item.id === id);
        showToast(t("toastDone")(currentLang === "en" ? topic.enTopic : topic.faTitle));
      }
      saveState();
      updateProgressHUD();
      renderCards();
    };

    window.copyTopic = function(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(t("toastCopied"));
        }).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    };

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(t("toastCopied"));
    }

    window.toggleNote = function(id) {
      const drawer = document.getElementById(`note-drawer-${id}`);
      if (drawer) {
        drawer.classList.toggle("open");
        if (drawer.classList.contains("open")) {
          drawer.querySelector("textarea").focus();
        }
      }
    };

    window.saveNote = function(id, value) {
      state.notes[id] = value;
      saveState();
      const btn = document.getElementById(`note-btn-${id}`);
      if (btn) {
        const hasNote = value.trim().length > 0;
        if (btn.classList.contains("has-note") !== hasNote) {
          btn.classList.toggle("has-note", hasNote);
          btn.lastChild.textContent = " " + (hasNote ? t("viewNote") : t("addNote"));
        }
      }
    };

    window.setStudyTime = function(id, key) {
      if (!state.studyTimes) state.studyTimes = {};
      if (state.studyTimes[id] === key) {
        delete state.studyTimes[id];
      } else {
        state.studyTimes[id] = key;
      }
      saveState();
      updateProgressHUD();
      if (activeFilter === "time") {
        renderCards();
        return;
      }
      const container = document.getElementById(`study-time-${id}`);
      if (container) {
        container.querySelectorAll(".study-time-btn").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.time === state.studyTimes[id]);
        });
      }
    };

    roadmapGrid.addEventListener("keydown", event => {
      const slice = event.target.closest('.wheel-slice[role="button"]');
      if (!slice || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      const id = Number(slice.dataset.id);
      window.selectSlice(id);
      roadmapGrid.querySelector(`.wheel-slice[data-id="${id}"]`).focus();
    });

    // Update only transient UI state. Selecting a panel never writes study progress.
    function setRoadmapPanel(filter, topicId, inlineQuizId) {
      activeFilter = filter;
      selectedTopicId = topicId;
      inlineQuizTopicId = inlineQuizId;
      filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
      renderCards();
    }

    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.filter;
        setRoadmapPanel(next, next === activeFilter ? selectedTopicId : null,
          next === activeFilter && next !== "quiz" ? inlineQuizTopicId : null);
      });
    });

    // Reset Progress
    resetBtn.addEventListener("click", () => {
      if (state.done.length === 0) {
        showToast(t("toastNoDone"));
        return;
      }
      if (confirm(t("confirmReset"))) {
        state.done = [];
        saveState();
        updateProgressHUD();
        renderCards();
        showToast(t("toastReset"));
        productTourGuide.afterReset();
      }
    });

    // Interactive Network Mesh Background
    let activeThemeAccentRgb = "0, 245, 255";
    function syncThemeAccentRgb() {
      const rgb = getComputedStyle(document.body).getPropertyValue("--theme-accent-rgb").trim();
      if (rgb) activeThemeAccentRgb = rgb;
    }

    (function initNetworkCanvas() {
      const canvas = document.getElementById("netCanvas");
      const ctx = canvas && canvas.getContext("2d");
      if (!ctx) return; // The background is optional; navigation must still initialize.
      let w, h, nodes = [];
      let rafId = 0;
      let resizeTimer = 0;
      const mouse = { x: -9999, y: -9999 };
      const palette = ["#00f5ff", "#6366f1", "#a855f7", "#ec4899", "#10b981", "#f59e0b"];
      const LINK_DIST = 145;
      const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
      const MOUSE_DIST = 160;
      const MOUSE_DIST_SQ = MOUSE_DIST * MOUSE_DIST;

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        const count = Math.min(54, Math.floor((w * h) / 26000));
        nodes = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: Math.random() * 1.8 + 1,
          color: palette[i % palette.length]
        }));
      }

      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
      });
      window.addEventListener("mousemove", e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      });

      function draw() {
        if (document.hidden) {
          rafId = 0;
          return;
        }
        ctx.clearRect(0, 0, w, h);

        // Update positions and draw links
        ctx.lineWidth = 0.8;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dx = n.x - m.x;
            const dy = n.y - m.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < LINK_DIST_SQ) {
              const dist = Math.sqrt(distSq);
              ctx.beginPath();
              ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / LINK_DIST) * 0.14})`;
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          // Subtle mouse link
          const mdx = n.x - mouse.x;
          const mdy = n.y - mouse.y;
          const mdSq = mdx * mdx + mdy * mdy;
          if (mdSq < MOUSE_DIST_SQ) {
            const md = Math.sqrt(mdSq);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${activeThemeAccentRgb}, ${(1 - md / MOUSE_DIST) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            ctx.lineWidth = 0.8;
          }
        }

        // Draw glowing nodes in a single shadowBlur pass
        ctx.shadowBlur = 10;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.shadowColor = n.color;
          ctx.fill();
        }
        ctx.shadowBlur = 0;

        rafId = requestAnimationFrame(draw);
      }

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !rafId) {
          rafId = requestAnimationFrame(draw);
        }
      });

      resize();
      draw();
    })();

    // Multi-page Router
    const VALID_VIEWS = [
      "home",
      "network", "network-basic", "network-intermediate", "network-advanced",
      "linux", "linux-basic", "linux-intermediate", "linux-advanced"
    ];

    function syncRoadmapChrome() {
      const cfg = ROADMAP_CONFIG[activeRoadmap];
      const {
        backBtn, crumbParent, tabBasic, tabInter, tabAdv,
        heroPill, heroTitle, completeTitle, completeSub, summaryTitle, summaryText
      } = roadmapChromeEls;

      if (backBtn) backBtn.setAttribute("onclick", `navigateTo('${cfg.parentView}')`);
      if (crumbParent) {
        crumbParent.setAttribute("onclick", `navigateTo('${cfg.parentView}')`);
        crumbParent.textContent = t(cfg.parentLabelKey);
      }
      if (tabBasic) tabBasic.setAttribute("onclick", `navigateTo('${cfg.tabViews.basic}')`);
      if (tabInter) tabInter.setAttribute("onclick", `navigateTo('${cfg.tabViews.inter}')`);
      if (tabAdv) tabAdv.setAttribute("onclick", `navigateTo('${cfg.tabViews.adv}')`);
      if (heroPill) heroPill.textContent = t(cfg.heroPillKey);
      if (heroTitle) heroTitle.textContent = t(cfg.heroTitleKey);
      if (completeTitle) completeTitle.textContent = t(cfg.completeTitleKey);
      if (completeSub) completeSub.textContent = t(cfg.completeSubKey);
      if (summaryTitle) summaryTitle.textContent = t(cfg.summaryTitleKey);
      if (summaryText) summaryText.textContent = t(cfg.summaryTextKey);
    }

    function setActiveRoadmap(roadmapKey) {
      if (!ROADMAP_CONFIG[roadmapKey]) return;
      if (activeRoadmap !== roadmapKey) {
        activeRoadmap = roadmapKey;
        TOPICS = ROADMAP_CONFIG[activeRoadmap].topics;
        state = states[activeRoadmap];
        selectedTopicId = null;
        inlineQuizTopicId = null;
        activeFilter = "all";
        filterBtns.forEach(b => {
          b.classList.toggle("active", b.dataset.filter === "all");
        });
      }
      syncRoadmapChrome();
      updateProgressHUD();
      renderCards();
    }

    