import { useState, useEffect, useMemo, useCallback } from "react";
import Navbar from "./components/Navbar";
import StartScreen from "./components/StartScreen";
import QuizScreen from "./components/QuizScreen";
import ResultScreen from "./components/ResultScreen";
import QuestionManagerModal from "./components/QuestionManagerModal";
import StatsModal from "./components/StatsModal";
import KeyboardShortcutsModal from "./components/KeyboardShortcutsModal";
import Toast from "./components/Toast";

import { CATEGORIES } from "./data/defaultQuestions";
import { fetchLiveQuestions } from "./services/quizApi";
import { getDeveloperQuestions } from "./services/developerQuizService";
import { soundFx } from "./utils/soundEffects";
import {
  loadCustomQuestions,
  saveCustomQuestions,
  resetCustomQuestionsToDefault,
  loadStatsHistory,
  recordQuizSession,
  clearStatsHistory,
  loadSettings,
  saveSettings,
  loadBookmarks,
  toggleBookmark as storageToggleBookmark,
  loadAchievements,
  unlockAchievement as storageUnlockAchievement,
  ALL_ACHIEVEMENTS,
} from "./utils/storage";

import "./App.css";

export default function App() {
  // App navigation state: 'start' | 'quiz' | 'result'
  const [screen, setScreen] = useState("start");

  // User persistent data
  const [customQuestions, setCustomQuestions] = useState(loadCustomQuestions);
  const [statsHistory, setStatsHistory] = useState(loadStatsHistory);
  const [bookmarks, setBookmarks] = useState(loadBookmarks);
  const [achievements, setAchievements] = useState(loadAchievements);

  // Settings
  const initialSettings = useMemo(() => loadSettings(), []);
  const [soundEnabled, setSoundEnabled] = useState(
    initialSettings.soundEnabled,
  );
  const [theme, setTheme] = useState(initialSettings.theme);
  const [isZenMode, setIsZenMode] = useState(initialSettings.isZenMode);
  const [timerDuration] = useState(initialSettings.timerDuration || 15);

  // Game configuration
  const [questionSource, setQuestionSource] = useState("dev"); // 'dev' | 'live' | 'custom'
  const [selectedCategory, setSelectedCategory] = useState("all-dev"); // "all-dev" for developer, "0" for live, "custom" for custom deck
  const [difficulty, setDifficulty] = useState("all");
  const [questionCount, setQuestionCount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);

  // Active quiz session state
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [resultData, setResultData] = useState(null);

  // Modals & Toasts
  const [isQuestionManagerOpen, setIsQuestionManagerOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Apply sound controller state
  useEffect(() => {
    soundFx.setMuted(!soundEnabled);
  }, [soundEnabled]);

  // Apply theme attribute to root
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveSettings({ soundEnabled, theme, isZenMode, timerDuration });
  }, [theme, soundEnabled, isZenMode, timerDuration]);

  // Toast Helper
  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3800);
  }, []);

  // Unlock achievement helper
  const tryUnlockAchievement = useCallback(
    (id) => {
      const { isNew, updated } = storageUnlockAchievement(id);
      if (isNew) {
        setAchievements(updated);
        soundFx.playAchievement();
        const found = ALL_ACHIEVEMENTS.find((a) => a.id === id);
        showToast(
          `🏆 Achievement Unlocked: ${found ? found.title : "New Honor"}!`,
          "success",
        );
      }
    },
    [showToast],
  );

  // Global Keyboard shortcuts listener
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")
        return;

      if (e.key === "?") {
        e.preventDefault();
        soundFx.playPop();
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsQuestionManagerOpen(false);
        setIsStatsOpen(false);
        setIsShortcutsOpen(false);
      } else if (e.key.toLowerCase() === "m") {
        setSoundEnabled((prev) => {
          const next = !prev;
          soundFx.setMuted(!next);
          if (next) soundFx.playPop();
          return next;
        });
      } else if (e.key.toLowerCase() === "t") {
        const themes = ["nebula", "cyberpunk", "sunset", "aurora"];
        setTheme((prev) => {
          const nextIndex = (themes.indexOf(prev) + 1) % themes.length;
          soundFx.playPop();
          return themes[nextIndex];
        });
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  // Offline questions pool is whatever is in your customizable deck!
  const allQuestionsPool = useMemo(() => {
    return customQuestions;
  }, [customQuestions]);

  // Filtered offline questions based on selected category & difficulty
  const eligibleQuestions = useMemo(() => {
    return allQuestionsPool.filter((q) => {
      if (selectedCategory === "custom") {
        if (!q.isCustom) return false;
      } else if (selectedCategory !== "all" && selectedCategory !== "0") {
        if (q.category !== selectedCategory) return false;
      }

      if (difficulty !== "all") {
        if (q.difficulty !== difficulty) return false;
      }

      return true;
    });
  }, [allQuestionsPool, selectedCategory, difficulty]);

  // Fisher-Yates shuffle algorithm
  const shuffleArray = (array) => {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Launch Quiz
  const handleStartQuiz = async (customQuestionSet = null) => {
    if (customQuestionSet && Array.isArray(customQuestionSet)) {
      setActiveQuestions(customQuestionSet);
      setScreen("quiz");
      return;
    }

    if (questionSource === "dev") {
      try {
        setIsLoading(true);
        const devQuestions = await getDeveloperQuestions({
          topicId: selectedCategory,
          difficulty,
          amount: questionCount,
        });

        if (!devQuestions || devQuestions.length === 0) {
          throw new Error("No developer questions found for this topic.");
        }

        setActiveQuestions(devQuestions);
        setScreen("quiz");
        showToast(
          `Loaded ${devQuestions.length} software engineering questions! 💻`,
          "success",
        );
      } catch (err) {
        showToast(
          err.message || "Failed to load developer questions.",
          "error",
        );
      } finally {
        setIsLoading(false);
      }
      return;
    }

    if (questionSource === "live") {
      // Guard: detect offline before even attempting a fetch
      if (!navigator.onLine) {
        showToast(
          "You're offline. Switch to Developer or Custom mode to play without internet.",
          "error",
        );
        return;
      }
      try {
        setIsLoading(true);
        const liveQuestions = await fetchLiveQuestions({
          amount: questionCount,
          categoryId: selectedCategory,
          difficulty,
        });

        if (!liveQuestions || liveQuestions.length === 0) {
          throw new Error("No live questions returned. Try changing filters.");
        }

        setActiveQuestions(liveQuestions);
        setScreen("quiz");
        showToast(
          `Loaded ${liveQuestions.length} live questions from OpenTDB! 🌐`,
          "success",
        );
      } catch (err) {
        showToast(
          `${err.message || "Could not reach live API."} Falling back to developer questions.`,
          "error",
        );
        // Fallback to dev questions
        const fallback = await getDeveloperQuestions({
          topicId: "all-dev",
          amount: questionCount,
        });
        setActiveQuestions(fallback);
        setScreen("quiz");
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // Custom Deck Mode
    if (eligibleQuestions.length === 0) {
      showToast(
        "No questions found in your custom deck. Create one in the Deck Manager!",
        "error",
      );
      return;
    }

    const shuffled = shuffleArray(eligibleQuestions);
    const batch = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    setActiveQuestions(batch);
    setScreen("quiz");
  };

  // Finish Quiz
  const handleFinishQuiz = (data) => {
    setResultData(data);
    const sessionRecord = {
      score: data.score,
      maxStreak: data.maxStreak,
      totalQuestions: data.totalQuestions,
      userAnswers: data.userAnswers,
      category: selectedCategory,
      difficulty,
      isZenMode,
      source: questionSource,
    };
    const updatedHistory = recordQuizSession(sessionRecord);
    setStatsHistory(updatedHistory);

    // Achievements Evaluation
    tryUnlockAchievement("first_win");
    if (data.maxStreak >= 5) tryUnlockAchievement("streak_5");
    if (data.maxStreak >= 10) tryUnlockAchievement("streak_10");
    if (data.score >= 1000) tryUnlockAchievement("score_1000");

    const allCorrect =
      data.userAnswers.length >= 5 &&
      data.userAnswers.every((a) => a.isCorrect);
    if (allCorrect) tryUnlockAchievement("perfect_100");

    if (questionSource === "live") tryUnlockAchievement("live_explorer");

    // Speed demon check
    const answeredFast = data.userAnswers.some(
      (a) => a.isCorrect && a.pointsEarned > 200,
    );
    if (answeredFast) tryUnlockAchievement("speed_demon");

    setScreen("result");
  };

  // Restart Quiz
  const handleRestart = () => {
    handleStartQuiz();
  };

  // Return to home start screen
  const handleGoHome = () => {
    setScreen("start");
  };

  // Toggle Bookmark
  const handleToggleBookmark = (id) => {
    const updated = storageToggleBookmark(id);
    setBookmarks(updated);
    const isNowBookmarked = updated.includes(id);
    showToast(
      isNowBookmarked
        ? "Question saved to bookmarks ⭐"
        : "Question removed from bookmarks",
      "info",
    );
  };

  // Save custom questions
  const handleSaveCustomQuestions = (updatedList) => {
    setCustomQuestions(updatedList);
    saveCustomQuestions(updatedList);
    tryUnlockAchievement("deck_creator");
  };

  // Reset custom questions to initial starter deck
  const handleResetToDefaultDeck = () => {
    const reset = resetCustomQuestionsToDefault();
    setCustomQuestions(reset);
  };

  // Clear history
  const handleClearHistory = () => {
    clearStatsHistory();
    setStatsHistory([]);
  };

  // Aggregated player summary stats
  const playerStats = useMemo(() => {
    let highScore = 0;
    let bestStreak = 0;
    let totalQuestions = 0;
    let totalCorrect = 0;

    statsHistory.forEach((s) => {
      if (s.score > highScore) highScore = s.score;
      if (s.maxStreak > bestStreak) bestStreak = s.maxStreak;
      totalQuestions += s.totalQuestions || 0;
      if (s.userAnswers) {
        totalCorrect += s.userAnswers.filter((a) => a.isCorrect).length;
      }
    });

    const accuracy =
      totalQuestions > 0
        ? Math.round((totalCorrect / totalQuestions) * 100)
        : 0;

    return {
      highScore,
      bestStreak,
      accuracy,
      totalQuizzes: statsHistory.length,
    };
  }, [statsHistory]);

  return (
    <div className="app-layout">
      {/* Dynamic Background Glow Canvas */}
      <div className="ambient-background">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
      </div>

      {/* Persistent Glass Navigation */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onOpenStats={() => setIsStatsOpen(true)}
        onOpenQuestions={() => setIsQuestionManagerOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onGoHome={handleGoHome}
        customQuestionsCount={customQuestions.length}
      />

      {/* Main Interactive Screen */}
      <main className="main-content">
        {screen === "start" && (
          <StartScreen
            questionSource={questionSource}
            setQuestionSource={setQuestionSource}
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            questionCount={questionCount}
            setQuestionCount={setQuestionCount}
            isZenMode={isZenMode}
            setIsZenMode={setIsZenMode}
            isLoading={isLoading}
            onStartQuiz={handleStartQuiz}
            totalAvailableQuestions={eligibleQuestions.length}
            stats={playerStats}
            onOpenQuestionManager={() => setIsQuestionManagerOpen(true)}
            customQuestionsCount={customQuestions.length}
          />
        )}

        {screen === "quiz" && (
          <QuizScreen
            questions={activeQuestions}
            isZenMode={isZenMode}
            timerDuration={timerDuration}
            onFinishQuiz={handleFinishQuiz}
            onQuitQuiz={handleGoHome}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {screen === "result" && resultData && (
          <ResultScreen
            resultData={resultData}
            onRestart={handleRestart}
            onGoHome={handleGoHome}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Modals */}
      <QuestionManagerModal
        isOpen={isQuestionManagerOpen}
        onClose={() => setIsQuestionManagerOpen(false)}
        customQuestions={customQuestions}
        onSaveCustomQuestions={handleSaveCustomQuestions}
        onResetToDefaultDeck={handleResetToDefaultDeck}
        onShowToast={showToast}
      />

      <StatsModal
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        history={statsHistory}
        onClearHistory={handleClearHistory}
        onShowToast={showToast}
        achievements={achievements}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
      {/* Testing a quick edit/update to see if it works */}
      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
