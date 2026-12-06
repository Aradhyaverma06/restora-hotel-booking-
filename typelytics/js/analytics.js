/**
 * Pure calculation and analytics utilities for Typelytics.
 * Formulas:
 * - WPM = correctly typed characters / 5 / elapsed time in minutes
 * - Accuracy = correct characters / total typed characters * 100
 * - Longest mistake-free streak = longest consecutive sequence of correctly typed chars before an error resets it
 * - Mistyped-letter analytics = count of expected alphabetic letters [a-z] for each wrong character
 */

/**
 * Computes Words Per Minute safely (never NaN or Infinity).
 * @param {number} correctChars
 * @param {number} elapsedMs
 * @returns {number} Rounded integer WPM >= 0
 */
export function computeWpm(correctChars, elapsedMs) {
  if (!Number.isFinite(correctChars) || correctChars <= 0) return 0;
  if (!Number.isFinite(elapsedMs) || elapsedMs < 250) return 0;
  const elapsedMinutes = elapsedMs / 60000;
  if (elapsedMinutes <= 0) return 0;
  const raw = correctChars / 5 / elapsedMinutes;
  return Number.isFinite(raw) ? Math.max(0, Math.round(raw)) : 0;
}

/**
 * Computes accuracy percentage safely (0..100).
 * @param {number} correctKeystrokes
 * @param {number} totalKeystrokes
 * @param {boolean} [isBeforeStart=false]
 * @returns {number} Rounded to 1 decimal place
 */
export function computeAccuracy(correctKeystrokes, totalKeystrokes, isBeforeStart = false) {
  if (!Number.isFinite(totalKeystrokes) || totalKeystrokes <= 0) {
    return isBeforeStart ? 100 : 0;
  }
  const safeCorrect = Math.max(0, Math.min(correctKeystrokes, totalKeystrokes));
  const pct = (safeCorrect / totalKeystrokes) * 100;
  if (!Number.isFinite(pct)) return 0;
  return Math.round(pct * 10) / 10;
}

/**
 * Converts a mistyped-letter frequency map into a sorted descending array.
 * Ignores non-alphabetic keys and zero counts.
 * @param {Record<string, number>} letterMap
 * @returns {Array<{ letter: string, count: number }>}
 */
export function rankMistypedLetters(letterMap = {}) {
  return Object.entries(letterMap)
    .filter(([ch, count]) => /^[a-z]$/i.test(ch) && Number.isFinite(count) && count > 0)
    .map(([ch, count]) => ({ letter: ch.toLowerCase(), count }))
    .sort((a, b) => b.count - a.count || a.letter.localeCompare(b.letter));
}

/**
 * Determines which single result card deserves the crimson hero spotlight.
 * @param {{ wpm: number, accuracy: number, longestStreak: number }} attempt
 * @param {Array} previousAttempts
 * @returns {"wpm" | "accuracy" | "streak"}
 */
export function getHighlightMetric(attempt, previousAttempts = []) {
  const prevBestWpm = previousAttempts.reduce((max, item) => Math.max(max, item.wpm || 0), 0);
  if (attempt.wpm > 0 && attempt.wpm >= prevBestWpm && previousAttempts.length > 0) {
    return "wpm";
  }
  if (attempt.accuracy >= 96) {
    return "accuracy";
  }
  if (attempt.longestStreak >= 40 && attempt.wpm < 45) {
    return "streak";
  }
  return attempt.wpm >= 50 ? "wpm" : "accuracy";
}

/**
 * Builds an encouraging, actionable insight tailored to the attempt.
 * @param {object} attempt
 * @returns {string}
 */
export function generateInsight(attempt) {
  if (!attempt || attempt.totalTypedChars === 0) {
    return "Start typing whenever you're ready — every completed attempt reveals your speed rhythm and tricky letters.";
  }

  const ranked = rankMistypedLetters(attempt.mistypedLetters);
  const top = ranked[0];

  if (attempt.totalErrors === 0) {
    return `Clean precision! You typed ${attempt.correctChars} characters with zero errors and a ${attempt.longestStreak}-character streak. Try a harder passage next.`;
  }

  if (top) {
    const second = ranked[1];
    const times = top.count === 1 ? "1 time" : `${top.count} times`;
    if (second && attempt.accuracy < 92) {
      return `You mistyped '${top.letter}' most often (${times}), followed by '${second.letter}'. Try a short focused practice round for those keys.`;
    }
    return `You mistyped '${top.letter}' most often (${times}). Try a short focused practice round for that key to sharpen muscle memory.`;
  }

  if (attempt.accuracy >= 97) {
    return `Strong ${attempt.accuracy}% accuracy at ${attempt.wpm} WPM. Keep this steady cadence and push slightly faster on familiar words.`;
  }

  return `You reached ${attempt.wpm} WPM with a ${attempt.longestStreak}-character mistake-free streak. Slowing slightly on tricky punctuation will lift accuracy.`;
}

/**
 * Aggregates historical attempts for the Progress view.
 * @param {Array} attempts
 */
export function aggregateHistoryStats(attempts = []) {
  if (!attempts.length) {
    return {
      totalAttempts: 0,
      avgWpm: 0,
      avgAccuracy: 0,
      bestWpm: 0,
      bestStreak: 0,
      topMistypedLetters: []
    };
  }

  let sumWpm = 0;
  let sumAcc = 0;
  let bestWpm = 0;
  let bestStreak = 0;
  const combinedLetters = {};

  for (const a of attempts) {
    const wpm = Number.isFinite(a.wpm) ? a.wpm : 0;
    const acc = Number.isFinite(a.accuracy) ? a.accuracy : 0;
    const streak = Number.isFinite(a.longestStreak) ? a.longestStreak : 0;

    sumWpm += wpm;
    sumAcc += acc;
    if (wpm > bestWpm) bestWpm = wpm;
    if (streak > bestStreak) bestStreak = streak;

    if (a.mistypedLetters && typeof a.mistypedLetters === "object") {
      for (const [ch, count] of Object.entries(a.mistypedLetters)) {
        if (/^[a-z]$/i.test(ch) && Number.isFinite(count) && count > 0) {
          const lower = ch.toLowerCase();
          combinedLetters[lower] = (combinedLetters[lower] || 0) + count;
        }
      }
    }
  }

  return {
    totalAttempts: attempts.length,
    avgWpm: Math.round(sumWpm / attempts.length),
    avgAccuracy: Math.round((sumAcc / attempts.length) * 10) / 10,
    bestWpm,
    bestStreak,
    topMistypedLetters: rankMistypedLetters(combinedLetters)
  };
}

/**
 * Formats seconds cleanly for timers and result cards.
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatDuration(totalSeconds) {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, "0")}s`;
}

/**
 * Formats milliseconds as mm:ss for live timer display.
 * @param {number} ms
 * @returns {string}
 */
export function formatClock(ms) {
  const safeSecs = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(safeSecs / 60);
  const secs = safeSecs % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Formats elapsed milliseconds as m:ss for passage-completion timer.
 * @param {number} ms
 * @returns {string}
 */
export function formatElapsedClock(ms) {
  const safeSecs = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(safeSecs / 60);
  const secs = safeSecs % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Formats an ISO timestamp for attempt history rows.
 * @param {string} isoString
 * @returns {string}
 */
export function formatAttemptDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Just now";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}
