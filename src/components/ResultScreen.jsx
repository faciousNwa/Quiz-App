import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { 
  Trophy, 
  RotateCcw, 
  Home, 
  Share2, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Bookmark, 
  BookmarkCheck,
  Sparkles
} from "lucide-react";
import { soundFx } from "../utils/soundEffects";

export default function ResultScreen({
  resultData,
  onRestart,
  onGoHome,
  bookmarks,
  onToggleBookmark,
  onShowToast,
}) {
  const { score, maxStreak, userAnswers, totalQuestions } = resultData;
  const [activeFilter, setActiveFilter] = useState("all"); // 'all' | 'wrong' | 'bookmarked'

  const correctCount = userAnswers.filter((a) => a.isCorrect).length;
  const accuracy = Math.round((correctCount / totalQuestions) * 100);

  // Trigger celebratory confetti & victory sound on mount
  useEffect(() => {
    soundFx.playVictory();

    // Multi-burst confetti
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ["#8b5cf6", "#ec4899", "#3b82f6"],
    });
    fire(0.2, {
      spread: 60,
      colors: ["#10b981", "#3b82f6", "#f59e0b"],
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  // Compute Rank Title
  let rankTitle = "Novice Explorer";
  let rankColor = "#94a3b8";
  let rankMessage = "Keep practicing and you'll unlock true mastery!";

  if (accuracy === 100) {
    rankTitle = "Legendary Grandmaster 👑";
    rankColor = "#f59e0b";
    rankMessage = "Flawless victory! You answered every single challenge with perfection.";
  } else if (accuracy >= 80) {
    rankTitle = "Principal Engineer ⚡";
    rankColor = "#8b5cf6";
    rankMessage = "Phenomenal performance! Your technical instincts are razor sharp.";
  } else if (accuracy >= 60) {
    rankTitle = "Senior Specialist 🚀";
    rankColor = "#3b82f6";
    rankMessage = "Great job! A solid foundation with just a few edge cases to polish.";
  } else if (accuracy >= 40) {
    rankTitle = "Aspiring Developer 💡";
    rankColor = "#10b981";
    rankMessage = "Good attempt! Review the explanations below to turn mistakes into strengths.";
  }

  // Filtered review list
  const filteredAnswers = userAnswers.filter((item) => {
    if (activeFilter === "wrong") return !item.isCorrect;
    if (activeFilter === "bookmarked") return bookmarks.includes(item.questionId);
    return true;
  });

  // Share score generator
  const handleShare = () => {
    soundFx.playPop();
    const shareText = `🎯 QUIZORA SCORECARD\n🏆 Rank: ${rankTitle}\n⭐ Score: ${score} pts\n📊 Accuracy: ${accuracy}% (${correctCount}/${totalQuestions})\n🔥 Max Streak: ${maxStreak}x\n\nTest your knowledge on Quizora!`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).then(() => {
        onShowToast("Result summary copied to clipboard! 📋", "success");
      });
    }
  };

  return (
    <div className="screen-container result-screen-fade">
      {/* Result Hero Card */}
      <div className="glass-card result-hero-card">
        <div className="result-badge-halo">
          <Trophy className="w-12 h-12 text-amber-400 trophy-glow" />
        </div>

        <div className="rank-tag" style={{ borderColor: rankColor, color: rankColor }}>
          {rankTitle}
        </div>

        <h1 className="result-headline">Quiz Completed!</h1>
        <p className="result-submessage">{rankMessage}</p>

        {/* Big Score Cards Grid */}
        <div className="result-metrics-grid">
          <div className="metric-box">
            <span className="metric-value gradient-text">{score}</span>
            <span className="metric-label">Total Points</span>
          </div>

          <div className="metric-box">
            <span className="metric-value text-emerald-400">{accuracy}%</span>
            <span className="metric-label">Accuracy Rate</span>
          </div>

          <div className="metric-box">
            <span className="metric-value text-sky-400">
              {correctCount} / {totalQuestions}
            </span>
            <span className="metric-label">Correct Answers</span>
          </div>

          <div className="metric-box">
            <span className="metric-value text-amber-400">{maxStreak}x</span>
            <span className="metric-label">Highest Streak</span>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="result-actions-row">
          <button
            className="action-pill-btn btn-primary"
            onClick={() => {
              soundFx.playPop();
              onRestart();
            }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Quiz</span>
          </button>

          <button
            className="action-pill-btn btn-secondary"
            onClick={handleShare}
          >
            <Share2 className="w-4 h-4" />
            <span>Share Result</span>
          </button>

          <button
            className="action-pill-btn btn-outline"
            onClick={() => {
              soundFx.playPop();
              onGoHome();
            }}
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* Review & Breakdown Section */}
      <div className="glass-card review-card">
        <div className="review-header">
          <div>
            <h3 className="review-title">Detailed Answers Breakdown</h3>
            <p className="review-subtitle">Review each question and master the concepts</p>
          </div>

          {/* Filter Pills */}
          <div className="review-filters">
            <button
              className={`filter-btn ${activeFilter === "all" ? "filter-active" : ""}`}
              onClick={() => {
                soundFx.playPop();
                setActiveFilter("all");
              }}
            >
              All ({userAnswers.length})
            </button>
            <button
              className={`filter-btn ${activeFilter === "wrong" ? "filter-active" : ""}`}
              onClick={() => {
                soundFx.playPop();
                setActiveFilter("wrong");
              }}
            >
              Mistakes ({userAnswers.filter((a) => !a.isCorrect).length})
            </button>
            <button
              className={`filter-btn ${activeFilter === "bookmarked" ? "filter-active" : ""}`}
              onClick={() => {
                soundFx.playPop();
                setActiveFilter("bookmarked");
              }}
            >
              Bookmarked ({userAnswers.filter((a) => bookmarks.includes(a.questionId)).length})
            </button>
          </div>
        </div>

        {/* Review List */}
        <div className="review-list">
          {filteredAnswers.length === 0 ? (
            <div className="empty-review">
              <Sparkles className="w-8 h-8 text-accent" />
              <p>No questions match the selected filter!</p>
            </div>
          ) : (
            filteredAnswers.map((item, idx) => {
              const isItemBookmarked = bookmarks.includes(item.questionId);

              return (
                <div
                  key={idx}
                  className={`review-item ${item.isCorrect ? "review-correct" : "review-incorrect"}`}
                >
                  <div className="review-item-header">
                    <div className="review-status-badge">
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span className="text-emerald-400">Correct (+{item.pointsEarned} pts)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-400" />
                          <span className="text-rose-400">
                            {item.isSkipped ? "Skipped" : "Incorrect"}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      className="bookmark-review-btn"
                      onClick={() => {
                        soundFx.playPop();
                        onToggleBookmark(item.questionId);
                      }}
                      title={isItemBookmarked ? "Remove Bookmark" : "Bookmark this question"}
                    >
                      {isItemBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-amber-400" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-muted" />
                      )}
                    </button>
                  </div>

                  <h4 className="review-question">{item.question}</h4>

                  {item.code && (
                    <pre className="review-code-block">
                      <code>{item.code}</code>
                    </pre>
                  )}

                  <div className="review-answers-grid">
                    <div className={`answer-pill ${item.isCorrect ? "pill-user-correct" : "pill-user-wrong"}`}>
                      <span className="answer-type">Your Choice:</span>
                      <span className="answer-text">{item.selected}</span>
                    </div>

                    {!item.isCorrect && (
                      <div className="answer-pill pill-actual-correct">
                        <span className="answer-type">Correct Answer:</span>
                        <span className="answer-text">{item.correct}</span>
                      </div>
                    )}
                  </div>

                  {item.explanation && (
                    <div className="review-explanation">
                      <HelpCircle className="w-4 h-4 text-accent shrink-0" />
                      <p>{item.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
