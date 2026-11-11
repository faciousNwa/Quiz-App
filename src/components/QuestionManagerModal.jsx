import { useState, useRef } from "react";
import { 
  X, 
  Plus, 
  Trash2, 
  Download, 
  Upload, 
  Layers, 
  CheckCircle, 
  FileCode2, 
  FolderPlus,
  Edit3,
  RotateCcw,
  Check
} from "lucide-react";
import { soundFx } from "../utils/soundEffects";

export default function QuestionManagerModal({
  isOpen,
  onClose,
  customQuestions,
  onSaveCustomQuestions,
  onResetToDefaultDeck,
  onShowToast,
}) {
  const [activeTab, setActiveTab] = useState("list"); // 'add' | 'list'
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);

  // Form states
  const [questionText, setQuestionText] = useState("");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [category, setCategory] = useState("react");
  const [difficulty, setDifficulty] = useState("medium");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState("");

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setQuestionText("");
    setCodeSnippet("");
    setCategory("react");
    setDifficulty("medium");
    setOptionA("");
    setOptionB("");
    setOptionC("");
    setOptionD("");
    setCorrectIndex(0);
    setExplanation("");
  };

  const handleStartEdit = (q) => {
    soundFx.playPop();
    setEditingId(q.id);
    setQuestionText(q.question || "");
    setCodeSnippet(q.code || "");
    setCategory(q.category || "react");
    setDifficulty(q.difficulty || "medium");
    setOptionA(q.options?.[0] || "");
    setOptionB(q.options?.[1] || "");
    setOptionC(q.options?.[2] || "");
    setOptionD(q.options?.[3] || "");
    setCorrectIndex(q.correctAnswer ?? 0);
    setExplanation(q.explanation || "");
    setActiveTab("add");
  };

  const handleCancelEdit = () => {
    soundFx.playPop();
    resetForm();
    setActiveTab("list");
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (
      !questionText.trim() ||
      !optionA.trim() ||
      !optionB.trim() ||
      !optionC.trim() ||
      !optionD.trim()
    ) {
      onShowToast("Please fill in question text and all 4 options!", "error");
      return;
    }

    if (editingId) {
      // Update existing question
      const updated = customQuestions.map((q) => {
        if (q.id === editingId) {
          return {
            ...q,
            category,
            difficulty,
            question: questionText.trim(),
            code: codeSnippet.trim() || undefined,
            options: [optionA.trim(), optionB.trim(), optionC.trim(), optionD.trim()],
            correctAnswer: Number(correctIndex),
            explanation: explanation.trim() || "User provided question.",
          };
        }
        return q;
      });

      onSaveCustomQuestions(updated);
      soundFx.playCorrect();
      onShowToast("Question updated successfully! ✏️", "success");
    } else {
      // Create new question
      const newItem = {
        id: `q_${Date.now()}`,
        category,
        difficulty,
        question: questionText.trim(),
        code: codeSnippet.trim() || undefined,
        options: [optionA.trim(), optionB.trim(), optionC.trim(), optionD.trim()],
        correctAnswer: Number(correctIndex),
        explanation: explanation.trim() || "User provided question.",
        isCustom: true,
      };

      const updated = [newItem, ...customQuestions];
      onSaveCustomQuestions(updated);
      soundFx.playCorrect();
      onShowToast("Question added to your custom deck! 🎉", "success");
    }

    resetForm();
    setActiveTab("list");
  };

  const handleDelete = (id) => {
    soundFx.playPop();
    const updated = customQuestions.filter((q) => q.id !== id);
    onSaveCustomQuestions(updated);
    if (editingId === id) resetForm();
    onShowToast("Question deleted from deck.", "info");
  };

  const handleResetDeck = () => {
    if (window.confirm("Reset deck to original starter questions? Any questions not exported will be replaced.")) {
      soundFx.playPop();
      onResetToDefaultDeck();
      resetForm();
      onShowToast("Deck reset to starter pack! 🔄", "success");
    }
  };

  const handleExportJSON = () => {
    soundFx.playPop();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(customQuestions, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `quizora-custom-deck-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onShowToast("Custom deck exported as JSON file! 📥", "success");
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (q) => q.question && Array.isArray(q.options) && q.options.length >= 2
          );
          if (valid.length > 0) {
            const merged = [...valid, ...customQuestions];
            onSaveCustomQuestions(merged);
            soundFx.playCorrect();
            onShowToast(`Successfully imported ${valid.length} questions! 🚀`, "success");
            setActiveTab("list");
          } else {
            onShowToast("No valid questions found in file.", "error");
          }
        } else {
          onShowToast("Invalid JSON format. Expected an array of questions.", "error");
        }
      } catch {
        onShowToast("Failed to parse JSON file.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <Layers className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="modal-heading">Deck Manager & Library</h3>
              <p className="modal-subheading">View, edit, author, and export your personal questions</p>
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

        {/* Modal Navigation Tabs */}
        <div className="modal-tabs">
          <button
            className={`modal-tab ${activeTab === "list" ? "tab-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              setActiveTab("list");
            }}
          >
            <FolderPlus className="w-4 h-4" />
            <span>Deck Library ({customQuestions.length})</span>
          </button>
          <button
            className={`modal-tab ${activeTab === "add" ? "tab-active" : ""}`}
            onClick={() => {
              soundFx.playPop();
              if (activeTab !== "add") resetForm();
              setActiveTab("add");
            }}
          >
            {editingId ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{editingId ? "Edit Question" : "Create Question"}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-content">
          {activeTab === "add" ? (
            <form onSubmit={handleSubmitForm} className="question-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="form-input"
                  >
                    <option value="react">React & Frontend</option>
                    <option value="javascript">JavaScript Mastery</option>
                    <option value="web-tech">Web & Architecture</option>
                    <option value="cs-logic">CS & Logic</option>
                    <option value="general">General Tech</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="form-input"
                  >
                    <option value="easy">Easy (Fundamentals)</option>
                    <option value="medium">Medium (Standard)</option>
                    <option value="hard">Hard (Advanced)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Question Text *</label>
                <input
                  type="text"
                  placeholder="e.g. What is the return value of Object.is(NaN, NaN)?"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Optional Code Snippet</label>
                <textarea
                  placeholder="Paste relevant code here if this question involves code..."
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  className="form-textarea font-mono"
                  rows={3}
                />
              </div>

              <div className="options-input-group">
                <label className="form-label">Options & Correct Selection *</label>
                
                {[
                  { label: "Option A", val: optionA, set: setOptionA, idx: 0 },
                  { label: "Option B", val: optionB, set: setOptionB, idx: 1 },
                  { label: "Option C", val: optionC, set: setOptionC, idx: 2 },
                  { label: "Option D", val: optionD, set: setOptionD, idx: 3 },
                ].map((opt) => (
                  <div key={opt.idx} className="option-input-row">
                    <button
                      type="button"
                      className={`radio-check-btn ${correctIndex === opt.idx ? "radio-checked" : ""}`}
                      onClick={() => {
                        soundFx.playPop();
                        setCorrectIndex(opt.idx);
                      }}
                      title="Mark as correct answer"
                    >
                      {["A", "B", "C", "D"][opt.idx]}
                    </button>
                    <input
                      type="text"
                      placeholder={`${opt.label} text`}
                      value={opt.val}
                      onChange={(e) => opt.set(e.target.value)}
                      className="form-input flex-1"
                      required
                    />
                    {correctIndex === opt.idx && (
                      <span className="correct-badge">CORRECT</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Educational Explanation (Why is this correct?)</label>
                <textarea
                  placeholder="Provide brief context or explanation so players learn from this question..."
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  className="form-textarea"
                  rows={2}
                />
              </div>

              <div className="form-buttons-row">
                <button type="submit" className="form-submit-btn flex-1">
                  {editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{editingId ? "Save Changes" : "Save Question to Deck"}</span>
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="deck-btn-secondary"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          ) : (
            <div className="deck-library">
              <div className="deck-actions-bar">
                <div className="deck-stats-note">
                  <span>{customQuestions.length} questions in your deck</span>
                </div>
                <div className="deck-action-buttons">
                  <button
                    className="deck-btn-secondary"
                    onClick={handleResetDeck}
                    title="Restore initial starter pack"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    className="deck-btn-secondary"
                    onClick={handleExportJSON}
                    disabled={customQuestions.length === 0}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                  <label className="deck-btn-secondary cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Import JSON</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={handleImportJSON}
                    />
                  </label>
                </div>
              </div>

              {customQuestions.length === 0 ? (
                <div className="empty-deck-state">
                  <FileCode2 className="w-12 h-12 text-muted" />
                  <h4>Your Deck is Empty</h4>
                  <p>You have deleted or cleared all questions. You can create a new question or reset to the starter pack!</p>
                  <div className="empty-deck-buttons">
                    <button
                      className="form-submit-btn inline-flex"
                      onClick={() => setActiveTab("add")}
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create Question</span>
                    </button>
                    <button
                      className="deck-btn-secondary inline-flex"
                      onClick={handleResetDeck}
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Reset Starter Pack</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="custom-questions-list">
                  {customQuestions.map((q, idx) => (
                    <div key={q.id || idx} className="custom-question-card">
                      <div className="custom-q-header">
                        <div className="custom-q-meta">
                          <span className="badge-mini">{q.category?.toUpperCase() || "GENERAL"}</span>
                          <span className="badge-mini">{q.difficulty?.toUpperCase() || "MEDIUM"}</span>
                        </div>
                        <div className="custom-q-actions">
                          <button
                            className="edit-q-btn"
                            onClick={() => handleStartEdit(q)}
                            title="Edit this question"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            className="delete-q-btn"
                            onClick={() => handleDelete(q.id)}
                            title="Delete this question"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <h5 className="custom-q-text">{q.question}</h5>

                      {q.code && (
                        <pre className="custom-q-code">
                          <code>{q.code}</code>
                        </pre>
                      )}

                      <div className="custom-q-options">
                        {q.options.map((opt, i) => (
                          <div
                            key={i}
                            className={`custom-opt-pill ${i === q.correctAnswer ? "custom-opt-correct" : ""}`}
                          >
                            <span>{["A", "B", "C", "D"][i]}: {opt}</span>
                            {i === q.correctAnswer && <CheckCircle className="w-3.5 h-3.5" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
