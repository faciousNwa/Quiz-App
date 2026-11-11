import { X, Command } from "lucide-react";
import { soundFx } from "../utils/soundEffects";

export default function KeyboardShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: "1 – 4", label: "Select Option (Numeric)", context: "Active Quiz" },
    { key: "A – D", label: "Select Option (Letters)", context: "Active Quiz" },
    { key: "Enter / Space", label: "Next Question / Continue", context: "Answered Quiz" },
    { key: "H", label: "Trigger 50:50 Lifeline", context: "Active Quiz" },
    { key: "S", label: "Trigger Skip Lifeline", context: "Active Quiz" },
    { key: "M", label: "Toggle Audio Mute", context: "Global" },
    { key: "T", label: "Cycle Color Theme", context: "Global" },
    { key: "?", label: "Open Shortcuts Help", context: "Global" },
    { key: "Esc", label: "Close Modal Dialogs", context: "Modals" },
  ];

  return (
    <div className="modal-backdrop">
      <div className="modal-card modal-compact">
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <Command className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="modal-heading">Keyboard Shortcuts</h3>
              <p className="modal-subheading">Power-user controls for ultra-fast navigation</p>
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

        <div className="modal-content">
          <div className="shortcuts-list">
            {shortcuts.map((s, idx) => (
              <div key={idx} className="shortcut-row">
                <div className="shortcut-desc">
                  <span className="shortcut-name">{s.label}</span>
                  <span className="shortcut-context">{s.context}</span>
                </div>
                <kbd className="shortcut-key-badge">{s.key}</kbd>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

