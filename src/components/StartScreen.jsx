import { 
  Sparkles, 
  Atom, 
  FileCode2, 
  Globe, 
  Cpu, 
  Clock, 
  Coffee, 
  Flame, 
  Trophy, 
  Play, 
  Plus, 
  CheckCircle, 
  HelpCircle, 
  ShieldAlert, 
  FolderPlus,
  Wifi,
  Layers,
  Gamepad2,
  Landmark,
  Clapperboard,
  Loader2,
  Sliders,
  Smartphone,
  Terminal,
  Server,
  Database,
  Box,
  Palette,
  Brain,
  Code2
} from "lucide-react";
import { soundFx } from "../utils/soundEffects";
import { triggerHaptic } from "../utils/haptics";
import { LIVE_CATEGORIES } from "../services/quizApi";
import { DEV_TOPIC_CATEGORIES } from "../services/developerQuizService";

export default function StartScreen({
  questionSource = "dev", // 'dev' | 'live' | 'custom'
  setQuestionSource,
  selectedCategory,
  setSelectedCategory,
  difficulty,
  setDifficulty,
  questionCount = 10,
  setQuestionCount,
  isZenMode,
  setIsZenMode,
  isLoading = false,
  onStartQuiz,
  totalAvailableQuestions,
  stats,
  onOpenQuestionManager,
  customQuestionsCount = 0,
}) {
  const getCategoryIcon = (iconName) => {
    const iconClass = "w-5 h-5";
    switch (iconName) {
      case "Atom":
        return <Atom className={iconClass} />;
      case "FileCode2":
        return <FileCode2 className={iconClass} />;
      case "Smartphone":
        return <Smartphone className={iconClass} />;
      case "Terminal":
        return <Terminal className={iconClass} />;
      case "Server":
        return <Server className={iconClass} />;
      case "Database":
        return <Database className={iconClass} />;
      case "Box":
        return <Box className={iconClass} />;
      case "Palette":
        return <Palette className={iconClass} />;
      case "Cpu":
        return <Cpu className={iconClass} />;
      case "Brain":
        return <Brain className={iconClass} />;
      case "Layers":
        return <Layers className={iconClass} />;
      case "Globe":
        return <Globe className={iconClass} />;
      case "Gamepad2":
        return <Gamepad2 className={iconClass} />;
      case "Landmark":
        return <Landmark className={iconClass} />;
      case "Clapperboard":
        return <Clapperboard className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  const difficulties = [
    { id: "all", label: "Mixed", icon: Sparkles, desc: "All tiers" },
    { id: "easy", label: "Easy", icon: CheckCircle, desc: "Junior / Core" },
    { id: "medium", label: "Medium", icon: HelpCircle, desc: "Mid / Practical" },
    { id: "hard", label: "Hard", icon: ShieldAlert, desc: "Senior / Deep" },
  ];

  const counts = [5, 10, 15, 20];

  // Active category list depending on source
  let activeCategories = DEV_TOPIC_CATEGORIES;
  if (questionSource === "live") {
    activeCategories = LIVE_CATEGORIES;
  } else if (questionSource === "custom") {
    activeCategories = [
      {
        id: "custom",
        name: "My Custom Deck",
        icon: "FolderPlus",
        description: "Your personal curated and authored questions",
        badge: `${customQuestionsCount} CARDS`,
      },
    ];
  }

  return (
    <div className="screen-container start-screen-fade">
      {/* Hero Header */}
      <div className="hero-section">
        <div className="hero-pill">
          {questionSource === "dev" ? (
            <>
              <Code2 className="w-4 h-4 text-accent" />
              <span>Developer & Frameworks Engine • App Store Edition</span>
            </>
          ) : questionSource === "live" ? (
            <>
              <span className="live-status-dot" />
              <span>Live Trivia API Connected • 10,000+ Questions</span>
            </>
          ) : (
            <>
              <FolderPlus className="w-4 h-4 text-emerald-400" />
              <span>My Custom Deck • Editable Local Library</span>
            </>
          )}
        </div>
        <h1 className="hero-title">
          Master Modern <span className="gradient-text">Software Engineering</span>
        </h1>
        <p className="hero-subtitle">
          Test real-world knowledge across React, TypeScript, Python, Swift, Node.js, Docker, SQL, and System Design with syntax-highlighted code and instant breakdowns.
        </p>

        {/* 3-Way Source Switcher */}
        <div className="source-switcher-container">
          <button
            className={`source-toggle-btn ${questionSource === "dev" ? "source-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              triggerHaptic("light");
              setQuestionSource("dev");
              setSelectedCategory("all-dev");
            }}
          >
            <Code2 className="w-4 h-4" />
            <span>Developer Frameworks</span>
            <span className="source-tag-pro">PRO</span>
          </button>

          <button
            className={`source-toggle-btn ${questionSource === "live" ? "source-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              triggerHaptic("light");
              setQuestionSource("live");
              setSelectedCategory("0");
            }}
          >
            <Wifi className="w-4 h-4" />
            <span>Live Trivia API</span>
            <span className="source-tag-live">LIVE</span>
          </button>

          <button
            className={`source-toggle-btn ${questionSource === "custom" ? "source-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              triggerHaptic("light");
              setQuestionSource("custom");
              setSelectedCategory("custom");
            }}
          >
            <FolderPlus className="w-4 h-4" />
            <span>My Deck</span>
            {customQuestionsCount > 0 && (
              <span className="badge-count-sm">{customQuestionsCount}</span>
            )}
          </button>
        </div>
      </div>

      {/* Main Configuration Card */}
      <div className="glass-card config-card">
        {/* Step 1: Category Selection */}
        <div className="config-section">
          <div className="section-header">
            <span className="section-step">1</span>
            <div>
              <h3 className="section-title">
                {questionSource === "dev"
                  ? "Select Technology or Framework"
                  : questionSource === "live"
                  ? "Select Trivia Domain"
                  : "Personal Deck"}
              </h3>
              <p className="section-subtitle">
                {questionSource === "dev"
                  ? "Choose a specialized programming domain or full stack challenge"
                  : questionSource === "live"
                  ? "Dynamically pulled from Open Trivia Database"
                  : "Questions created and customized by you"}
              </p>
            </div>
          </div>

          <div className="category-grid">
            {activeCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  className={`category-card ${isSelected ? "category-active" : ""}`}
                  onClick={() => {
                    soundFx.playPop();
                    triggerHaptic("light");
                    setSelectedCategory(cat.id);
                  }}
                >
                  <div className="category-icon-box">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <div className="category-info">
                    <div className="category-title-line">
                      <span className="category-name">{cat.name}</span>
                      {cat.badge && (
                        <span className="topic-badge">{cat.badge}</span>
                      )}
                    </div>
                    <span className="category-desc">{cat.description}</span>
                  </div>
                  {isSelected && <div className="active-dot" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Difficulty & Question Count */}
        <div className="config-section">
          <div className="section-header">
            <span className="section-step">2</span>
            <div>
              <h3 className="section-title">Difficulty & Question Count</h3>
              <p className="section-subtitle">Tailor the challenge and amount of questions</p>
            </div>
          </div>

          <div className="difficulty-grid">
            {difficulties.map((d) => {
              const isSelected = difficulty === d.id;
              const Icon = d.icon;
              return (
                <button
                  key={d.id}
                  className={`difficulty-pill ${isSelected ? "diff-active" : ""}`}
                  onClick={() => {
                    soundFx.playPop();
                    triggerHaptic("light");
                    setDifficulty(d.id);
                  }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="diff-label">{d.label}</span>
                  <span className="diff-desc">{d.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="count-selector-row">
            <div className="count-label">
              <Sliders className="w-4 h-4 text-accent" />
              <span>Questions per Round:</span>
            </div>
            <div className="count-buttons-group">
              {counts.map((c) => (
                <button
                  key={c}
                  className={`count-pill-btn ${questionCount === c ? "count-active" : ""}`}
                  onClick={() => {
                    soundFx.playPop();
                    triggerHaptic("light");
                    setQuestionCount(c);
                  }}
                >
                  {c} Qs
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Game Mode */}
        <div className="config-section">
          <div className="section-header">
            <span className="section-step">3</span>
            <div>
              <h3 className="section-title">Pace & Timer</h3>
              <p className="section-subtitle">Blitz countdown with speed multipliers or relaxed Zen study</p>
            </div>
          </div>

          <div className="mode-toggle-group">
            <button
              className={`mode-card ${!isZenMode ? "mode-active" : ""}`}
              onClick={() => {
                soundFx.playPop();
                triggerHaptic("light");
                setIsZenMode(false);
              }}
            >
              <div className="mode-icon-circle timer-glow">
                <Clock className="w-5 h-5" />
              </div>
              <div className="mode-text">
                <span className="mode-title">15s Blitz Mode</span>
                <span className="mode-sub">15 sec countdown + bonus speed multipliers</span>
              </div>
            </button>

            <button
              className={`mode-card ${isZenMode ? "mode-active" : ""}`}
              onClick={() => {
                soundFx.playPop();
                triggerHaptic("light");
                setIsZenMode(true);
              }}
            >
              <div className="mode-icon-circle zen-glow">
                <Coffee className="w-5 h-5" />
              </div>
              <div className="mode-text">
                <span className="mode-title">Zen Study Mode</span>
                <span className="mode-sub">Untimed, stress-free learning with zero pressure</span>
              </div>
            </button>
          </div>
        </div>

        {/* Launch Bar */}
        <div className="launch-bar">
          <div className="launch-summary">
            <span className="summary-count">
              {questionCount} Questions Selected
            </span>
            <span className="summary-details">
              Source: {questionSource === "dev" ? "Developer Engine" : questionSource === "live" ? "Live API" : "Custom Deck"} • Mode: {isZenMode ? "Zen" : "Blitz"}
            </span>
          </div>

          <button
            className="start-quiz-btn"
            onClick={() => {
              soundFx.playPop();
              triggerHaptic("medium");
              onStartQuiz();
            }}
            disabled={isLoading || (questionSource === "custom" && totalAvailableQuestions === 0)}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Loading Questions...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>Launch Quiz</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Snapshot Stats Footer */}
      <div className="stats-snapshot-grid">
        <div className="snapshot-card">
          <div className="snapshot-icon text-amber-400">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="snapshot-value">{stats.highScore || 0}</div>
            <div className="snapshot-label">Highest Score</div>
          </div>
        </div>

        <div className="snapshot-card">
          <div className="snapshot-icon text-rose-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="snapshot-value">{stats.bestStreak || 0}x</div>
            <div className="snapshot-label">Best Streak</div>
          </div>
        </div>

        <div className="snapshot-card">
          <div className="snapshot-icon text-emerald-400">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="snapshot-value">{stats.accuracy || 0}%</div>
            <div className="snapshot-label">Avg Accuracy</div>
          </div>
        </div>

        <div 
          className="snapshot-card action-snapshot"
          onClick={() => {
            soundFx.playPop();
            triggerHaptic("light");
            onOpenQuestionManager();
          }}
          role="button"
          tabIndex={0}
        >
          <div className="snapshot-icon text-accent">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <div className="snapshot-value">Deck Manager</div>
            <div className="snapshot-label">{customQuestionsCount} custom cards</div>
          </div>
        </div>
      </div>
    </div>
  );
}
