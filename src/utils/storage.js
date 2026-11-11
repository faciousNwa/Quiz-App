import { INITIAL_QUESTIONS } from "../data/defaultQuestions";

const KEYS = {
  CUSTOM_QUESTIONS: "quizapp_custom_questions",
  STATS_HISTORY: "quizapp_stats_history",
  SETTINGS: "quizapp_settings",
  BOOKMARKS: "quizapp_bookmarks",
  ACHIEVEMENTS: "quizapp_achievements",
};

export const ALL_ACHIEVEMENTS = [
  { id: "first_win", title: "First Steps", desc: "Complete your first quiz session", icon: "Flag" },
  { id: "streak_5", title: "On Fire", desc: "Reach a 5x answer streak", icon: "Flame" },
  { id: "streak_10", title: "Unstoppable", desc: "Reach a 10x answer streak", icon: "Zap" },
  { id: "speed_demon", title: "Lightning Reflexes", desc: "Answer correctly with >=12s left on clock", icon: "Timer" },
  { id: "perfect_100", title: "Flawless Mastery", desc: "Achieve 100% accuracy in a quiz", icon: "Crown" },
  { id: "deck_creator", title: "Deck Architect", desc: "Create or edit a custom question in your deck", icon: "FolderPlus" },
  { id: "live_explorer", title: "World Explorer", desc: "Complete a Live Online API quiz", icon: "Globe" },
  { id: "score_1000", title: "High Roller", desc: "Score 1,000+ points in a single match", icon: "Trophy" },
];

export function loadAchievements() {
  try {
    const raw = localStorage.getItem(KEYS.ACHIEVEMENTS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to load achievements", e);
    return [];
  }
}

export function unlockAchievement(achievementId) {
  try {
    const unlocked = loadAchievements();
    if (!unlocked.includes(achievementId)) {
      const updated = [...unlocked, achievementId];
      localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(updated));
      return { isNew: true, updated };
    }
    return { isNew: false, updated: unlocked };
  } catch (e) {
    console.error("Failed to unlock achievement", e);
    return { isNew: false, updated: [] };
  }
}

/**
 * Loads user questions from localStorage.
 * If empty on first launch, seeds from the initial questions pack so every question
 * is immediately dynamic, editable, and deletable by the user!
 */
export function loadCustomQuestions() {
  try {
    const raw = localStorage.getItem(KEYS.CUSTOM_QUESTIONS);
    if (raw !== null) {
      return JSON.parse(raw);
    }
    // First time initialization: seed into browser database
    localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(INITIAL_QUESTIONS));
    return INITIAL_QUESTIONS;
  } catch (e) {
    console.error("Failed to load custom questions", e);
    return INITIAL_QUESTIONS || [];
  }
}

export function saveCustomQuestions(questions) {
  try {
    localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions));
  } catch (e) {
    console.error("Failed to save custom questions", e);
  }
}

export function resetCustomQuestionsToDefault() {
  try {
    localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(INITIAL_QUESTIONS));
    return INITIAL_QUESTIONS;
  } catch (e) {
    console.error("Failed to reset custom questions", e);
    return [];
  }
}

export function loadStatsHistory() {
  try {
    const raw = localStorage.getItem(KEYS.STATS_HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to load stats history", e);
    return [];
  }
}

export function recordQuizSession(session) {
  try {
    const history = loadStatsHistory();
    const updated = [
      {
        ...session,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
      },
      ...history,
    ].slice(0, 50); // keep last 50 games
    localStorage.setItem(KEYS.STATS_HISTORY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Failed to record quiz session", e);
    return [];
  }
}

export function clearStatsHistory() {
  try {
    localStorage.removeItem(KEYS.STATS_HISTORY);
  } catch (e) {
    console.error("Failed to clear stats history", e);
  }
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    const defaults = {
      soundEnabled: true,
      theme: "nebula", // 'nebula' | 'cyberpunk' | 'sunset' | 'aurora'
      timerDuration: 15, // seconds per question
      isZenMode: false,
    };
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch (e) {
    console.error("Failed to load settings", e);
    return { soundEnabled: true, theme: "nebula", timerDuration: 15, isZenMode: false };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save settings", e);
  }
}

export function loadBookmarks() {
  try {
    const raw = localStorage.getItem(KEYS.BOOKMARKS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Failed to load bookmarks", e);
    return [];
  }
}

export function toggleBookmark(questionId) {
  try {
    const bookmarks = loadBookmarks();
    let updated;
    if (bookmarks.includes(questionId)) {
      updated = bookmarks.filter((id) => id !== questionId);
    } else {
      updated = [...bookmarks, questionId];
    }
    localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Failed to toggle bookmark", e);
    return [];
  }
}
