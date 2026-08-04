# 🎮 Rock Paper Scissors — Modern Edition

> A polished, premium-feeling Rock Paper Scissors game built with vanilla HTML5, CSS3, and JavaScript. No frameworks, no dependencies.

![Rock Paper Scissors Preview](https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20rock%20paper%20scissors%20game%20dark%20gradient%20glassmorphism%20UI%20purple%20pink%20neon%20glow%20premium%20web%20app%20screenshot&image_size=landscape_16_9)

---

## ✨ Features

### 🎯 Core Gameplay
- **Player vs Computer** — Randomized computer choice every round
- **Standard Rules**:
  - 🪨 Rock crushes ✂️ Scissors
  - ✂️ Scissors cuts 📄 Paper
  - 📄 Paper covers 🪨 Rock
  - Same choice = Draw

### 📊 Score System
- Live **Player Score**, **Computer Score**, and **Draws** counters
- **Round number** tracker
- **Win percentage** metric (automatically excludes draws)
- Animated score updates with pulse effects

### 🕹️ Two Game Modes
| Mode | Description |
|------|-------------|
| 🎮 **Free Play** | Unlimited rounds — play as long as you want |
| 🏆 **Best of 5** | First to 3 wins takes the match with a victory banner |

### 🎨 Premium UI / UX
- **Glassmorphism design** with backdrop blur and soft shadows
- **Dark gradient background** with animated floating ambient glows
- **Theme toggle** 🌙 ↔ ☀️ — Switch between dark and light modes
- **Rounded corners**, smooth transitions, subtle hover effects
- Professional gradient typography with accent-colored icons

### 🎬 Smooth Animations
- **Choice reveal** — Spinning 360° pop-in sequence
- **Winning shake** — Player side bounces on victory
- **Confetti explosion** 🎊 — Colorful cascade when you win
- **Score pulse** — Number scales when updated
- **Button hover** — Lift + wiggle + colored glow per weapon
- **Reset spin** — Icon rotates on game reset

### 🎵 Sound Effects (Toggleable)
Web Audio API generated sounds (no external files):
- Click / Select
- Choice reveal
- Win / Lose / Draw tones
- Reset click
- Game-over fanfare

### 📜 Round History
- Full log of every match (up to 50 rounds)
- Shows round number, both choices, and outcome
- Color-coded results (Win / Loss / Draw badges)
- One-click clear button

### ⌨️ Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `R` | Play 🪨 Rock |
| `P` | Play 📄 Paper |
| `S` | Play ✂️ Scissors |

### 💾 Persistence
- Scores, history, mode, theme, and sound preference auto-save to **localStorage**
- Resume your session when you reopen the page

### ♿ Accessibility
- Semantic HTML5 (`<main>`, `<section>`, `<header>`, `<footer>`)
- Proper `aria-label`, `aria-live`, and `role` attributes
- Visible **focus rings** on all interactive elements
- Color + icon/text combination for win/loss/draw (never color-only)
- Full keyboard tab navigation

### 📱 Fully Responsive
Tested on:
- 🖥️ Desktop (1920px+)
- 💻 Laptop
- 📱 Tablets (768px breakpoint — arena stacks)
- 📱 Mobile phones (480px breakpoint — touch-friendly buttons, compact history)

---

## 🚀 Quick Start

### Option 1 — Just Open It
```
Double-click  index.html
```
Works in any modern browser (Chrome, Firefox, Edge, Safari).

### Option 2 — Local Server (Recommended)
```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```
Then visit `http://localhost:8080`.

---

## 📁 Project Structure

```
RPS/
├── index.html      # Semantic markup + structure
├── style.css       # Styling, animations, responsive layout, themes
├── script.js       # Game logic, state, effects, persistence
└── README.md       # You are here 👈
```

### File Highlights

#### [index.html](file:///C:/Users/kesha/OneDrive/Desktop/RPS/index.html)
- Zero inline CSS / JS (fully separated)
- Semantic landmark roles
- Complete ARIA labeling

#### [style.css](file:///C:/Users/kesha/OneDrive/Desktop/RPS/style.css)
- CSS custom properties for themes
- Keyframe animations (14+ unique animations)
- Media queries for 3 breakpoints
- Glassmorphism utility class

#### [script.js](file:///C:/Users/kesha/OneDrive/Desktop/RPS/script.js)
Modular functions (no monoliths):
```
getComputerChoice()      → Random weapon
determineWinner()        → Win/lose/draw logic
playGame()               → Round orchestration
updateScore() / updateUI()
resetGame()
triggerConfetti()
playSound()              → Web Audio API
setTheme() / toggleSound()
```

---

## 🎮 How to Play

1. **Choose a weapon**: Click 🪨 Rock, 📄 Paper, or ✂️ Scissors (or press **R**, **P**, **S**)
2. **Watch the reveal**: Player choice animates in, then the computer's
3. **See the result**: Winner highlighted with colored glow + confetti if you won
4. **Play again** — or hit **Best of 5** mode for a quick tournament
5. **Reset** anytime via the ♻️ button

---

## 🧪 Test Cases Verified

| Scenario | Expected |
|----------|----------|
| 🪨 vs ✂️ | Player Wins |
| 🪨 vs 📄 | Computer Wins |
| 📄 vs ✂️ | Computer Wins |
| ✂️ vs ✂️ | Draw |
| Scoreboard update | All counters increment correctly |
| Win % calculation | (Wins ÷ non-draws) × 100 |
| Best of 5 at 3-0 | Game-over banner appears, buttons lock |
| Reset | All scores to 0, choices cleared, history wiped |
| Theme toggle | Dark ↔ Light CSS variables apply |
| Keyboard R/P/S | Triggers correct choice |
| Mobile < 480px | Arena stacks, no horizontal scroll |
| LocalStorage | Scores restore on page reload |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | **HTML5** (semantic) |
| Styling | **CSS3** (Grid + Flexbox + Animations + CSS Variables) |
| Logic | **Vanilla JavaScript ES6+** (no transpiler needed) |
| Audio | **Web Audio API** (synthesized, no asset files) |
| Storage | **localStorage** |
| Frameworks | **None** — Zero dependencies |

---

## 🎓 Why This Project?

This isn't your basic tutorial RPS. It's a **portfolio-quality mini-game** demonstrating:

- ✅ Clean separation of concerns (HTML / CSS / JS)
- ✅ Modular, single-responsibility functions
- ✅ Modern design patterns (glassmorphism, dark mode)
- ✅ Accessibility as a first-class requirement
- ✅ Production-level UX details (animations, feedback, persistence)
- ✅ Fully responsive without any CSS framework
- ✅ Pure vanilla — proves understanding of fundamentals

---

## 📝 License

MIT — Feel free to fork, modify, and use this for your portfolio or learning.

---

**Crafted with ❤️ using only HTML5, CSS3, and Vanilla JavaScript.**
