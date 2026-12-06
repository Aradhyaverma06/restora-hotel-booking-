/**
 * Browser localStorage persistence for Typelytics attempts and user preferences.
 */

const ATTEMPTS_KEY = "typelytics_attempts_v1";
const SETTINGS_KEY = "typelytics_settings_v1";
const MAX_STORED_ATTEMPTS = 100;

export const DEFAULT_SETTINGS = {
  learnerName: "Student",
  targetWpm: 65,
  passageFont: "mono", // "mono" | "sans"
  smoothCaret: true,
  keySound: false,
  autoShowResults: true
};

/**
 * Loads saved attempts sorted chronologically (oldest -> newest) or returns [].
 * @returns {Array}
 */
export function loadAttempts() {
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        Number.isFinite(item.wpm) &&
        Number.isFinite(item.accuracy)
    );
  } catch {
    return [];
  }
}

/**
 * Saves a newly completed attempt and returns the updated list.
 * @param {object} attempt
 * @returns {Array}
 */
export function saveAttempt(attempt) {
  const existing = loadAttempts();
  const next = [...existing, attempt].slice(-MAX_STORED_ATTEMPTS);
  try {
    window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors gracefully
  }
  return next;
}

/**
 * Clears all saved attempts from localStorage.
 */
export function clearAttempts() {
  try {
    window.localStorage.removeItem(ATTEMPTS_KEY);
  } catch {
    // Ignore
  }
  return [];
}

/**
 * Loads user settings merged with defaults.
 * @returns {typeof DEFAULT_SETTINGS}
 */
export function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { ...DEFAULT_SETTINGS };
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      targetWpm: Math.max(20, Math.min(200, Number(parsed.targetWpm) || DEFAULT_SETTINGS.targetWpm)),
      passageFont: parsed.passageFont === "sans" ? "sans" : "mono"
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

/**
 * Persists user settings to localStorage.
 * @param {typeof DEFAULT_SETTINGS} settings
 */
export function saveSettings(settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}
