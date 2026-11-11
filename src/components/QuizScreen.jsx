import { useState, useEffect, useCallback } from "react";
import { 
  Clock, 
  Flame, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Award, 
  Bookmark, 
  BookmarkCheck, 
  Split, 
  SkipForward, 
  Copy, 
  Check, 
  ArrowLeft 
} from "lucide-react";
import { soundFx } from "../utils/soundEffects";
import { triggerHaptic } from "../utils/haptics";

// Sub-component keyed by currentIndex to guarantee clean state isolation per question
function ActiveQuestionCard({
  currentQuestion,
  isZenMode,
  timerDuration,
  onAnswer,
  onTimeout,
  onNext,
  isLastQuestion,
  usedFiftyFifty,
  onFiftyFifty,
  usedSkip,
  onSkip,
  disabledOptions,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerLocked, setIsAnswerLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerDuration);
  const [isCopiedCode, setIsCopiedCode] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (isZenMode || isAnswerLocked) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeout();
          setIsAnswerLocked(true);
          setSelectedOption(-1);
          return 0;
        }
        if (prev <= 6) {
          soundFx.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isZenMode, isAnswerLocked, onTimeout]);

  const handleSelect = (index) => {
    if (isAnswerLocked || disabledOptions.includes(index)) return;
    triggerHaptic("light");
    setIsAnswerLocked(true);
    setSelectedOption(index);
    onAnswer(index, timeLeft);
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      const key = e.key.toLowerCase();

      if (!isAnswerLocked) {
        if (key === "1" || key === "a") handleSelect(0);
        else if (key === "2" || key === "b") handleSelect(1);
        else if (key === "3" || key === "c") handleSelect(2);
        else if (key === "4" || key === "d") handleSelect(3);
        else if (key === "h") onFiftyFifty();
        else if (key === "s") onSkip();
      } else {
        if (key === "enter" || key === " ") {
          e.preventDefault();
          onNext();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const copyCodeToClipboard = () => {
    if (!currentQuestion?.code) return;
    navigator.clipboard.writeText(currentQuestion.code);
    setIsCopiedCode(true);
    soundFx.playPop();
    setTimeout(() => setIsCopiedCode(false), 2000);
  };

  const timerPercent = isZenMode ? 100 : (timeLeft / timerDuration) * 100;

  return (
    <>
      {/* Timer Bar (Only in Blitz mode) */}
      {!isZenMode && (
        <div className="timer-track-container">
          <div 
            className={`timer-bar-fill ${timeLeft <= 5 ? "timer-critical" : ""}`}
            style={{ width: `${timerPercent}%` }}
          />
          <div className={`timer-badge ${timeLeft <= 5 ? "timer-badge-urgent" : ""}`}>
            <Clock className="w-3.5 h-3.5" />
            <span>{timeLeft}s</span>
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="glass-card quiz-card">
        {/* Lifelines Bar */}
        <div className="lifelines-row">
          <div className="lifelines-left">
            <span className="lifelines-label">LIFELINES:</span>
            <button
              className={`lifeline-btn ${usedFiftyFifty ? "lifeline-used" : ""}`}
              onClick={onFiftyFifty}
              disabled={usedFiftyFifty || isAnswerLocked}
              title={usedFiftyFifty ? "Already used" : "50/50: Eliminate two wrong choices"}
            >
              <Split className="w-3.5 h-3.5" />
              <span>50:50</span>
            </button>

            <button
              className={`lifeline-btn ${usedSkip ? "lifeline-used" : ""}`}
              onClick={onSkip}
              disabled={usedSkip || isAnswerLocked}
              title={usedSkip ? "Already used" : "Skip: Pass this question"}
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>Skip</span>
            </button>
          </div>

          <div className="keyboard-hint">
            <span>Keys: 1-4 | H: 50:50 | S: Skip</span>
          </div>
        </div>

        {/* Question Text */}
        <h2 className="quiz-question-title">
          {currentQuestion.question}
        </h2>

        {/* Optional Code Block */}
        {currentQuestion.code && (
          <div className="code-block-wrapper">
            <div className="code-header">
              <span className="code-lang-tag">Code Snippet</span>
              <button 
                className="code-copy-btn" 
                onClick={copyCodeToClipboard}
                title="Copy code"
              >
                {isCopiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="code-content">
              <code>{currentQuestion.code}</code>
            </pre>
          </div>
        )}

        {/* Options List */}
        <div className="options-grid">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            const isDisabled = disabledOptions.includes(index);

            let optionClass = "option-btn";
            if (isDisabled) {
              optionClass += " option-disabled";
            } else if (isAnswerLocked) {
              if (isCorrect) {
                optionClass += " option-correct";
              } else if (isSelected) {
                optionClass += " option-incorrect";
              } else {
                optionClass += " option-dimmed";
              }
            }

            const letterLabel = ["A", "B", "C", "D"][index] || (index + 1);

            return (
              <button
                key={index}
                className={optionClass}
                onClick={() => handleSelect(index)}
                disabled={isAnswerLocked || isDisabled}
              >
                <div className="option-letter-badge">{letterLabel}</div>
                <div className="option-text">{option}</div>

                {/* State Icons */}
                {isAnswerLocked && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 option-state-icon" />
                )}
                {isAnswerLocked && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-400 option-state-icon" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Card (Appears smoothly after answer) */}
        {isAnswerLocked && (
          <div className="explanation-panel">
            <div className="explanation-header">
              <div className="explanation-title-group">
                <HelpCircle className="w-4 h-4 text-accent" />
                <span>EXPLANATION & KEY TAKEAWAYS</span>
              </div>
              <span className={`result-tag ${selectedOption === currentQuestion.correctAnswer ? "tag-correct" : "tag-incorrect"}`}>
                {selectedOption === currentQuestion.correctAnswer ? "Correct Answer! 🎯" : "Incorrect ❌"}
              </span>
            </div>
            <p className="explanation-body">
              {currentQuestion.explanation || "No explanation provided for this question."}
            </p>
          </div>
        )}

        {/* Next Question / Finish Action Bar */}
        {isAnswerLocked && (
          <div className="quiz-action-bar">
            <div className="shortcut-note">
              <span>Press <strong>Enter</strong> ↵ or click</span>
            </div>
            <button
              className="next-question-btn"
              onClick={onNext}
              autoFocus
            >
              <span>
                {!isLastQuestion ? "Next Question" : "View Final Results"}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default function QuizScreen({
  questions,
  isZenMode,
  timerDuration = 15,
  onFinishQuiz,
  onQuitQuiz,
  bookmarks,
  onToggleBookmark,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  // Lifelines
  const [usedFiftyFifty, setUsedFiftyFifty] = useState(false);
  const [usedSkip, setUsedSkip] = useState(false);
  const [disabledOptions, setDisabledOptions] = useState([]);

  const currentQuestion = questions[currentIndex];
  const isBookmarked = currentQuestion && bookmarks.includes(currentQuestion.id);

  // 50:50 Lifeline
  const handleFiftyFifty = () => {
    if (usedFiftyFifty) return;
    soundFx.playLifeline();
    triggerHaptic("medium");
    setUsedFiftyFifty(true);

    const wrongIndexes = currentQuestion.options
      .map((_, i) => i)
      .filter((i) => i !== currentQuestion.correctAnswer);

    const shuffled = wrongIndexes.sort(() => 0.5 - Math.random());
    setDisabledOptions(shuffled.slice(0, 2));
  };

  // Skip Lifeline
  const handleSkipQuestion = () => {
    if (usedSkip) return;
    soundFx.playLifeline();
    triggerHaptic("medium");
    setUsedSkip(true);

    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        category: currentQuestion.category,
        difficulty: currentQuestion.difficulty,
        selected: "Skipped (Lifeline)",
        selectedIndex: -2,
        correct: currentQuestion.options[currentQuestion.correctAnswer],
        correctIndex: currentQuestion.correctAnswer,
        isCorrect: false,
        isSkipped: true,
        pointsEarned: 0,
        explanation: currentQuestion.explanation,
      },
    ]);

    advanceNext();
  };

  // Handle Question Answered
  const handleAnswer = useCallback(
    (index, remainingSeconds) => {
      const isCorrect = index === currentQuestion.correctAnswer;
      let pointsEarned = 0;

      if (isCorrect) {
        soundFx.playCorrect();
        triggerHaptic("success");
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);

        const speedBonus = isZenMode ? 0 : Math.round(remainingSeconds * 10);
        const streakBonus = nextStreak * 25;
        pointsEarned = 100 + speedBonus + streakBonus;
        setScore((prev) => prev + pointsEarned);
      } else {
        soundFx.playWrong();
        triggerHaptic("error");
        setStreak(0);
      }

      setUserAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          code: currentQuestion.code,
          category: currentQuestion.category,
          difficulty: currentQuestion.difficulty,
          selected: index !== -1 ? currentQuestion.options[index] : "Timed Out",
          selectedIndex: index,
          correct: currentQuestion.options[currentQuestion.correctAnswer],
          correctIndex: currentQuestion.correctAnswer,
          isCorrect,
          pointsEarned,
          explanation: currentQuestion.explanation,
        },
      ]);
    },
    [currentQuestion, streak, maxStreak, isZenMode]
  );

  const handleTimeout = useCallback(() => {
    soundFx.playWrong();
    triggerHaptic("error");
    setStreak(0);
    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        code: currentQuestion.code,
        category: currentQuestion.category,
        difficulty: currentQuestion.difficulty,
        selected: "Timed Out",
        selectedIndex: -1,
        correct: currentQuestion.options[currentQuestion.correctAnswer],
        correctIndex: currentQuestion.correctAnswer,
        isCorrect: false,
        pointsEarned: 0,
        explanation: currentQuestion.explanation,
      },
    ]);
  }, [currentQuestion]);

  // Move to next question or complete
  const advanceNext = () => {
    soundFx.playPop();
    setDisabledOptions([]);
    const nextIdx = currentIndex + 1;
    if (nextIdx < questions.length) {
      setCurrentIndex(nextIdx);
    } else {
      onFinishQuiz({
        score,
        maxStreak,
        userAnswers,
        totalQuestions: questions.length,
      });
    }
  };

  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="screen-container quiz-screen-fade">
      {/* Top Header & Status Bar */}
      <div className="quiz-topbar">
        <button 
          className="quit-btn"
          onClick={() => {
            if (window.confirm("Are you sure you want to exit? Your progress in this session will be lost.")) {
              onQuitQuiz();
            }
          }}
          title="Exit Quiz"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit</span>
        </button>

        {/* Progress Bar */}
        <div className="progress-wrapper">
          <div className="progress-labels">
            <span className="question-counter">
              Question <strong>{currentIndex + 1}</strong> of {questions.length}
            </span>
            <span className="question-cat-tag">
              {currentQuestion.category.toUpperCase()} • {currentQuestion.difficulty?.toUpperCase()}
            </span>
          </div>
          <div className="progress-track">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercent}%` }} 
            />
          </div>
        </div>

        {/* Dynamic Streak & Score Bar */}
        <div className="quiz-indicators">
          <div className={`indicator-pill streak-pill ${streak > 1 ? "streak-burning" : ""}`}>
            <Flame className={`w-4 h-4 ${streak > 0 ? "text-amber-400" : "text-muted"}`} />
            <span className="streak-count">{streak}x</span>
          </div>

          <div className="indicator-pill score-pill">
            <Award className="w-4 h-4 text-accent" />
            <span className="score-val">{score}</span>
          </div>

          <button
            className={`indicator-pill bookmark-pill ${isBookmarked ? "bookmarked-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              onToggleBookmark(currentQuestion.id);
            }}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark this question"}
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-amber-400" />
            ) : (
              <Bookmark className="w-4 h-4 text-muted" />
            )}
          </button>
        </div>
      </div>

      {/* Active Question Card (re-keyed for clean state) */}
      <ActiveQuestionCard
        key={currentIndex}
        currentQuestion={currentQuestion}
        isZenMode={isZenMode}
        timerDuration={timerDuration}
        onAnswer={handleAnswer}
        onTimeout={handleTimeout}
        onNext={advanceNext}
        isLastQuestion={currentIndex === questions.length - 1}
        usedFiftyFifty={usedFiftyFifty}
        onFiftyFifty={handleFiftyFifty}
        usedSkip={usedSkip}
        onSkip={handleSkipQuestion}
        disabledOptions={disabledOptions}
      />
    </div>
  );
}
