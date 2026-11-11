import { useState } from "react";
import { 
  X, 
  BarChart3, 
  Trophy, 
  Flame, 
  Target, 
  Clock, 
  Trash2, 
  Calendar,
  CheckCircle2,
  Award,
  Lock,
  Flag,
  Zap,
  Timer,
  Crown,
  FolderPlus,
  Globe
} from "lucide-react";
import { soundFx } from "../utils/soundEffects";
import { ALL_ACHIEVEMENTS } from "../utils/storage";

export default function StatsModal({
  isOpen,
  onClose,
  history,
  onClearHistory,
  onShowToast,
  achievements = [],
}) {
  const [activeTab, setActiveTab] = useState("stats"); // 'stats' | 'achievements'

  if (!isOpen) return null;

  // Aggregate stats calculations
  const totalQuizzes = history.length;
  let totalQuestionsAnswered = 0;
  let totalCorrect = 0;
  let highestScore = 0;
  let bestStreak = 0;

  history.forEach((session) => {
    totalQuestionsAnswered += session.totalQuestions || 0;
    const correctInSession = session.userAnswers
      ? session.userAnswers.filter((a) => a.isCorrect).length
      : 0;
    totalCorrect += correctInSession;
    if (session.score > highestScore) highestScore = session.score;
    if (session.maxStreak > bestStreak) bestStreak = session.maxStreak;
  });

  const overallAccuracy =
    totalQuestionsAnswered > 0
      ? Math.round((totalCorrect / totalQuestionsAnswered) * 100)
      : 0;

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear your entire game history? This cannot be undone.")) {
      soundFx.playPop();
      onClearHistory();
      onShowToast("Game history cleared.", "info");
    }
  };

  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Recent";
    }
  };

  const getAchievementIcon = (iconName, isUnlocked) => {
    const className = `w-5 h-5 ${isUnlocked ? "text-amber-400" : "text-muted"}`;
    switch (iconName) {
      case "Flag":
        return <Flag className={className} />;
      case "Flame":
        return <Flame className={className} />;
      case "Zap":
        return <Zap className={className} />;
      case "Timer":
        return <Timer className={className} />;
      case "Crown":
        return <Crown className={className} />;
      case "FolderPlus":
        return <FolderPlus className={className} />;
      case "Globe":
        return <Globe className={className} />;
      default:
        return <Trophy className={className} />;
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <BarChart3 className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="modal-heading">Player Profile & Records</h3>
              <p className="modal-subheading">Track your progress, history, and unlocked achievements</p>
            </div>
          </div>
          <button
            className="modal-close-btn"
            onClick={() => {
              soundFx.playPop();
              onClose();
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="modal-tabs">
          <button
            className={`modal-tab ${activeTab === "stats" ? "tab-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              setActiveTab("stats");
            }}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Statistics & Matches</span>
          </button>
          <button
            className={`modal-tab ${activeTab === "achievements" ? "tab-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              setActiveTab("achievements");
            }}
          >
            <Award className="w-4 h-4" />
            <span>Achievements ({achievements.length}/{ALL_ACHIEVEMENTS.length})</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="modal-content">
          {activeTab === "stats" ? (
            <>
              {/* Lifetime stats grid */}
              <div className="stats-lifetime-grid">
                <div className="stat-box">
                  <div className="stat-icon-wrap text-amber-400">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="stat-val gradient-text">{highestScore}</div>
                  <div className="stat-name">High Score</div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon-wrap text-emerald-400">
                    <Target className="w-5 h-5" />
                  </div>
                  <div className="stat-val text-emerald-400">{overallAccuracy}%</div>
                  <div className="stat-name">Overall Accuracy</div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon-wrap text-rose-400">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div className="stat-val text-rose-400">{bestStreak}x</div>
                  <div className="stat-name">Best Streak</div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon-wrap text-sky-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="stat-val text-sky-400">{totalQuizzes}</div>
                  <div className="stat-name">Quizzes Completed</div>
                </div>
              </div>

              {/* Match History Table */}
              <div className="history-section">
                <div className="history-header">
                  <h4 className="history-title">Recent Quiz Matches</h4>
                  {history.length > 0 && (
                    <button
                      className="clear-history-btn"
                      onClick={handleClear}
                      title="Clear all past match history"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear History</span>
                    </button>
                  )}
                </div>

                {history.length === 0 ? (
                  <div className="empty-history">
                    <Clock className="w-8 h-8 text-muted" />
                    <p>No matches recorded yet. Complete a quiz to start building your record!</p>
                  </div>
                ) : (
                  <div className="history-list">
                    {history.map((item, idx) => {
                      const itemCorrect = item.userAnswers
                        ? item.userAnswers.filter((a) => a.isCorrect).length
                        : 0;
                      const itemAcc =
                        item.totalQuestions > 0
                          ? Math.round((itemCorrect / item.totalQuestions) * 100)
                          : 0;

                      return (
                        <div key={item.id || idx} className="history-row">
                          <div className="history-row-left">
                            <div className="history-date">
                              <Calendar className="w-3.5 h-3.5 text-muted" />
                              <span>{formatDate(item.timestamp)}</span>
                            </div>
                            <span className="history-category-pill">
                              {item.category?.toUpperCase() || "MIXED"}
                            </span>
                          </div>

                          <div className="history-row-right">
                            <div className="history-stat-tag">
                              <span className="text-muted">Accuracy:</span>
                              <span className={itemAcc >= 70 ? "text-emerald-400" : "text-rose-400"}>
                                {itemAcc}% ({itemCorrect}/{item.totalQuestions})
                              </span>
                            </div>

                            <div className="history-score-pill">
                              <span>{item.score} pts</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Achievements Tab */
            <div className="achievements-section">
              <div className="achievements-header-note">
                <span>Unlock special honors and badges as you master trivia!</span>
                <span className="achievements-progress-tag">
                  {Math.round((achievements.length / ALL_ACHIEVEMENTS.length) * 100)}% Complete
                </span>
              </div>

              <div className="achievements-grid">
                {ALL_ACHIEVEMENTS.map((ach) => {
                  const isUnlocked = achievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`achievement-card ${isUnlocked ? "achievement-unlocked" : "achievement-locked"}`}
                    >
                      <div className="achievement-icon-circle">
                        {isUnlocked ? (
                          getAchievementIcon(ach.icon, true)
                        ) : (
                          <Lock className="w-4 h-4 text-muted" />
                        )}
                      </div>

                      <div className="achievement-details">
                        <div className="achievement-title-row">
                          <span className="achievement-title">{ach.title}</span>
                          {isUnlocked && <span className="unlocked-badge">UNLOCKED</span>}
                        </div>
                        <p className="achievement-desc">{ach.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
