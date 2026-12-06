/* ==========================================================================
   keypulse — Typing Speed Engine & Live Color Theme Studio
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Curated Color Themes & Accent Swatches
  // ------------------------------------------------------------------------
  const THEMES = [
    {
      id: "obsidian-amber",
      name: "Obsidian Amber",
      kind: "dark",
      colors: {
        bg: "#0e1015",
        surface: "#171b24",
        text: "#eef2f7",
        muted: "#566074",
        accent: "#f59e0b",
        error: "#ef4444",
      },
    },
    {
      id: "nordic-frost",
      name: "Nordic Frost",
      kind: "dark",
      colors: {
        bg: "#151a23",
        surface: "#1e2532",
        text: "#e5edf8",
        muted: "#5c6c84",
        accent: "#38bdf8",
        error: "#fb7185",
      },
    },
    {
      id: "matcha-botanical",
      name: "Matcha Botanical",
      kind: "dark",
      colors: {
        bg: "#121814",
        surface: "#1a231d",
        text: "#ebf5ee",
        muted: "#566b5d",
        accent: "#84cc16",
        error: "#f87171",
      },
    },
    {
      id: "cyber-violet",
      name: "Cyber Violet",
      kind: "dark",
      colors: {
        bg: "#0f0b18",
        surface: "#191328",
        text: "#f3ecff",
        muted: "#6b5d88",
        accent: "#c084fc",
        error: "#fb7185",
      },
    },
    {
      id: "rose-quartz",
      name: "Rose Quartz",
      kind: "dark",
      colors: {
        bg: "#181216",
        surface: "#231a20",
        text: "#fcf1f6",
        muted: "#7c6170",
        accent: "#fb7185",
        error: "#f97316",
      },
    },
    {
      id: "espresso-cream",
      name: "Espresso Cream",
      kind: "dark",
      colors: {
        bg: "#191310",
        surface: "#251c17",
        text: "#f5ebe0",
        muted: "#7a665a",
        accent: "#e0a96d",
        error: "#e05a47",
      },
    },
    {
      id: "solarized-paper",
      name: "Solarized Paper",
      kind: "light",
      colors: {
        bg: "#faf4e4",
        surface: "#f1e8d0",
        text: "#1f2937",
        muted: "#8c826b",
        accent: "#d97706",
        error: "#dc2626",
      },
    },
    {
      id: "minimal-daylight",
      name: "Minimal Daylight",
      kind: "light",
      colors: {
        bg: "#f4f7fb",
        surface: "#ffffff",
        text: "#0f172a",
        muted: "#94a3b8",
        accent: "#2563eb",
        error: "#e11d48",
      },
    },
  ];

  const ACCENT_SWATCHES = [
    "#f59e0b", "#38bdf8", "#84cc16", "#c084fc", "#fb7185",
    "#10b981", "#f97316", "#6366f1", "#ec4899", "#14b8a6",
  ];

  // ------------------------------------------------------------------------
  // 2. Word Bank & Curated Quotes
  // ------------------------------------------------------------------------
  const COMMON_WORDS = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "it", "for",
    "not", "on", "with", "he", "as", "you", "do", "at", "this", "but", "his",
    "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my",
    "one", "all", "would", "there", "their", "what", "so", "up", "out", "if",
    "about", "who", "get", "which", "go", "me", "when", "make", "can", "like",
    "time", "no", "just", "him", "know", "take", "people", "into", "year",
    "your", "good", "some", "could", "them", "see", "other", "than", "then",
    "now", "look", "only", "come", "its", "over", "think", "also", "back",
    "after", "use", "two", "how", "our", "work", "first", "well", "way",
    "even", "new", "want", "because", "any", "these", "give", "day", "most",
    "us", "find", "here", "thing", "many", "tell", "very", "call", "try",
    "ask", "need", "feel", "become", "leave", "put", "mean", "keep", "let",
    "begin", "seem", "help", "talk", "turn", "start", "might", "show", "hear",
    "play", "run", "move", "live", "believe", "hold", "bring", "happen",
    "write", "provide", "sit", "stand", "lose", "pay", "meet", "include",
    "continue", "set", "learn", "change", "lead", "understand", "watch",
    "follow", "stop", "create", "speak", "read", "allow", "add", "spend",
    "grow", "open", "walk", "win", "offer", "remember", "love", "consider",
    "appear", "buy", "wait", "serve", "send", "expect", "build", "stay",
    "fall", "cut", "reach", "remain", "suggest", "raise", "pass", "sell",
    "require", "report", "decide", "pull", "clean", "focus", "flow", "craft",
    "spark", "speed", "pulse", "light", "quiet", "bright", "sharp", "clear",
    "steady", "swift", "modern", "signal", "rhythm", "frame", "design",
  ];

  const QUOTES = [
    {
      length: "short",
      text: "Simplicity is about subtracting the obvious and adding the meaningful.",
      author: "John Maeda",
    },
    {
      length: "short",
      text: "Good design is as little design as possible. Less, but better.",
      author: "Dieter Rams",
    },
    {
      length: "medium",
      text: "Programs must be written for people to read, and only incidentally for machines to execute. Clarity in structure always pays off in speed.",
      author: "Harold Abelson",
    },
    {
      length: "medium",
      text: "The details are not the details. They make the design. Every transition, spacing decision, and color tone shapes how calm a tool feels.",
      author: "Charles Eames (adapted)",
    },
    {
      length: "long",
      text: "First, solve the problem. Then, write the code. Speed comes naturally when your hands stop hesitating and your mind can see the entire shape of the sentence before the first key is ever pressed.",
      author: "John Johnson (adapted)",
    },
    {
      length: "long",
      text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit built quietly through focused practice, steady rhythm, and honest feedback after every single attempt.",
      author: "Will Durant",
    },
  ];

  // ------------------------------------------------------------------------
  // 3. Application State
  // ------------------------------------------------------------------------
  const STORAGE_KEY = "keypulse_state_v1";

  const state = {
    mode: "time", // time | words | quote | custom
    subOption: 30, // seconds, word count, or quote length
    punctuation: false,
    numbers: false,
    soundEnabled: false,
    focusMode: false,

    // Theme & Typography
    themeId: "obsidian-amber",
    themeName: "Obsidian Amber",
    colors: { ...THEMES[0].colors },
    caretStyle: "line",
    fontSize: "1.8rem",
    smoothCaret: true,

    // Test Runtime
    words: [],
    typedWords: [],
    currentWordIndex: 0,
    status: "idle", // idle | running | finished
    startTime: null,
    elapsedSeconds: 0,
    timerInterval: null,
    telemetry: [], // { sec, wpm, raw, errors }
    secondErrorBuffer: 0,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    missedKeys: {},
    customText: "Design is not just what it looks like and feels like. Design is how it works when every keystroke flows cleanly across the screen.",
    lastQuote: null,

    // Storage
    pbs: {},
  };

  // ------------------------------------------------------------------------
  // 4. DOM References
  // ------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  const els = {
    body: document.body,
    pbValue: $("pbValue"),
    soundToggle: $("soundToggle"),
    focusToggle: $("focusToggle"),
    themePickerBtn: $("themePickerBtn"),
    activeThemeLabel: $("activeThemeLabel"),
    footerThemeName: $("footerThemeName"),
    controlBar: $("controlBar"),
    subOptions: $("subOptions"),

    typingSection: $("typingSection"),
    resultsSection: $("resultsSection"),
    liveCounter: $("liveCounter"),
    liveCounterLabel: $("liveCounterLabel"),
    liveWpm: $("liveWpm"),
    liveAcc: $("liveAcc"),
    capsWarning: $("capsWarning"),
    typingBox: $("typingBox"),
    hiddenInput: $("hiddenInput"),
    wordsViewport: $("wordsViewport"),
    wordsTrack: $("wordsTrack"),
    caret: $("caret"),
    restartBtn: $("restartBtn"),
    quoteAuthor: $("quoteAuthor"),
    quickSwatches: $("quickSwatches"),
    openCustomPickerInline: $("openCustomPickerInline"),

    // Results
    resWpm: $("resWpm"),
    resAcc: $("resAcc"),
    newPbTag: $("newPbTag"),
    resType: $("resType"),
    resRaw: $("resRaw"),
    resChars: $("resChars"),
    resConsistency: $("resConsistency"),
    resTime: $("resTime"),
    mistakesRow: $("mistakesRow"),
    mistakesPills: $("mistakesPills"),
    wpmChart: $("wpmChart"),
    chartWrap: $("chartWrap"),
    chartTooltip: $("chartTooltip"),
    nextTestBtn: $("nextTestBtn"),
    repeatTestBtn: $("repeatTestBtn"),
    copyResultBtn: $("copyResultBtn"),
    copyResultLabel: $("copyResultLabel"),

    // Theme Studio Modal
    themeModalBackdrop: $("themeModalBackdrop"),
    closeThemeModal: $("closeThemeModal"),
    presetsGrid: $("presetsGrid"),
    accentSwatches: $("accentSwatches"),
    harmonyDarkBtn: $("harmonyDarkBtn"),
    harmonyLightBtn: $("harmonyLightBtn"),
    contrastBadge: $("contrastBadge"),
    copyCssVarsBtn: $("copyCssVarsBtn"),
    resetThemeBtn: $("resetThemeBtn"),
    caretStyleCtrl: $("caretStyleCtrl"),
    fontSizeCtrl: $("fontSizeCtrl"),
    smoothCaretToggle: $("smoothCaretToggle"),

    // Custom Text Modal
    customTextBackdrop: $("customTextBackdrop"),
    closeCustomTextModal: $("closeCustomTextModal"),
    customTextInput: $("customTextInput"),
    applyCustomTextBtn: $("applyCustomTextBtn"),
  };

  // ------------------------------------------------------------------------
  // 5. Color Math & Theme Engine
  // ------------------------------------------------------------------------
  function hexToRgb(hex) {
    const clean = hex.replace("#", "").trim();
    const full = clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
    const num = parseInt(full, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return (
      "#" +
      [clamp(r), clamp(g), clamp(b)]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
    );
  }

  function hexToHsl(hex) {
    let { r, g, b } = hexToRgb(hex);
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color);
    };
    return rgbToHex(f(0), f(8), f(4));
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex(
      a.r + (b.r - a.r) * weightB,
      a.g + (b.g - a.g) * weightB,
      a.b + (b.b - a.b) * weightB
    );
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const toLinear = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  }

  function contrastRatio(hex1, hex2) {
    const l1 = relativeLuminance(hex1);
    const l2 = relativeLuminance(hex2);
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (bright + 0.05) / (dark + 0.05);
  }

  function isValidHex(str) {
    return /^#[0-9a-fA-F]{6}$/.test(str);
  }

  function rgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function applyThemeColors(colors, themeId = "custom", themeName = "Custom Palette") {
    state.colors = { ...colors };
    state.themeId = themeId;
    state.themeName = themeName;

    const root = document.documentElement;
    const isLight = relativeLuminance(colors.bg) > 0.45;
    const elevated = isLight
      ? mixHex(colors.surface, colors.bg, 0.35)
      : mixHex(colors.surface, "#ffffff", 0.06);
    const borderCol = isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.08)";
    const textDim = mixHex(colors.text, colors.bg, 0.38);
    const accentContrast = relativeLuminance(colors.accent) > 0.42 ? "#0b0d12" : "#ffffff";

    root.style.setProperty("--bg", colors.bg);
    root.style.setProperty("--surface", colors.surface);
    root.style.setProperty("--surface-elevated", elevated);
    root.style.setProperty("--border", borderCol);
    root.style.setProperty("--text", colors.text);
    root.style.setProperty("--text-dim", textDim);
    root.style.setProperty("--muted", colors.muted);
    root.style.setProperty("--accent", colors.accent);
    root.style.setProperty("--accent-soft", rgba(colors.accent, 0.14));
    root.style.setProperty("--accent-glow", rgba(colors.accent, 0.28));
    root.style.setProperty("--accent-contrast", accentContrast);
    root.style.setProperty("--error", colors.error);
    root.style.setProperty("--error-soft", rgba(colors.error, 0.16));

    els.activeThemeLabel.textContent = themeName;
    els.footerThemeName.textContent = themeName;

    syncCustomPickerInputs();
    updateQuickSwatchesActive();
    updatePresetCardsActive();
    updateContrastBadge();
    savePreferences();
  }

  function generateHarmonyFromAccent(accentHex, darkMode = true) {
    const { h, s } = hexToHsl(accentHex);
    const sat = Math.min(32, Math.max(8, s * 0.35));
    if (darkMode) {
      return {
        bg: hslToHex(h, sat, 7),
        surface: hslToHex(h, sat, 11.5),
        text: hslToHex(h, 16, 94),
        muted: hslToHex(h, 14, 42),
        accent: accentHex,
        error: "#ef4444",
      };
    }
    return {
      bg: hslToHex(h, sat, 96.5),
      surface: "#ffffff",
      text: hslToHex(h, 24, 12),
      muted: hslToHex(h, 14, 58),
      accent: accentHex,
      error: "#dc2626",
    };
  }

  function syncCustomPickerInputs() {
    const keys = ["accent", "bg", "surface", "text", "muted", "error"];
    keys.forEach((key) => {
      const val = state.colors[key];
      const pick = $(`pick-${key}`);
      const text = $(`text-${key}`);
      const hexLabel = $(`hex-${key}`);
      if (pick) pick.value = val;
      if (text) text.value = val;
      if (hexLabel) hexLabel.textContent = val;
    });

    document.querySelectorAll(".accent-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.color.toLowerCase() === state.colors.accent.toLowerCase());
    });
  }

  function updateContrastBadge() {
    const ratio = contrastRatio(state.colors.text, state.colors.surface);
    const label = ratio >= 7 ? `AAA (${ratio.toFixed(1)}:1)` : ratio >= 4.5 ? `AA (${ratio.toFixed(1)}:1)` : `Low (${ratio.toFixed(1)}:1)`;
    els.contrastBadge.textContent = `Contrast: ${label}`;
  }

  // ------------------------------------------------------------------------
  // 6. Audio Feedback (Synthesized Web Audio Key Clicks)
  // ------------------------------------------------------------------------
  let audioCtx = null;

  function playKeySound(isError = false) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = isError ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(isError ? 170 : 420 + Math.random() * 65, now);
      osc.frequency.exponentialRampToValueAtTime(isError ? 95 : 140, now + 0.032);

      gain.gain.setValueAtTime(isError ? 0.05 : 0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Ignore audio errors silently
    }
  }

  // ------------------------------------------------------------------------
  // 7. Persistence (LocalStorage)
  // ------------------------------------------------------------------------
  function savePreferences() {
    try {
      const payload = {
        mode: state.mode,
        subOption: state.subOption,
        punctuation: state.punctuation,
        numbers: state.numbers,
        soundEnabled: state.soundEnabled,
        focusMode: state.focusMode,
        themeId: state.themeId,
        themeName: state.themeName,
        colors: state.colors,
        caretStyle: state.caretStyle,
        fontSize: state.fontSize,
        smoothCaret: state.smoothCaret,
        pbs: state.pbs,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage unavailable
    }
  }

  function loadPreferences() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.mode) state.mode = saved.mode;
      if (saved.subOption !== undefined) state.subOption = saved.subOption;
      if (typeof saved.punctuation === "boolean") state.punctuation = saved.punctuation;
      if (typeof saved.numbers === "boolean") state.numbers = saved.numbers;
      if (typeof saved.soundEnabled === "boolean") state.soundEnabled = saved.soundEnabled;
      if (typeof saved.focusMode === "boolean") state.focusMode = saved.focusMode;
      if (saved.themeId) state.themeId = saved.themeId;
      if (saved.themeName) state.themeName = saved.themeName;
      if (saved.colors) state.colors = { ...state.colors, ...saved.colors };
      if (saved.caretStyle) state.caretStyle = saved.caretStyle;
      if (saved.fontSize) state.fontSize = saved.fontSize;
      if (typeof saved.smoothCaret === "boolean") state.smoothCaret = saved.smoothCaret;
      if (saved.pbs && typeof saved.pbs === "object") state.pbs = saved.pbs;
    } catch {
      // Ignore malformed storage
    }
  }

  // ------------------------------------------------------------------------
  // 8. Word Generation & Mode Controls
  // ------------------------------------------------------------------------
  function getPbKey() {
    return `${state.mode}-${state.subOption}-${state.punctuation ? "p" : "np"}-${state.numbers ? "n" : "nn"}`;
  }

  function updatePbDisplay() {
    const pb = state.pbs[getPbKey()];
    els.pbValue.textContent = pb ? Math.round(pb) : "—";
  }

  function buildWordList(reuseText = false) {
    if (reuseText && state.words.length > 0) {
      return [...state.words];
    }

    if (state.mode === "custom") {
      const clean = state.customText.trim().split(/\s+/).filter(Boolean);
      return clean.length ? clean : ["type", "your", "custom", "text"];
    }

    if (state.mode === "quote") {
      const pool = QUOTES.filter((q) => state.subOption === "all" || q.length === state.subOption);
      const chosen = pool[Math.floor(Math.random() * pool.length)] || QUOTES[0];
      state.lastQuote = chosen;
      return chosen.text.split(/\s+/);
    }

    const count = state.mode === "words" ? Number(state.subOption) : 95;
    const words = [];
    const punctEnd = [".", ",", ",", ";", "!", "?"];

    for (let i = 0; i < count; i++) {
      if (state.numbers && Math.random() < 0.12) {
        words.push(String(Math.floor(Math.random() * 900) + 10));
        continue;
      }

      let w = COMMON_WORDS[Math.floor(Math.random() * COMMON_WORDS.length)];
      if (state.punctuation) {
        if (i === 0 || (words[i - 1] && /[.!?]$/.test(words[i - 1]))) {
          w = w.charAt(0).toUpperCase() + w.slice(1);
        }
        if (Math.random() < 0.18 && i < count - 1) {
          w += punctEnd[Math.floor(Math.random() * punctEnd.length)];
        } else if (i === count - 1) {
          w += ".";
        }
      }
      words.push(w);
    }
    return words;
  }

  function renderSubOptions() {
    const configs = {
      time: [15, 30, 60, 120],
      words: [10, 25, 50, 100],
      quote: ["short", "medium", "long"],
      custom: ["edit text"],
    };

    const opts = configs[state.mode] || configs.time;
    if (!opts.includes(state.subOption)) {
      state.subOption = opts[1] ?? opts[0];
    }

    els.subOptions.innerHTML = "";
    opts.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ctrl-btn" + (state.subOption === opt ? " active" : "");
      btn.textContent = state.mode === "time" ? `${opt}s` : String(opt);
      btn.addEventListener("click", () => {
        if (state.mode === "custom") {
          openCustomTextModal();
          return;
        }
        state.subOption = opt;
        renderSubOptions();
        resetTest();
        savePreferences();
      });
      els.subOptions.appendChild(btn);
    });

    // Update mode tab active states & modifiers visibility
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".toggle-mod").forEach((btn) => {
      const mod = btn.dataset.mod;
      const disabled = state.mode === "quote" || state.mode === "custom";
      btn.disabled = disabled;
      btn.style.opacity = disabled ? "0.4" : "1";
      btn.classList.toggle("active", !disabled && Boolean(state[mod]));
    });

    updatePbDisplay();
  }

  // ------------------------------------------------------------------------
  // 9. Typing Prompt Rendering & Caret Tracking
  // ------------------------------------------------------------------------
  function appendWordsToTrack(newWords) {
    newWords.forEach((word, offset) => {
      const wIdx = state.words.length - newWords.length + offset;
      const wordEl = document.createElement("span");
      wordEl.className = "word";
      wordEl.dataset.index = String(wIdx);

      for (let cIdx = 0; cIdx < word.length; cIdx++) {
        const letterEl = document.createElement("span");
        letterEl.className = "letter";
        letterEl.textContent = word[cIdx];
        wordEl.appendChild(letterEl);
      }
      els.wordsTrack.appendChild(wordEl);
    });
  }

  function renderWords() {
    els.wordsTrack.innerHTML = "";
    els.wordsTrack.style.transform = "translateY(0px)";
    appendWordsToTrack(state.words);
    updateQuoteAuthorDisplay();
    requestAnimationFrame(() => updateWordVisualsAndCaret());
  }

  function updateQuoteAuthorDisplay() {
    if (state.mode === "quote" && state.lastQuote) {
      els.quoteAuthor.textContent = `— ${state.lastQuote.author}`;
      els.quoteAuthor.classList.remove("hidden");
    } else {
      els.quoteAuthor.classList.add("hidden");
    }
  }

  function updateWordVisualsAndCaret() {
    const wordEls = els.wordsTrack.children;
    for (let wIdx = 0; wIdx < state.words.length; wIdx++) {
      const wordEl = wordEls[wIdx];
      if (!wordEl) continue;

      const target = state.words[wIdx];
      const typed = state.typedWords[wIdx] || "";

      // Remove existing extra spans beyond target length
      while (wordEl.children.length > target.length) {
        wordEl.removeChild(wordEl.lastChild);
      }

      let wordHasError = false;
      for (let i = 0; i < target.length; i++) {
        const letterEl = wordEl.children[i];
        letterEl.classList.remove("correct", "incorrect");
        if (i < typed.length) {
          if (typed[i] === target[i]) {
            letterEl.classList.add("correct");
          } else {
            letterEl.classList.add("incorrect");
            wordHasError = true;
          }
        }
      }

      // Append extra typed chars
      if (typed.length > target.length) {
        wordHasError = true;
        for (let i = target.length; i < typed.length; i++) {
          const extraEl = document.createElement("span");
          extraEl.className = "letter extra";
          extraEl.textContent = typed[i];
          wordEl.appendChild(extraEl);
        }
      }

      // Underline completed word if it had missed or wrong letters
      const isCompletedWord = wIdx < state.currentWordIndex;
      const missedTrailing = isCompletedWord && typed.length < target.length;
      wordEl.classList.toggle("has-error", isCompletedWord && (wordHasError || missedTrailing));
    }

    positionCaret();
  }

  function positionCaret() {
    const activeWordEl = els.wordsTrack.children[state.currentWordIndex];
    if (!activeWordEl) return;

    const typed = state.typedWords[state.currentWordIndex] || "";
    const letters = activeWordEl.children;

    // Scroll track smoothly if active word is on line 2+
    const lineHeightPx = parseFloat(getComputedStyle(els.wordsTrack).lineHeight) || 48;
    const wordTop = activeWordEl.offsetTop;
    const lineIndex = Math.floor(wordTop / lineHeightPx);
    const scrollOffset = lineIndex > 1 ? (lineIndex - 1) * lineHeightPx : 0;
    els.wordsTrack.style.transform = `translateY(-${scrollOffset}px)`;

    let targetLeft = 0;
    let targetTop = 0;
    let charWidth = 14;
    let charHeight = lineHeightPx * 0.72;

    if (typed.length < letters.length) {
      const charEl = letters[typed.length];
      targetLeft = activeWordEl.offsetLeft + charEl.offsetLeft;
      targetTop = activeWordEl.offsetTop + charEl.offsetTop - scrollOffset;
      charWidth = charEl.offsetWidth || 14;
      charHeight = charEl.offsetHeight || charHeight;
    } else if (letters.length > 0) {
      const lastEl = letters[letters.length - 1];
      targetLeft = activeWordEl.offsetLeft + lastEl.offsetLeft + lastEl.offsetWidth;
      targetTop = activeWordEl.offsetTop + lastEl.offsetTop - scrollOffset;
      charWidth = lastEl.offsetWidth || 14;
      charHeight = lastEl.offsetHeight || charHeight;
    }

    const caret = els.caret;
    const style = state.caretStyle;
    caret.className = `caret ${style}` + (state.status === "running" ? " is-typing" : "");

    if (style === "line") {
      caret.style.width = "2.5px";
      caret.style.height = `${Math.round(charHeight * 0.88)}px`;
      caret.style.transform = `translate(${targetLeft}px, ${targetTop + charHeight * 0.06}px)`;
    } else if (style === "underline") {
      caret.style.width = `${Math.max(10, charWidth)}px`;
      caret.style.height = "3px";
      caret.style.transform = `translate(${targetLeft}px, ${targetTop + charHeight - 2}px)`;
    } else {
      // block or outline
      caret.style.width = `${Math.max(10, charWidth)}px`;
      caret.style.height = `${Math.round(charHeight * 0.92)}px`;
      caret.style.transform = `translate(${targetLeft}px, ${targetTop + charHeight * 0.04}px)`;
    }
  }

  // ------------------------------------------------------------------------
  // 10. Typing Test Lifecycle & Metrics
  // ------------------------------------------------------------------------
  function computeLiveMetrics() {
    let correct = 0;
    let incorrect = 0;
    let extra = 0;
    let missed = 0;

    const limit = state.status === "finished" ? state.words.length : state.currentWordIndex + 1;
    for (let wIdx = 0; wIdx < limit; wIdx++) {
      const target = state.words[wIdx];
      const typed = state.typedWords[wIdx] || "";
      if (wIdx > state.currentWordIndex && typed.length === 0) continue;

      const minLen = Math.min(target.length, typed.length);
      for (let i = 0; i < minLen; i++) {
        if (typed[i] === target[i]) correct++;
        else incorrect++;
      }

      if (typed.length > target.length) {
        extra += typed.length - target.length;
      } else if (wIdx < state.currentWordIndex && typed.length < target.length) {
        missed += target.length - typed.length;
      }
    }

    // Count correct spaces between completed words
    const completedSpaces = Math.min(state.currentWordIndex, state.words.length - 1);
    const totalCorrectChars = correct + completedSpaces;
    const totalTypedChars = correct + incorrect + extra + completedSpaces;

    const elapsedMs = state.startTime ? Math.max(250, Date.now() - state.startTime) : 1000;
    const minutes = elapsedMs / 60000;

    const wpm = Math.max(0, Math.round((totalCorrectChars / 5) / minutes));
    const rawWpm = Math.max(0, Math.round((totalTypedChars / 5) / minutes));
    const acc = state.totalKeystrokes > 0
      ? Math.max(0, Math.min(100, Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100)))
      : 100;

    return {
      wpm,
      rawWpm,
      acc,
      correct,
      incorrect,
      extra,
      missed,
      elapsedSec: Math.max(1, Math.round(elapsedMs / 1000)),
    };
  }

  function updateTelemetryDisplay() {
    if (state.mode === "time") {
      const remaining = Math.max(0, Number(state.subOption) - state.elapsedSeconds);
      els.liveCounter.textContent = String(remaining);
      els.liveCounterLabel.textContent = "sec";
    } else {
      const doneCount = Math.min(state.currentWordIndex, state.words.length);
      els.liveCounter.textContent = `${doneCount}/${state.words.length}`;
      els.liveCounterLabel.textContent = "words";
    }

    if (state.status === "idle") {
      els.liveWpm.textContent = "0";
      els.liveAcc.textContent = "100%";
      return;
    }

    const m = computeLiveMetrics();
    els.liveWpm.textContent = String(m.wpm);
    els.liveAcc.textContent = `${m.acc}%`;
  }

  function startTest() {
    if (state.status !== "idle") return;
    state.status = "running";
    state.startTime = Date.now();
    state.elapsedSeconds = 0;
    state.telemetry = [];
    state.secondErrorBuffer = 0;

    if (state.focusMode) {
      els.body.classList.add("is-focus-active");
    }

    state.timerInterval = setInterval(() => {
      state.elapsedSeconds += 1;
      const m = computeLiveMetrics();
      state.telemetry.push({
        sec: state.elapsedSeconds,
        wpm: m.wpm,
        raw: m.rawWpm,
        errors: state.secondErrorBuffer,
      });
      state.secondErrorBuffer = 0;
      updateTelemetryDisplay();

      if (state.mode === "time" && state.elapsedSeconds >= Number(state.subOption)) {
        finishTest();
      }
    }, 1000);
  }

  function finishTest() {
    if (state.status === "finished") return;
    state.status = "finished";
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    els.body.classList.remove("is-focus-active");

    const finalMetrics = computeLiveMetrics();

    // Ensure at least 2 points on chart for very quick tests
    if (state.telemetry.length === 0) {
      state.telemetry.push({
        sec: finalMetrics.elapsedSec,
        wpm: finalMetrics.wpm,
        raw: finalMetrics.rawWpm,
        errors: state.secondErrorBuffer,
      });
    }

    // Consistency calculation (100 - CV%)
    const wpmPoints = state.telemetry.map((t) => t.wpm).filter((v) => v > 0);
    let consistency = 100;
    if (wpmPoints.length >= 2) {
      const mean = wpmPoints.reduce((a, b) => a + b, 0) / wpmPoints.length;
      const variance = wpmPoints.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / wpmPoints.length;
      const stdDev = Math.sqrt(variance);
      consistency = mean > 0 ? Math.max(0, Math.min(100, Math.round(100 - (stdDev / mean) * 100))) : 0;
    }

    // Check Personal Best (only if accuracy >= 70%)
    const pbKey = getPbKey();
    const prevPb = state.pbs[pbKey] || 0;
    let isNewPb = false;
    if (finalMetrics.wpm > prevPb && finalMetrics.acc >= 70 && state.mode !== "custom") {
      state.pbs[pbKey] = finalMetrics.wpm;
      isNewPb = true;
      savePreferences();
      updatePbDisplay();
    }

    // Populate Results Dashboard
    els.resWpm.textContent = String(finalMetrics.wpm);
    els.resAcc.textContent = `${finalMetrics.acc}%`;
    els.newPbTag.classList.toggle("hidden", !isNewPb);
    els.resType.textContent = `${state.mode} ${state.subOption}`;
    els.resRaw.textContent = String(finalMetrics.rawWpm);
    els.resChars.textContent = `${finalMetrics.correct} / ${finalMetrics.incorrect} / ${finalMetrics.extra} / ${finalMetrics.missed}`;
    els.resConsistency.textContent = `${consistency}%`;
    els.resTime.textContent = `${state.mode === "time" ? state.subOption : finalMetrics.elapsedSec}s`;

    // Render missed keys
    const sortedMistakes = Object.entries(state.missedKeys)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    if (sortedMistakes.length > 0) {
      els.mistakesRow.classList.remove("hidden");
      els.mistakesPills.innerHTML = sortedMistakes
        .map(([char, count]) => `<span class="mistake-pill">'${char === " " ? "space" : char}' ×${count}</span>`)
        .join("");
    } else {
      els.mistakesRow.classList.add("hidden");
    }

    // Swap views
    els.typingSection.classList.add("hidden");
    els.resultsSection.classList.remove("hidden");
    renderChart(state.telemetry);
  }

  function resetTest(reuseSameWords = false) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.status = "idle";
    state.startTime = null;
    state.elapsedSeconds = 0;
    state.telemetry = [];
    state.secondErrorBuffer = 0;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.missedKeys = {};
    state.currentWordIndex = 0;
    state.words = buildWordList(reuseSameWords);
    state.typedWords = state.words.map(() => "");

    els.body.classList.remove("is-focus-active");
    els.resultsSection.classList.add("hidden");
    els.typingSection.classList.remove("hidden");
    els.hiddenInput.value = "";

    renderWords();
    updateTelemetryDisplay();
    focusTypingArea();
  }

  // ------------------------------------------------------------------------
  // 11. SVG WPM & Errors Chart
  // ------------------------------------------------------------------------
  function renderChart(points) {
    const svg = els.wpmChart;
    svg.innerHTML = "";
    if (!points.length) return;

    const width = 640;
    const height = 190;
    const pad = { top: 16, right: 16, bottom: 26, left: 36 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const data = points.length === 1
      ? [{ sec: 0, wpm: 0, raw: 0, errors: 0 }, points[0]]
      : points;

    const maxVal = Math.max(40, ...data.map((d) => Math.max(d.wpm, d.raw))) * 1.12;
    const xStep = data.length > 1 ? plotW / (data.length - 1) : plotW;

    const getX = (i) => pad.left + i * xStep;
    const getY = (val) => pad.top + plotH - (val / maxVal) * plotH;

    const ns = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs = {}) => {
      const el = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      return el;
    };

    // Defs gradient for area under WPM curve
    const defs = mk("defs");
    const grad = mk("linearGradient", { id: "wpmAreaGrad", x1: "0", y1: "0", x2: "0", y2: "1" });
    grad.appendChild(mk("stop", { offset: "0%", "stop-color": "var(--accent)", "stop-opacity": "0.28" }));
    grad.appendChild(mk("stop", { offset: "100%", "stop-color": "var(--accent)", "stop-opacity": "0.0" }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Horizontal grid lines
    const ticks = 4;
    for (let i = 0; i <= ticks; i++) {
      const val = Math.round((maxVal / ticks) * i);
      const y = getY(val);
      svg.appendChild(mk("line", {
        x1: pad.left, y1: y, x2: width - pad.right, y2: y,
        stroke: "var(--border)", "stroke-width": 1,
      }));
      const lbl = mk("text", {
        x: pad.left - 8, y: y + 4,
        "text-anchor": "end", fill: "var(--text-dim)",
        "font-size": "10", "font-family": "var(--font-mono)",
      });
      lbl.textContent = String(val);
      svg.appendChild(lbl);
    }

    // Raw WPM dashed path
    const rawPathStr = data
      .map((d, i) => `${i === 0 ? "M" : "L"}${getX(i).toFixed(1)},${getY(d.raw).toFixed(1)}`)
      .join(" ");
    svg.appendChild(mk("path", {
      d: rawPathStr, fill: "none", stroke: "var(--text-dim)",
      "stroke-width": 1.6, "stroke-dasharray": "4 4", opacity: "0.65",
    }));

    // WPM area & smooth line
    const wpmLineStr = data
      .map((d, i) => `${i === 0 ? "M" : "L"}${getX(i).toFixed(1)},${getY(d.wpm).toFixed(1)}`)
      .join(" ");
    const areaStr = `${wpmLineStr} L${getX(data.length - 1).toFixed(1)},${(pad.top + plotH).toFixed(1)} L${getX(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;

    svg.appendChild(mk("path", { d: areaStr, fill: "url(#wpmAreaGrad)" }));
    svg.appendChild(mk("path", {
      d: wpmLineStr, fill: "none", stroke: "var(--accent)",
      "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round",
    }));

    // Interactive points & error markers
    const labelStep = Math.max(1, Math.ceil(data.length / 8));
    data.forEach((d, i) => {
      const cx = getX(i);
      const cy = getY(d.wpm);

      if (i % labelStep === 0 || i === data.length - 1) {
        const xLbl = mk("text", {
          x: cx, y: height - 6,
          "text-anchor": "middle", fill: "var(--text-dim)",
          "font-size": "10", "font-family": "var(--font-mono)",
        });
        xLbl.textContent = `${d.sec}s`;
        svg.appendChild(xLbl);
      }

      if (d.errors > 0) {
        svg.appendChild(mk("circle", {
          cx, cy: getY(d.wpm), r: 4.5,
          fill: "var(--error)", stroke: "var(--surface)", "stroke-width": 1.5,
        }));
      }

      // Hover target
      const hit = mk("circle", {
        cx, cy, r: 12, fill: "transparent", style: "cursor: pointer;",
      });
      hit.addEventListener("mouseenter", () => {
        els.chartTooltip.classList.remove("hidden");
        els.chartTooltip.innerHTML = `${d.sec}s · <strong>${d.wpm} wpm</strong> · raw ${d.raw}` + (d.errors ? ` · ${d.errors} err` : "");
        const rect = els.chartWrap.getBoundingClientRect();
        els.chartTooltip.style.left = `${(cx / width) * rect.width}px`;
        els.chartTooltip.style.top = `${(cy / height) * rect.height}px`;
      });
      hit.addEventListener("mouseleave", () => {
        els.chartTooltip.classList.add("hidden");
      });
      svg.appendChild(hit);
    });
  }

  // ------------------------------------------------------------------------
  // 12. Keyboard & Input Handling
  // ------------------------------------------------------------------------
  function focusTypingArea() {
    els.typingBox.classList.remove("is-blurred");
    els.typingBox.classList.add("is-focused");
    els.hiddenInput.focus({ preventScroll: true });
  }

  function handleTypingKey(e) {
    if (els.themeModalBackdrop && !els.themeModalBackdrop.classList.contains("hidden")) return;
    if (els.customTextBackdrop && !els.customTextBackdrop.classList.contains("hidden")) return;
    if (state.status === "finished") return;

    // Update Caps Lock warning
    if (typeof e.getModifierState === "function") {
      els.capsWarning.classList.toggle("hidden", !e.getModifierState("CapsLock"));
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key;
    if (key === "Tab" || key === "Escape" || key === "Enter" || key === "Shift" || key === "CapsLock") {
      return;
    }

    e.preventDefault();
    focusTypingArea();

    if (key === "Backspace") {
      const currTyped = state.typedWords[state.currentWordIndex] || "";
      if (currTyped.length > 0) {
        state.typedWords[state.currentWordIndex] = currTyped.slice(0, -1);
        playKeySound(false);
      } else if (state.currentWordIndex > 0) {
        // Allow stepping back to previous word only if it was typed imperfectly
        const prevIdx = state.currentWordIndex - 1;
        if (state.typedWords[prevIdx] !== state.words[prevIdx]) {
          state.currentWordIndex = prevIdx;
          playKeySound(false);
        }
      }
      updateWordVisualsAndCaret();
      updateTelemetryDisplay();
      return;
    }

    if (key === " ") {
      const currTyped = state.typedWords[state.currentWordIndex] || "";
      if (currTyped.length === 0) return; // Ignore leading double-space

      if (state.status === "idle") startTest();

      state.totalKeystrokes += 1;
      if (currTyped === state.words[state.currentWordIndex]) {
        state.correctKeystrokes += 1;
        playKeySound(false);
      } else {
        playKeySound(true);
      }

      if (state.currentWordIndex >= state.words.length - 1) {
        state.currentWordIndex = state.words.length;
        updateWordVisualsAndCaret();
        finishTest();
        return;
      }

      state.currentWordIndex += 1;
      // Append more words dynamically if user reaches near end in time mode
      if (state.mode === "time" && state.currentWordIndex > state.words.length - 20) {
        const more = buildWordList(false).slice(0, 35);
        state.words.push(...more);
        state.typedWords.push(...more.map(() => ""));
        appendWordsToTrack(more);
      }
      updateWordVisualsAndCaret();
      updateTelemetryDisplay();
      return;
    }

    // Printable character
    if (key.length === 1) {
      if (state.status === "idle") startTest();

      const currWord = state.words[state.currentWordIndex];
      const currTyped = state.typedWords[state.currentWordIndex] || "";
      if (currTyped.length >= currWord.length + 12) return; // Cap extra length

      const expectedChar = currWord[currTyped.length];
      state.typedWords[state.currentWordIndex] = currTyped + key;
      state.totalKeystrokes += 1;

      if (expectedChar && key === expectedChar) {
        state.correctKeystrokes += 1;
        playKeySound(false);
      } else {
        state.secondErrorBuffer += 1;
        const trackKey = expectedChar || key;
        state.missedKeys[trackKey] = (state.missedKeys[trackKey] || 0) + 1;
        playKeySound(true);
      }

      updateWordVisualsAndCaret();
      updateTelemetryDisplay();

      // Auto-complete on exact last character in word/quote/custom mode
      if (
        state.mode !== "time" &&
        state.currentWordIndex === state.words.length - 1 &&
        state.typedWords[state.currentWordIndex] === currWord
      ) {
        state.currentWordIndex = state.words.length;
        finishTest();
      }
    }
  }

  // ------------------------------------------------------------------------
  // 13. Theme Studio & Custom Picker UI Wiring
  // ------------------------------------------------------------------------
  function renderQuickSwatches() {
    els.quickSwatches.innerHTML = "";
    THEMES.forEach((theme) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-swatch";
      btn.dataset.themeId = theme.id;
      btn.title = theme.name;
      btn.setAttribute("aria-label", `Apply ${theme.name} theme`);
      btn.style.background = `linear-gradient(135deg, ${theme.colors.bg} 50%, ${theme.colors.accent} 50%)`;
      btn.addEventListener("click", () => {
        applyThemeColors(theme.colors, theme.id, theme.name);
        focusTypingArea();
      });
      els.quickSwatches.appendChild(btn);
    });
    updateQuickSwatchesActive();
  }

  function updateQuickSwatchesActive() {
    document.querySelectorAll(".quick-swatch").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeId === state.themeId);
    });
  }

  function renderPresetCards(filter = "all") {
    els.presetsGrid.innerHTML = "";
    const filtered = THEMES.filter((t) => filter === "all" || t.kind === filter);
    filtered.forEach((theme) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "preset-card" + (state.themeId === theme.id ? " active" : "");
      card.dataset.themeId = theme.id;
      card.style.backgroundColor = theme.colors.bg;
      card.style.color = theme.colors.text;

      card.innerHTML = `
        <div class="preset-card-top">
          <span class="preset-name">${theme.name}</span>
          <span class="preset-kind">${theme.kind}</span>
        </div>
        <div class="preset-sample" style="background:${theme.colors.surface};">
          <span style="color:${theme.colors.text}">fast </span><span style="color:${theme.colors.accent}">|</span><span style="color:${theme.colors.muted}">keys</span>
        </div>
        <div class="preset-swatches">
          <span style="background:${theme.colors.bg}" title="Background"></span>
          <span style="background:${theme.colors.surface}" title="Surface"></span>
          <span style="background:${theme.colors.accent}" title="Accent"></span>
          <span style="background:${theme.colors.text}" title="Text"></span>
          <span style="background:${theme.colors.error}" title="Error"></span>
        </div>
      `;

      card.addEventListener("click", () => {
        applyThemeColors(theme.colors, theme.id, theme.name);
      });
      els.presetsGrid.appendChild(card);
    });
  }

  function updatePresetCardsActive() {
    document.querySelectorAll(".preset-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.themeId === state.themeId);
    });
  }

  function renderAccentSwatches() {
    els.accentSwatches.innerHTML = "";
    ACCENT_SWATCHES.forEach((hex) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "accent-dot";
      dot.dataset.color = hex;
      dot.style.backgroundColor = hex;
      dot.title = `Set accent to ${hex}`;
      dot.addEventListener("click", () => {
        applyThemeColors({ ...state.colors, accent: hex }, "custom", "Custom Palette");
      });
      els.accentSwatches.appendChild(dot);
    });
  }

  function wireColorInputs() {
    const keys = ["accent", "bg", "surface", "text", "muted", "error"];
    keys.forEach((key) => {
      const pick = $(`pick-${key}`);
      const text = $(`text-${key}`);
      if (!pick || !text) return;

      pick.addEventListener("input", (e) => {
        applyThemeColors({ ...state.colors, [key]: e.target.value }, "custom", "Custom Palette");
      });

      text.addEventListener("input", (e) => {
        let val = e.target.value.trim();
        if (!val.startsWith("#")) val = "#" + val;
        if (isValidHex(val)) {
          applyThemeColors({ ...state.colors, [key]: val.toLowerCase() }, "custom", "Custom Palette");
        }
      });
    });
  }

  function openThemeModal(initialTab = "presets") {
    els.themeModalBackdrop.classList.remove("hidden");
    els.themePickerBtn.setAttribute("aria-expanded", "true");
    switchModalTab(initialTab);
  }

  function closeThemeModal() {
    els.themeModalBackdrop.classList.add("hidden");
    els.themePickerBtn.setAttribute("aria-expanded", "false");
    focusTypingArea();
  }

  function switchModalTab(tabName) {
    document.querySelectorAll(".modal-tab").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    ["presets", "custom", "typing"].forEach((name) => {
      const panel = $(`panel-${name}`);
      if (panel) panel.classList.toggle("hidden", name !== tabName);
    });
  }

  function openCustomTextModal() {
    els.customTextInput.value = state.customText;
    els.customTextBackdrop.classList.remove("hidden");
    els.customTextInput.focus();
  }

  function closeCustomTextModal() {
    els.customTextBackdrop.classList.add("hidden");
    focusTypingArea();
  }

  function applyTypographySettings() {
    document.documentElement.style.setProperty("--typing-font-size", state.fontSize);
    els.body.classList.toggle("no-smooth-caret", !state.smoothCaret);
    els.smoothCaretToggle.checked = state.smoothCaret;

    document.querySelectorAll("#caretStyleCtrl .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.caret === state.caretStyle);
    });
    document.querySelectorAll("#fontSizeCtrl .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.size === state.fontSize);
    });

    requestAnimationFrame(() => positionCaret());
  }

  // ------------------------------------------------------------------------
  // 14. Event Listeners & Boot
  // ------------------------------------------------------------------------
  function bindEvents() {
    // Topbar toggles
    els.soundToggle.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      els.soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
      if (state.soundEnabled) playKeySound(false);
      savePreferences();
      focusTypingArea();
    });

    els.focusToggle.addEventListener("click", () => {
      state.focusMode = !state.focusMode;
      els.focusToggle.setAttribute("aria-pressed", String(state.focusMode));
      if (!state.focusMode) els.body.classList.remove("is-focus-active");
      savePreferences();
      focusTypingArea();
    });

    // Mode tabs & modifiers
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        renderSubOptions();
        if (state.mode === "custom") {
          openCustomTextModal();
        } else {
          resetTest();
        }
        savePreferences();
      });
    });

    document.querySelectorAll(".toggle-mod").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mod = btn.dataset.mod;
        state[mod] = !state[mod];
        renderSubOptions();
        resetTest();
        savePreferences();
      });
    });

    // Typing Box Focus & Key Handling
    els.typingBox.addEventListener("click", () => focusTypingArea());
    els.hiddenInput.addEventListener("focus", () => {
      els.typingBox.classList.remove("is-blurred");
      els.typingBox.classList.add("is-focused");
    });
    els.hiddenInput.addEventListener("blur", () => {
      if (state.status !== "finished") {
        els.typingBox.classList.remove("is-focused");
        els.typingBox.classList.add("is-blurred");
      }
    });

    window.addEventListener("keydown", (e) => {
      // Ctrl/Cmd + K toggles Color & Theme Studio
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (els.themeModalBackdrop.classList.contains("hidden")) {
          openThemeModal("presets");
        } else {
          closeThemeModal();
        }
        return;
      }

      if (e.key === "Escape") {
        if (!els.themeModalBackdrop.classList.contains("hidden")) {
          closeThemeModal();
          return;
        }
        if (!els.customTextBackdrop.classList.contains("hidden")) {
          closeCustomTextModal();
          return;
        }
        if (state.status === "running") {
          resetTest();
        } else {
          els.hiddenInput.blur();
        }
        return;
      }

      // Tab + Enter quick restart
      if (e.key === "Tab") {
        e.preventDefault();
        window._tabPressedAt = Date.now();
        return;
      }
      if (e.key === "Enter" && window._tabPressedAt && Date.now() - window._tabPressedAt < 900) {
        e.preventDefault();
        window._tabPressedAt = 0;
        resetTest();
        return;
      }

      handleTypingKey(e);
    });

    // Buttons
    els.restartBtn.addEventListener("click", () => resetTest());
    els.nextTestBtn.addEventListener("click", () => resetTest(false));
    els.repeatTestBtn.addEventListener("click", () => resetTest(true));
    $("brandHome").addEventListener("click", (e) => {
      e.preventDefault();
      resetTest(false);
    });

    els.copyResultBtn.addEventListener("click", async () => {
      const summary = `keypulse | ${els.resWpm.textContent} WPM · ${els.resAcc.textContent} acc · ${els.resType.textContent} · theme: ${state.themeName}`;
      try {
        await navigator.clipboard.writeText(summary);
        els.copyResultLabel.textContent = "Copied!";
        setTimeout(() => { els.copyResultLabel.textContent = "Copy Summary"; }, 1800);
      } catch {
        els.copyResultLabel.textContent = "Clipboard blocked";
      }
    });

    // Theme Studio Modal events
    els.themePickerBtn.addEventListener("click", () => openThemeModal("presets"));
    els.openCustomPickerInline.addEventListener("click", () => openThemeModal("custom"));
    els.closeThemeModal.addEventListener("click", closeThemeModal);
    els.themeModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.themeModalBackdrop) closeThemeModal();
    });

    document.querySelectorAll(".modal-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchModalTab(btn.dataset.tab));
    });

    document.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderPresetCards(btn.dataset.filter);
      });
    });

    els.harmonyDarkBtn.addEventListener("click", () => {
      const palette = generateHarmonyFromAccent(state.colors.accent, true);
      applyThemeColors(palette, "custom", "Custom Dark Harmony");
    });

    els.harmonyLightBtn.addEventListener("click", () => {
      const palette = generateHarmonyFromAccent(state.colors.accent, false);
      applyThemeColors(palette, "custom", "Custom Light Harmony");
    });

    els.copyCssVarsBtn.addEventListener("click", async () => {
      const css = `:root {\n  --bg: ${state.colors.bg};\n  --surface: ${state.colors.surface};\n  --text: ${state.colors.text};\n  --muted: ${state.colors.muted};\n  --accent: ${state.colors.accent};\n  --error: ${state.colors.error};\n}`;
      try {
        await navigator.clipboard.writeText(css);
        els.copyCssVarsBtn.textContent = "Copied CSS!";
        setTimeout(() => { els.copyCssVarsBtn.textContent = "Copy CSS Variables"; }, 1800);
      } catch {
        els.copyCssVarsBtn.textContent = "Copy failed";
      }
    });

    els.resetThemeBtn.addEventListener("click", () => {
      const def = THEMES[0];
      applyThemeColors(def.colors, def.id, def.name);
    });

    // Caret & Typography Settings
    els.caretStyleCtrl.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.caretStyle = btn.dataset.caret;
        applyTypographySettings();
        savePreferences();
      });
    });

    els.fontSizeCtrl.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fontSize = btn.dataset.size;
        applyTypographySettings();
        savePreferences();
      });
    });

    els.smoothCaretToggle.addEventListener("change", (e) => {
      state.smoothCaret = e.target.checked;
      applyTypographySettings();
      savePreferences();
    });

    // Custom Text Modal
    els.closeCustomTextModal.addEventListener("click", closeCustomTextModal);
    els.customTextBackdrop.addEventListener("click", (e) => {
      if (e.target === els.customTextBackdrop) closeCustomTextModal();
    });
    els.applyCustomTextBtn.addEventListener("click", () => {
      const val = els.customTextInput.value.trim();
      if (val) state.customText = val;
      closeCustomTextModal();
      resetTest(false);
    });

    // Reposition caret smoothly on window resize
    window.addEventListener("resize", () => positionCaret());
  }

  function init() {
    loadPreferences();
    renderQuickSwatches();
    renderPresetCards("all");
    renderAccentSwatches();
    wireColorInputs();

    applyThemeColors(state.colors, state.themeId, state.themeName);
    applyTypographySettings();

    els.soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
    els.focusToggle.setAttribute("aria-pressed", String(state.focusMode));

    renderSubOptions();
    bindEvents();
    resetTest(false);
  }

  init();
})();
