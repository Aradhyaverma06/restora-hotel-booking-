import {
  PASSAGES,
  buildTrickyLettersPassage,
  getPassagesByDifficulty
} from "./passages.js";
import {
  computeWpm,
  computeAccuracy,
  rankMistypedLetters,
  getHighlightMetric,
  generateInsight,
  aggregateHistoryStats,
  formatDuration,
  formatClock,
  formatElapsedClock,
  formatAttemptDate
} from "./analytics.js";
import {
  loadAttempts,
  saveAttempt,
  clearAttempts,
  loadSettings,
  saveSettings
} from "./storage.js";
import { renderTrendChart } from "./charts.js";

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    view: "practice", // "practice" | "results" | "progress"
    difficulty: "medium", // "easy" | "medium" | "hard"
    mode: "time", // "time" | "passage"
    duration: 60, // seconds (30 | 60 | 120 | 0 for passage mode)
    isTrickyDrill: false,
    passage: null,
    status: "idle", // "idle" | "running" | "finished"
    typedBuffer: "",
    startTimeMs: 0,
    timerId: null,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    totalErrors: 0,
    currentStreak: 0,
    longestStreak: 0,
    mistypedLetters: {},
    hadErrorAtPos: new Set(),
    charSpans: [],
    attempts: [],
    lastAttempt: null,
    settings: loadSettings(),
    clearConfirmArmed: false,
    audioCtx: null
  };

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const el = {
    navTabs: document.querySelectorAll(".nav-tab"),
    brandLink: document.getElementById("brandLink"),
    progressCountBadge: document.getElementById("progressCountBadge"),
    profileInitial: document.getElementById("profileInitial"),
    profileNameLabel: document.getElementById("profileNameLabel"),
    profileGoalLabel: document.getElementById("profileGoalLabel"),

    practiceView: document.getElementById("practiceView"),
    resultsView: document.getElementById("resultsView"),
    progressView: document.getElementById("progressView"),

    difficultyBtns: document.querySelectorAll("#difficultyGroup .seg-btn"),
    durationBtns: document.querySelectorAll("#durationGroup .seg-btn"),
    passageSelect: document.getElementById("passageSelect"),
    newPassageBtn: document.getElementById("newPassageBtn"),
    trickyDrillBanner: document.getElementById("trickyDrillBanner"),
    trickyBannerText: document.getElementById("trickyBannerText"),
    exitTrickyBtn: document.getElementById("exitTrickyBtn"),
    practiceModeBadge: document.getElementById("practiceModeBadge"),

    timerCard: document.getElementById("timerCard"),
    timerLabel: document.getElementById("timerLabel"),
    liveTimer: document.getElementById("liveTimer"),
    liveWpm: document.getElementById("liveWpm"),
    liveAccuracy: document.getElementById("liveAccuracy"),
    liveStreak: document.getElementById("liveStreak"),

    typingStageCard: document.getElementById("typingStageCard"),
    passageProgressFill: document.getElementById("passageProgressFill"),
    activePassageTitle: document.getElementById("activePassageTitle"),
    passageCharCounter: document.getElementById("passageCharCounter"),
    capsAlert: document.getElementById("capsAlert"),
    passageDisplay: document.getElementById("passageDisplay"),
    inputStatusText: document.getElementById("inputStatusText"),
    typingInput: document.getElementById("typingInput"),
    restartBtn: document.getElementById("restartBtn"),

    resultsEmptyState: document.getElementById("resultsEmptyState"),
    resultsContent: document.getElementById("resultsContent"),
    resultsBadge: document.getElementById("resultsBadge"),
    resultsSubtitle: document.getElementById("resultsSubtitle"),
    cardWpm: document.getElementById("cardWpm"),
    cardAccuracy: document.getElementById("cardAccuracy"),
    cardStreak: document.getElementById("cardStreak"),
    resWpm: document.getElementById("resWpm"),
    resAccuracy: document.getElementById("resAccuracy"),
    resStreak: document.getElementById("resStreak"),
    resInsight: document.getElementById("resInsight"),
    resErrors: document.getElementById("resErrors"),
    resTime: document.getElementById("resTime"),
    resCharsSummary: document.getElementById("resCharsSummary"),
    resLettersList: document.getElementById("resLettersList"),
    practiceTrickyBtn: document.getElementById("practiceTrickyBtn"),
    tryAnotherBtn: document.getElementById("tryAnotherBtn"),
    reviewPassageBtn: document.getElementById("reviewPassageBtn"),
    viewProgressBtn: document.getElementById("viewProgressBtn"),

    progressEmptyState: document.getElementById("progressEmptyState"),
    progressContent: document.getElementById("progressContent"),
    progAvgWpm: document.getElementById("progAvgWpm"),
    progBestWpm: document.getElementById("progBestWpm"),
    progAvgAcc: document.getElementById("progAvgAcc"),
    progBestStreak: document.getElementById("progBestStreak"),
    progTotalAttempts: document.getElementById("progTotalAttempts"),
    wpmChartContainer: document.getElementById("wpmChartContainer"),
    accChartContainer: document.getElementById("accChartContainer"),
    progLettersList: document.getElementById("progLettersList"),
    progPracticeTrickyBtn: document.getElementById("progPracticeTrickyBtn"),
    recentAttemptsBody: document.getElementById("recentAttemptsBody"),

    settingsModal: document.getElementById("settingsModal"),
    openSettingsBtn: document.getElementById("openSettingsBtn"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    cancelSettingsBtn: document.getElementById("cancelSettingsBtn"),
    settingsForm: document.getElementById("settingsForm"),
    settingName: document.getElementById("settingName"),
    settingGoal: document.getElementById("settingGoal"),
    settingFont: document.getElementById("settingFont"),
    settingSmoothCaret: document.getElementById("settingSmoothCaret"),
    settingKeySound: document.getElementById("settingKeySound"),
    clearHistoryBtn: document.getElementById("clearHistoryBtn"),

    reviewModal: document.getElementById("reviewModal"),
    closeReviewBtn: document.getElementById("closeReviewBtn"),
    reviewDoneBtn: document.getElementById("reviewDoneBtn"),
    reviewPassageBox: document.getElementById("reviewPassageBox"),

    toastRegion: document.getElementById("toastRegion")
  };

  // --------------------------------------------------------------------------
  // Initialization
  // --------------------------------------------------------------------------
  function init() {
    state.attempts = loadAttempts();
    if (state.attempts.length > 0) {
      state.lastAttempt = state.attempts[state.attempts.length - 1];
    }

    applySettingsToUI();
    populatePassageSelect();
    loadPassage(getPassagesByDifficulty(state.difficulty)[0]);
    updateProgressBadge();
    bindEvents();
  }

  // --------------------------------------------------------------------------
  // Audio Feedback (Optional, subtle synthesized click)
  // --------------------------------------------------------------------------
  function playKeyTick(isError) {
    if (!state.settings.keySound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!state.audioCtx) state.audioCtx = new AudioContext();
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
      const now = state.audioCtx.currentTime;
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = isError ? "triangle" : "sine";
      osc.frequency.setValueAtTime(isError ? 190 : 480, now);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.048);
    } catch {
      // Ignore audio errors
    }
  }

  // --------------------------------------------------------------------------
  // Toasts & Navigation
  // --------------------------------------------------------------------------
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2400);
  }

  function switchView(viewName) {
    if (state.view === "practice" && state.status === "running" && viewName !== "practice") {
      // Pause/stop active timer cleanly if user leaves mid-run without finishing
      stopTimer();
      state.status = "idle";
      resetTypingProgressOnly();
      showToast("Active test reset because you switched tabs.");
    }

    state.view = viewName;

    const views = {
      practice: el.practiceView,
      results: el.resultsView,
      progress: el.progressView
    };

    Object.entries(views).forEach(([key, section]) => {
      const isTarget = key === viewName;
      section.classList.toggle("hidden", !isTarget);
      section.classList.toggle("active", isTarget);
    });

    el.navTabs.forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle("active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (viewName === "results") {
      renderResultsView();
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } else if (viewName === "progress") {
      renderProgressView();
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } else if (viewName === "practice") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      window.requestAnimationFrame(() => el.typingInput.focus({ preventScroll: true }));
    }
  }

  function updateProgressBadge() {
    const count = state.attempts.length;
    el.progressCountBadge.textContent = String(count);
    el.progressCountBadge.classList.toggle("hidden", count === 0);
  }

  // --------------------------------------------------------------------------
  // Passages & Test Setup
  // --------------------------------------------------------------------------
  function populatePassageSelect() {
    const list = getPassagesByDifficulty(state.difficulty);
    el.passageSelect.innerHTML = "";
    list.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.title;
      el.passageSelect.appendChild(opt);
    });
  }

  function loadPassage(passageObj) {
    stopTimer();
    state.passage = passageObj;
    renderPassageCharacters();
    resetTypingProgressOnly();

    el.activePassageTitle.textContent = passageObj.title;
    el.trickyDrillBanner.classList.toggle("hidden", !state.isTrickyDrill);
    el.practiceModeBadge.textContent = state.isTrickyDrill
      ? "Focused Tricky-Letter Drill"
      : `${capitalize(state.difficulty)} Difficulty`;

    if (!state.isTrickyDrill && el.passageSelect.querySelector(`option[value="${passageObj.id}"]`)) {
      el.passageSelect.value = passageObj.id;
    }

    updateLiveTelemetry(0);
  }

  function resetTypingProgressOnly() {
    state.status = "idle";
    state.typedBuffer = "";
    state.startTimeMs = 0;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.totalErrors = 0;
    state.currentStreak = 0;
    state.longestStreak = 0;
    state.mistypedLetters = {};
    state.hadErrorAtPos = new Set();

    el.typingInput.value = "";
    el.typingInput.disabled = false;
    el.timerCard.classList.remove("is-running");
    el.inputStatusText.textContent = "Click here or start typing to begin timer";
    el.passageProgressFill.style.width = "0%";
    refreshCharacterStates();
    updateLiveTelemetry(0);
  }

  function renderPassageCharacters() {
    const text = state.passage.text;
    el.passageDisplay.innerHTML = "";
    state.charSpans = new Array(text.length);

    // Group characters into word spans so line breaks never split inside words
    let wordEl = document.createElement("span");
    wordEl.className = "word-unit";

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const span = document.createElement("span");
      span.className = "char-unit is-untyped";
      span.textContent = ch;
      span.dataset.index = String(i);
      state.charSpans[i] = span;

      if (ch === " ") {
        el.passageDisplay.appendChild(wordEl);
        el.passageDisplay.appendChild(span);
        wordEl = document.createElement("span");
        wordEl.className = "word-unit";
      } else {
        wordEl.appendChild(span);
      }
    }

    if (wordEl.childNodes.length > 0) {
      el.passageDisplay.appendChild(wordEl);
    }

    refreshCharacterStates();
  }

  function refreshCharacterStates() {
    if (!state.passage || !state.charSpans.length) return;
    const text = state.passage.text;
    const typed = state.typedBuffer;
    const cursorPos = typed.length;

    for (let i = 0; i < text.length; i++) {
      const span = state.charSpans[i];
      if (!span) continue;
      const expected = text[i];

      span.classList.remove("is-correct", "is-incorrect", "is-current", "is-untyped");

      if (i < cursorPos) {
        const actual = typed[i];
        if (actual === expected) {
          span.classList.add("is-correct");
          span.textContent = expected;
        } else {
          span.classList.add("is-incorrect");
          // Make mistyped spaces visibly clear without relying on color alone
          span.textContent = expected === " " ? "·" : expected;
        }
      } else if (i === cursorPos) {
        span.classList.add("is-current");
        span.textContent = expected;
      } else {
        span.classList.add("is-untyped");
        span.textContent = expected;
      }
    }

    el.passageCharCounter.textContent = `${cursorPos} / ${text.length} chars`;
    const pct = text.length > 0 ? Math.min(100, (cursorPos / text.length) * 100) : 0;
    el.passageProgressFill.style.width = `${pct.toFixed(1)}%`;
  }

  function pickNextPassage(excludeCurrent = true) {
    const list = getPassagesByDifficulty(state.difficulty);
    if (list.length === 0) return;
    let candidates = list;
    if (excludeCurrent && state.passage && list.length > 1) {
      candidates = list.filter((p) => p.id !== state.passage.id);
    }
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    state.isTrickyDrill = false;
    loadPassage(next);
  }

  // --------------------------------------------------------------------------
  // Typing Engine & Timer
  // --------------------------------------------------------------------------
  function startAttempt() {
    if (state.status === "running") return;
    state.status = "running";
    state.startTimeMs = performance.now();
    el.timerCard.classList.add("is-running");
    el.inputStatusText.textContent = "Typing active — Backspace to correct mistakes";

    state.timerId = window.setInterval(() => {
      const elapsedMs = performance.now() - state.startTimeMs;
      if (state.mode === "time" && state.duration > 0) {
        const remainingMs = state.duration * 1000 - elapsedMs;
        if (remainingMs <= 0) {
          finishAttempt(state.duration * 1000);
          return;
        }
      }
      updateLiveTelemetry(elapsedMs);
    }, 100);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function countNetCorrectChars() {
    if (!state.passage) return 0;
    const text = state.passage.text;
    let count = 0;
    for (let i = 0; i < state.typedBuffer.length; i++) {
      if (state.typedBuffer[i] === text[i]) count++;
    }
    return count;
  }

  function updateLiveTelemetry(elapsedMs) {
    if (state.mode === "time" && state.duration > 0) {
      el.timerLabel.textContent = "Time Left";
      const remaining = state.status === "running"
        ? Math.max(0, state.duration * 1000 - elapsedMs)
        : state.duration * 1000;
      el.liveTimer.textContent = formatClock(remaining);
    } else {
      el.timerLabel.textContent = "Elapsed";
      el.liveTimer.textContent = formatElapsedClock(elapsedMs);
    }

    const netCorrect = countNetCorrectChars();
    const wpm = state.status === "idle" ? 0 : computeWpm(netCorrect, elapsedMs);
    const acc = computeAccuracy(
      state.correctKeystrokes,
      state.totalKeystrokes,
      state.totalKeystrokes === 0
    );

    el.liveWpm.textContent = String(wpm);
    el.liveAccuracy.textContent = `${acc}%`;
    el.liveStreak.textContent = String(state.currentStreak);
  }

  function handleTypingInput() {
    if (state.status === "finished" || !state.passage) return;

    const maxLen = state.passage.text.length;
    let nextVal = el.typingInput.value;

    // Prevent typing beyond the passage
    if (nextVal.length > maxLen) {
      nextVal = nextVal.slice(0, maxLen);
      el.typingInput.value = nextVal;
    }

    const prevLen = state.typedBuffer.length;

    if (nextVal.length > prevLen) {
      if (state.status === "idle") {
        startAttempt();
      }

      for (let i = prevLen; i < nextVal.length; i++) {
        const typedChar = nextVal[i];
        const expectedChar = state.passage.text[i];

        state.totalKeystrokes += 1;

        if (typedChar === expectedChar) {
          state.correctKeystrokes += 1;
          state.currentStreak += 1;
          if (state.currentStreak > state.longestStreak) {
            state.longestStreak = state.currentStreak;
          }
          playKeyTick(false);
        } else {
          state.totalErrors += 1;
          state.currentStreak = 0;
          state.hadErrorAtPos.add(i);
          if (/^[a-z]$/i.test(expectedChar)) {
            const key = expectedChar.toLowerCase();
            state.mistypedLetters[key] = (state.mistypedLetters[key] || 0) + 1;
          }
          playKeyTick(true);
        }
      }
    }

    state.typedBuffer = nextVal;
    refreshCharacterStates();

    const elapsedMs = state.status === "running" ? performance.now() - state.startTimeMs : 0;
    updateLiveTelemetry(elapsedMs);

    // Finish automatically when the full passage has been typed
    if (state.typedBuffer.length >= maxLen) {
      finishAttempt(Math.max(elapsedMs, 250));
    }
  }

  function finishAttempt(forcedElapsedMs) {
    if (state.status === "finished") return;
    stopTimer();
    state.status = "finished";
    el.typingInput.disabled = true;
    el.timerCard.classList.remove("is-running");

    const elapsedMs = Number.isFinite(forcedElapsedMs)
      ? forcedElapsedMs
      : Math.max(250, performance.now() - state.startTimeMs);

    const netCorrectChars = countNetCorrectChars();
    const wpm = computeWpm(netCorrectChars, elapsedMs);
    const accuracy = computeAccuracy(
      state.correctKeystrokes,
      state.totalKeystrokes,
      false
    );

    const attempt = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      passageId: state.passage.id,
      passageTitle: state.passage.title,
      passageText: state.passage.text,
      finalTypedText: state.typedBuffer,
      correctedIndices: [...state.hadErrorAtPos],
      difficulty: state.isTrickyDrill ? "tricky" : state.difficulty,
      mode: state.mode,
      durationTarget: state.duration,
      elapsedSeconds: Math.max(1, Math.round(elapsedMs / 1000)),
      wpm,
      accuracy,
      longestStreak: state.longestStreak,
      totalErrors: state.totalErrors,
      correctChars: netCorrectChars,
      totalTypedChars: state.totalKeystrokes,
      mistypedLetters: { ...state.mistypedLetters }
    };

    const previousAttempts = [...state.attempts];
    state.attempts = saveAttempt(attempt);
    state.lastAttempt = attempt;
    state.lastAttempt._isNewBestWpm =
      previousAttempts.length > 0 &&
      attempt.wpm > previousAttempts.reduce((m, a) => Math.max(m, a.wpm || 0), 0);

    updateProgressBadge();

    // Subtle celebration pulse before transitioning to Results
    el.typingStageCard.classList.add("is-complete-flash");
    window.setTimeout(() => {
      el.typingStageCard.classList.remove("is-complete-flash");
      switchView("results");
    }, 320);
  }

  // --------------------------------------------------------------------------
  // Results View Rendering
  // --------------------------------------------------------------------------
  function renderResultsView() {
    const attempt = state.lastAttempt;
    if (!attempt) {
      el.resultsEmptyState.classList.remove("hidden");
      el.resultsContent.classList.add("hidden");
      return;
    }

    el.resultsEmptyState.classList.add("hidden");
    el.resultsContent.classList.remove("hidden");

    const modeDesc = attempt.mode === "time"
      ? `${attempt.durationTarget}s timed round`
      : "Full passage completion";

    el.resultsBadge.textContent = attempt._isNewBestWpm
      ? "New Personal Best WPM!"
      : "Attempt Complete";
    el.resultsSubtitle.textContent = `${capitalize(attempt.difficulty)} difficulty • ${modeDesc} • ${attempt.passageTitle}`;

    el.resWpm.textContent = String(attempt.wpm);
    el.resAccuracy.textContent = `${attempt.accuracy}%`;
    el.resStreak.textContent = String(attempt.longestStreak);
    el.resErrors.textContent = String(attempt.totalErrors);
    el.resTime.textContent = formatDuration(attempt.elapsedSeconds);
    el.resCharsSummary.textContent = `${attempt.correctChars} net correct • ${attempt.totalTypedChars} keystrokes`;

    el.resInsight.textContent = generateInsight(attempt);

    // Highlight strongest metric card with the crimson/pink gradient treatment
    const previous = state.attempts.filter((a) => a.id !== attempt.id);
    const featured = getHighlightMetric(attempt, previous);

    [el.cardWpm, el.cardAccuracy, el.cardStreak].forEach((card) => {
      const isHero = card.dataset.metric === featured;
      card.classList.toggle("is-featured", isHero);
      const ribbon = card.querySelector(".metric-card-ribbon");
      if (ribbon) ribbon.classList.toggle("hidden", !isHero);
    });

    renderRankedLetters(el.resLettersList, rankMistypedLetters(attempt.mistypedLetters), true);
  }

  function renderRankedLetters(container, rankedList, isSingleAttempt) {
    if (!rankedList.length) {
      container.innerHTML = `
        <div class="letters-zero-state">
          ${isSingleAttempt
            ? "Zero alphabetic letter errors in this attempt — clean keystroke precision!"
            : "No mistyped alphabetic letters logged yet across your attempts."}
        </div>
      `;
      return;
    }

    const maxCount = rankedList[0].count || 1;
    container.innerHTML = rankedList
      .slice(0, 10)
      .map((item) => {
        const pct = Math.max(12, Math.round((item.count / maxCount) * 100));
        const label = item.count === 1 ? "1 miss" : `${item.count} misses`;
        return `
          <div class="letter-rank-item">
            <div class="letter-rank-top">
              <span class="letter-keycap">${item.letter}</span>
              <span class="letter-miss-count">${label}</span>
            </div>
            <div class="letter-bar-track" aria-hidden="true">
              <div class="letter-bar-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Progress View Rendering
  // --------------------------------------------------------------------------
  function renderProgressView() {
    if (!state.attempts.length) {
      el.progressEmptyState.classList.remove("hidden");
      el.progressContent.classList.add("hidden");
      return;
    }

    el.progressEmptyState.classList.add("hidden");
    el.progressContent.classList.remove("hidden");

    const stats = aggregateHistoryStats(state.attempts);
    el.progAvgWpm.textContent = String(stats.avgWpm);
    el.progBestWpm.textContent = `Best: ${stats.bestWpm} WPM`;
    el.progAvgAcc.textContent = `${stats.avgAccuracy}%`;
    el.progBestStreak.textContent = `Best Streak: ${stats.bestStreak} chars`;
    el.progTotalAttempts.textContent = String(stats.totalAttempts);

    renderTrendChart(el.wpmChartContainer, state.attempts, {
      metric: "wpm",
      accentColor: "#F51D3D",
      gradientId: "gradWpmCrimson",
      unit: " WPM",
      goalValue: state.settings.targetWpm
    });

    renderTrendChart(el.accChartContainer, state.attempts, {
      metric: "accuracy",
      accentColor: "#59D6A5",
      gradientId: "gradAccMint",
      unit: "%"
    });

    renderRankedLetters(el.progLettersList, stats.topMistypedLetters, false);

    // Recent attempts table (newest first)
    const recent = [...state.attempts].reverse().slice(0, 15);
    el.recentAttemptsBody.innerHTML = recent
      .map((a) => {
        const modeTag = a.mode === "time" ? `${a.durationTarget}s` : "Passage";
        return `
          <tr>
            <td>${escapeHtml(formatAttemptDate(a.createdAt))}</td>
            <td>
              <span class="table-passage-title">${escapeHtml(a.passageTitle || "Practice Passage")}</span>
              <span class="table-passage-meta">${escapeHtml(a.difficulty)} • ${escapeHtml(modeTag)}</span>
            </td>
            <td><span class="table-wpm-badge">${a.wpm}</span></td>
            <td>${a.accuracy}%</td>
            <td>${a.longestStreak}</td>
          </tr>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Tricky-Letter Practice & Passage Review
  // --------------------------------------------------------------------------
  function launchTrickyLettersDrill(letters) {
    const drill = buildTrickyLettersPassage(letters);
    state.isTrickyDrill = true;
    el.trickyBannerText.textContent = `Focused drill: ${drill.targetLetters.map((l) => l.toUpperCase()).join(", ")}`;
    loadPassage(drill);
    switchView("practice");
    showToast(`Loaded drill for tricky letters: ${drill.targetLetters.map((l) => l.toUpperCase()).join(", ")}`);
  }

  function openPassageReview() {
    const attempt = state.lastAttempt;
    if (!attempt || !attempt.passageText) return;

    const text = attempt.passageText;
    const typed = attempt.finalTypedText || "";
    const hadErrSet = new Set(attempt.correctedIndices || []);

    el.reviewPassageBox.innerHTML = "";
    el.reviewPassageBox.className = `review-passage-box ${
      state.settings.passageFont === "sans" ? "font-sans" : "font-mono"
    }`;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < text.length; i++) {
      const expected = text[i];
      const span = document.createElement("span");
      span.className = "rev-char";

      if (i >= typed.length) {
        span.classList.add("is-untyped");
        span.textContent = expected;
      } else if (typed[i] === expected) {
        if (hadErrSet.has(i)) {
          span.classList.add("is-corrected");
          span.title = `Fixed with Backspace (expected '${expected}')`;
        } else {
          span.classList.add("is-correct");
        }
        span.textContent = expected;
      } else {
        span.classList.add("is-incorrect");
        span.textContent = expected === " " ? "·" : expected;
        span.title = `Typed '${typed[i]}' instead of '${expected}'`;
      }

      frag.appendChild(span);
    }

    el.reviewPassageBox.appendChild(frag);
    el.reviewModal.classList.remove("hidden");
    el.closeReviewBtn.focus();
  }

  // --------------------------------------------------------------------------
  // Settings & Profile Modal
  // --------------------------------------------------------------------------
  function applySettingsToUI() {
    const s = state.settings;
    const displayName = (s.learnerName || "Student").trim() || "Student";
    el.profileNameLabel.textContent = displayName;
    el.profileInitial.textContent = displayName.charAt(0).toUpperCase();
    el.profileGoalLabel.textContent = `Goal ${s.targetWpm} WPM`;

    el.passageDisplay.classList.toggle("font-sans", s.passageFont === "sans");
    el.passageDisplay.classList.toggle("font-mono", s.passageFont !== "sans");
    document.body.classList.toggle("no-smooth-caret", !s.smoothCaret);
  }

  function openSettingsModal() {
    const s = state.settings;
    el.settingName.value = s.learnerName;
    el.settingGoal.value = String(s.targetWpm);
    el.settingFont.value = s.passageFont;
    el.settingSmoothCaret.checked = Boolean(s.smoothCaret);
    el.settingKeySound.checked = Boolean(s.keySound);

    state.clearConfirmArmed = false;
    el.clearHistoryBtn.textContent = "Clear History";
    el.settingsModal.classList.remove("hidden");
    el.settingName.focus();
  }

  function closeSettingsModal() {
    el.settingsModal.classList.add("hidden");
    state.clearConfirmArmed = false;
    el.clearHistoryBtn.textContent = "Clear History";
    el.openSettingsBtn.focus();
  }

  function closeReviewModal() {
    el.reviewModal.classList.add("hidden");
    if (state.view === "results") {
      el.reviewPassageBtn.focus();
    }
  }

  // --------------------------------------------------------------------------
  // Event Binding
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Top navigation
    el.navTabs.forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    el.brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("practice");
    });

    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });

    // Difficulty controls
    el.difficultyBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const diff = btn.dataset.difficulty;
        if (!PASSAGES[diff]) return;
        state.difficulty = diff;
        state.isTrickyDrill = false;

        el.difficultyBtns.forEach((b) => b.classList.toggle("active", b === btn));
        populatePassageSelect();
        loadPassage(getPassagesByDifficulty(diff)[0]);
        showToast(`Difficulty set to ${capitalize(diff)}.`);
        el.typingInput.focus();
      });
    });

    // Duration / Mode controls
    el.durationBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;
        const dur = Number(btn.dataset.duration) || 0;
        state.mode = mode;
        state.duration = dur;

        el.durationBtns.forEach((b) => b.classList.toggle("active", b === btn));
        stopTimer();
        resetTypingProgressOnly();
        showToast(mode === "time" ? `Timer set to ${dur}s.` : "Mode set to complete passage.");
        el.typingInput.focus();
      });
    });

    // Passage selector & New passage
    el.passageSelect.addEventListener("change", () => {
      const selected = getPassagesByDifficulty(state.difficulty).find(
        (p) => p.id === el.passageSelect.value
      );
      if (selected) {
        state.isTrickyDrill = false;
        loadPassage(selected);
        showToast(`Loaded "${selected.title}".`);
        el.typingInput.focus();
      }
    });

    el.newPassageBtn.addEventListener("click", () => {
      pickNextPassage(true);
      showToast(`Loaded "${state.passage.title}".`);
      el.typingInput.focus();
    });

    el.exitTrickyBtn.addEventListener("click", () => {
      state.isTrickyDrill = false;
      loadPassage(getPassagesByDifficulty(state.difficulty)[0]);
      showToast("Returned to standard passages.");
      el.typingInput.focus();
    });

    // Typing Stage Focus & Input
    el.typingStageCard.addEventListener("click", (e) => {
      if (e.target.closest("button") || e.target.closest("select")) return;
      el.typingInput.focus();
    });

    el.typingInput.addEventListener("focus", () => {
      el.typingStageCard.classList.add("is-focused");
      const end = el.typingInput.value.length;
      el.typingInput.setSelectionRange(end, end);
    });

    el.typingInput.addEventListener("blur", () => {
      el.typingStageCard.classList.remove("is-focused");
    });

    // Keep caret pinned to the end so Backspace & typing always track the passage cursor
    const pinCaretToEnd = () => {
      const end = el.typingInput.value.length;
      if (el.typingInput.selectionStart !== end || el.typingInput.selectionEnd !== end) {
        el.typingInput.setSelectionRange(end, end);
      }
    };
    el.typingInput.addEventListener("click", pinCaretToEnd);
    el.typingInput.addEventListener("select", pinCaretToEnd);
    el.typingInput.addEventListener("keydown", (e) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        pinCaretToEnd();
      }
    });

    el.typingInput.addEventListener("input", handleTypingInput);

    el.typingInput.addEventListener("paste", (e) => {
      e.preventDefault();
      showToast("Paste is disabled during typing tests.");
    });

    // Caps Lock detection
    const checkCaps = (e) => {
      if (typeof e.getModifierState === "function") {
        el.capsAlert.classList.toggle("hidden", !e.getModifierState("CapsLock"));
      }
    };
    window.addEventListener("keydown", checkCaps);
    window.addEventListener("keyup", checkCaps);

    // Restart button & Esc shortcut
    el.restartBtn.addEventListener("click", () => {
      stopTimer();
      resetTypingProgressOnly();
      showToast("Test restarted.");
      el.typingInput.focus();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.settingsModal.classList.contains("hidden")) {
          closeSettingsModal();
          return;
        }
        if (!el.reviewModal.classList.contains("hidden")) {
          closeReviewModal();
          return;
        }
        if (state.view === "practice") {
          stopTimer();
          resetTypingProgressOnly();
          showToast("Test restarted.");
          el.typingInput.focus();
        }
      }
    });

    // Results Actions
    el.practiceTrickyBtn.addEventListener("click", () => {
      const attempt = state.lastAttempt;
      let ranked = attempt ? rankMistypedLetters(attempt.mistypedLetters) : [];
      if (!ranked.length) {
        ranked = aggregateHistoryStats(state.attempts).topMistypedLetters;
      }
      launchTrickyLettersDrill(ranked.map((r) => r.letter));
    });

    el.tryAnotherBtn.addEventListener("click", () => {
      pickNextPassage(true);
      switchView("practice");
      showToast(`Ready: "${state.passage.title}".`);
    });

    el.reviewPassageBtn.addEventListener("click", openPassageReview);
    el.viewProgressBtn.addEventListener("click", () => switchView("progress"));

    // Progress Actions
    el.progPracticeTrickyBtn.addEventListener("click", () => {
      const ranked = aggregateHistoryStats(state.attempts).topMistypedLetters;
      launchTrickyLettersDrill(ranked.map((r) => r.letter));
    });

    // Settings Modal Events
    el.openSettingsBtn.addEventListener("click", openSettingsModal);
    el.closeSettingsBtn.addEventListener("click", closeSettingsModal);
    el.cancelSettingsBtn.addEventListener("click", closeSettingsModal);

    el.settingsModal.addEventListener("click", (e) => {
      if (e.target === el.settingsModal) closeSettingsModal();
    });

    el.settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.settings = {
        ...state.settings,
        learnerName: el.settingName.value.trim() || "Student",
        targetWpm: Math.max(20, Math.min(200, Number(el.settingGoal.value) || 65)),
        passageFont: el.settingFont.value === "sans" ? "sans" : "mono",
        smoothCaret: el.settingSmoothCaret.checked,
        keySound: el.settingKeySound.checked
      };
      saveSettings(state.settings);
      applySettingsToUI();
      if (state.view === "progress") renderProgressView();
      closeSettingsModal();
      showToast("Settings saved.");
    });

    el.clearHistoryBtn.addEventListener("click", () => {
      if (!state.clearConfirmArmed) {
        state.clearConfirmArmed = true;
        el.clearHistoryBtn.textContent = "Click again to confirm";
        return;
      }
      state.attempts = clearAttempts();
      state.lastAttempt = null;
      updateProgressBadge();
      closeSettingsModal();
      if (state.view === "results") renderResultsView();
      if (state.view === "progress") renderProgressView();
      showToast("Saved progress cleared.");
    });

    // Review Modal Events
    el.closeReviewBtn.addEventListener("click", closeReviewModal);
    el.reviewDoneBtn.addEventListener("click", closeReviewModal);
    el.reviewModal.addEventListener("click", (e) => {
      if (e.target === el.reviewModal) closeReviewModal();
    });
  }

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  init();
})();
