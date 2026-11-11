import { 
  Zap, 
  Volume2, 
  VolumeX, 
  BarChart3, 
  Layers, 
  Palette,
  HelpCircle
} from "lucide-react";
import { soundFx } from "../utils/soundEffects";

export default function Navbar({
  theme,
  setTheme,
  soundEnabled,
  setSoundEnabled,
  onOpenStats,
  onOpenQuestions,
  onOpenShortcuts,
  onGoHome,
  customQuestionsCount = 0,
}) {
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.setMuted(!next);
    if (next) soundFx.playPop();
  };

  const themes = [
    { id: "nebula", name: "Nebula", color: "#8b5cf6" },
    { id: "cyberpunk", name: "Cyberpunk", color: "#10b981" },
    { id: "sunset", name: "Sunset", color: "#f43f5e" },
    { id: "aurora", name: "Aurora", color: "#06b6d4" },
  ];

  const cycleTheme = () => {
    soundFx.playPop();
    const currIndex = themes.findIndex((t) => t.id === theme);
    const nextTheme = themes[(currIndex + 1) % themes.length].id;
    setTheme(nextTheme);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Brand / Logo */}
        <button 
          className="brand-logo" 
          onClick={() => {
            soundFx.playPop();
            onGoHome();
          }}
          title="Return to Home"
        >
          <div className="logo-icon-wrapper">
            <Zap className="logo-icon" />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">QUIZORA</span>
            <span className="logo-badge">PRO</span>
          </div>
        </button>

        {/* Action Controls */}
        <div className="navbar-actions">
          {/* Theme switcher */}
          <button
            className="action-btn theme-btn"
            onClick={cycleTheme}
            title={`Current theme: ${theme}. Click to switch theme.`}
          >
            <Palette className="action-btn-icon" />
            <span className="action-btn-label capitalize">{theme}</span>
            <span
              className="theme-indicator-dot"
              style={{
                backgroundColor: themes.find((t) => t.id === theme)?.color || "#8b5cf6",
              }}
            />
          </button>

          {/* Sound Toggle */}
          <button
            className={`action-btn ${soundEnabled ? "action-active" : ""}`}
            onClick={toggleSound}
            title={soundEnabled ? "Sound Effects Enabled (Click to Mute)" : "Sound Muted (Click to Unmute)"}
          >
            {soundEnabled ? (
              <Volume2 className="action-btn-icon text-accent" />
            ) : (
              <VolumeX className="action-btn-icon text-muted" />
            )}
          </button>

          {/* Player Stats */}
          <button
            className="action-btn"
            onClick={() => {
              soundFx.playPop();
              onOpenStats();
            }}
            title="View Player Stats & History"
          >
            <BarChart3 className="action-btn-icon" />
            <span className="action-btn-label">Stats</span>
          </button>

          {/* Question Manager */}
          <button
            className="action-btn manager-btn"
            onClick={() => {
              soundFx.playPop();
              onOpenQuestions();
            }}
            title="Manage and Add Custom Questions"
          >
            <Layers className="action-btn-icon" />
            <span className="action-btn-label">Deck</span>
            {customQuestionsCount > 0 && (
              <span className="badge-count">{customQuestionsCount}</span>
            )}
          </button>

          {/* Shortcuts Help */}
          <button
            className="action-btn"
            onClick={() => {
              soundFx.playPop();
              onOpenShortcuts();
            }}
            title="Keyboard Shortcuts (?)"
          >
            <HelpCircle className="action-btn-icon" />
          </button>
        </div>
      </div>
    </header>
  );
}

