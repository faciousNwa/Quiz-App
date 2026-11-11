# ⚡ Quizora Pro — Next-Gen Interactive Quiz Platform

An ultra-sleek, feature-packed interactive quiz and learning application built with React 19 and Vite.

---

## ✨ Features

- 🌐 **Live Real-Time Trivia API (OpenTDB)**:
  - Dynamically fetches fresh questions on demand from the Open Trivia Database (10,000+ live questions).
  - Categories: Computers & Tech, Science & Nature, Math & Logic, General Knowledge, Video Games, World History, Cinema, and Mixed.
  - Zero API key required — fully automatic HTML entity decoding, option shuffling, and intelligent fallback to offline decks if offline.
  - Configurable session length: 5, 10, 15, or 20 questions per game.

- 🎨 **Sleek Neo-Morphic & Glassmorphic UI**:
  - 4 Dynamic Themes: **Nebula** (Electric Violet), **Cyberpunk** (Neon Mint), **Sunset** (Coral Amber), and **Aurora** (Cyan Blue).
  - Floating ambient gradient orbs with smooth CSS keyframe physics.
  - Micro-interactions, hover card lifts, and animated progress meters.

- 🎵 **Pure Web Audio API Sound System**:
  - Zero external MP3 downloads or broken asset links.
  - Procedurally synthesized pops, correct chime chords, wrong buzzes, countdown ticks, lifeline shimmers, and victory fanfare!
  - Sound on/off toggle with local storage persistence.

- 🕹️ **Engaging Gamification & Lifelines**:
  - **Streak Multipliers**: Build your 🔥 combo streak for bonus points.
  - **Blitz vs. Zen Modes**: Race against the 15-second animated clock with speed bonus points, or relax in Zen mode for focused study.
  - **Lifelines**: Use **50:50** (eliminates 2 wrong choices) or **Skip** to protect your streak.
  - **Keyboard Navigation**: Press keys `1`–`4` or `A`–`D` to select options, and `Enter` or `Space` to advance smoothly.

- 📚 **Comprehensive Question Bank & Categories**:
  - React & Frontend, JavaScript Mastery, Web & Architecture, Computer Science & Logic, or Mixed.
  - Difficulty filters: Mixed, Easy, Medium, Hard.
  - Code snippet syntax display with 1-click clipboard copy.
  - In-depth educational explanations on every question.

- 🛠️ **Custom Deck Creator & Management**:
  - Create, edit, and delete custom questions directly in the app.
  - **Import & Export**: Backup or load custom quiz decks as JSON files.
  - Stored in `localStorage` across browser reloads.

- 📊 **Player Statistics & Match History**:
  - Lifetime high score, overall accuracy rate, longest streak, and total quizzes played.
  - Detailed match log with timestamps and performance tags.
  - Question bookmarking system to flag tricky questions and review them later.

- 📋 **Celebration & Result Sharing**:
  - Multi-burst confetti cannons via `canvas-confetti`.
  - Dynamic performance ranking (Grandmaster, Principal, Senior Specialist, Developer).
  - Filterable answers breakdown (All, Mistakes Only, Bookmarked).
  - One-click formatted score sharing to clipboard.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Lint Codebase
```bash
npm run lint
```
