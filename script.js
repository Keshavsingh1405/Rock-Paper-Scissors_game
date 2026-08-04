const GameState = {
    playerScore: 0,
    computerScore: 0,
    draws: 0,
    roundNumber: 0,
    history: [],
    mode: 'free',
    gameOver: false,
    soundEnabled: true,
    theme: 'dark'
};

const CHOICES = {
    rock: { emoji: '🪨', name: 'Rock', beats: 'scissors' },
    paper: { emoji: '📄', name: 'Paper', beats: 'rock' },
    scissors: { emoji: '✂️', name: 'Scissors', beats: 'paper' }
};

const ELEMENTS = {
    playerScore: document.getElementById('playerScore'),
    computerScore: document.getElementById('computerScore'),
    drawScore: document.getElementById('drawScore'),
    roundNumber: document.getElementById('roundNumber'),
    winPercentage: document.getElementById('winPercentage'),
    playerChoice: document.getElementById('playerChoice'),
    computerChoice: document.getElementById('computerChoice'),
    playerChoiceName: document.getElementById('playerChoiceName'),
    computerChoiceName: document.getElementById('computerChoiceName'),
    resultMessage: document.getElementById('resultMessage'),
    resultDetail: document.getElementById('resultDetail'),
    resultArea: document.getElementById('resultArea'),
    playerSide: document.getElementById('playerSide'),
    computerSide: document.getElementById('computerSide'),
    choiceButtons: document.querySelectorAll('.choice-btn'),
    resetBtn: document.getElementById('resetBtn'),
    playAgainBtn: document.getElementById('playAgainBtn'),
    gameOverBanner: document.getElementById('gameOverBanner'),
    gameOverTitle: document.getElementById('gameOverTitle'),
    gameOverSubtitle: document.getElementById('gameOverSubtitle'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    modeButtons: document.querySelectorAll('.mode-btn'),
    bestOfInfo: document.getElementById('bestOfInfo'),
    soundToggle: document.getElementById('soundToggle'),
    soundIcon: document.getElementById('soundIcon'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    confettiContainer: document.getElementById('confettiContainer'),
    playerScoreCard: document.querySelector('.player-score'),
    computerScoreCard: document.querySelector('.computer-score'),
    drawScoreCard: document.querySelector('.draw-score')
};

const STORAGE_KEYS = {
    gameState: 'rps_game_state_v1',
    theme: 'rps_theme_v1',
    sound: 'rps_sound_v1'
};

let audioContext = null;

function initAudio() {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            audioContext = null;
        }
    }
}

function playSound(type) {
    if (!GameState.soundEnabled || !audioContext) return;

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const soundConfig = {
        click:    { freq: 600,  type: 'sine',     duration: 0.08, volume: 0.15 },
        win:      { freq: 880,  type: 'sine',     duration: 0.4,  volume: 0.2,  sweep: 1320 },
        lose:     { freq: 330,  type: 'sawtooth', duration: 0.4,  volume: 0.15, sweep: 165 },
        draw:     { freq: 523,  type: 'triangle', duration: 0.25, volume: 0.15 },
        reveal:   { freq: 740,  type: 'sine',     duration: 0.15, volume: 0.12 },
        reset:    { freq: 440,  type: 'square',   duration: 0.2,  volume: 0.1,  sweep: 220 },
        gameover: { freq: 1046, type: 'sine',     duration: 0.6,  volume: 0.2,  sweep: 523 }
    };

    const cfg = soundConfig[type] || soundConfig.click;

    oscillator.type = cfg.type;
    oscillator.frequency.setValueAtTime(cfg.freq, now);

    if (cfg.sweep) {
        oscillator.frequency.exponentialRampToValueAtTime(cfg.sweep, now + cfg.duration);
    }

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(cfg.volume, now + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + cfg.duration);

    oscillator.start(now);
    oscillator.stop(now + cfg.duration + 0.02);
}

function triggerConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a855f7', '#6366f1', '#ec4899', '#00e676'];
    const container = ELEMENTS.confettiContainer;
    const pieceCount = window.innerWidth < 768 ? 50 : 100;

    for (let i = 0; i < pieceCount; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';

        const leftPos = Math.random() * 100;
        const delay = Math.random() * 0.5;
        const duration = 2 + Math.random() * 1.5;
        const size = 6 + Math.random() * 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = Math.random() > 0.5 ? '50%' : '2px';

        piece.style.cssText = `
            left: ${leftPos}%;
            top: -10px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${shape};
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            transform: rotate(${Math.random() * 360}deg);
        `;

        container.appendChild(piece);

        setTimeout(() => piece.remove(), (duration + delay) * 1000 + 200);
    }
}

function getComputerChoice() {
    const choiceKeys = Object.keys(CHOICES);
    return choiceKeys[Math.floor(Math.random() * choiceKeys.length)];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) return 'draw';
    if (CHOICES[playerChoice].beats === computerChoice) return 'win';
    return 'lose';
}

function updateScore(result) {
    if (result === 'win') {
        GameState.playerScore++;
        ELEMENTS.playerScore.classList.add('pulse');
        setTimeout(() => ELEMENTS.playerScore.classList.remove('pulse'), 500);
    } else if (result === 'lose') {
        GameState.computerScore++;
        ELEMENTS.computerScore.classList.add('pulse');
        setTimeout(() => ELEMENTS.computerScore.classList.remove('pulse'), 500);
    } else {
        GameState.draws++;
        ELEMENTS.drawScore.classList.add('pulse');
        setTimeout(() => ELEMENTS.drawScore.classList.remove('pulse'), 500);
    }
    GameState.roundNumber++;
}

function getWinPercentage() {
    const totalNonDraw = GameState.playerScore + GameState.computerScore;
    if (totalNonDraw === 0) return 0;
    return Math.round((GameState.playerScore / totalNonDraw) * 100);
}

function updateScoreCards(result) {
    ELEMENTS.playerScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow', 'score-update');
    ELEMENTS.computerScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow', 'score-update');
    ELEMENTS.drawScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow', 'score-update');

    void ELEMENTS.playerScoreCard.offsetWidth;

    if (result === 'win') {
        ELEMENTS.playerScoreCard.classList.add('win-glow', 'score-update');
        ELEMENTS.computerScoreCard.classList.add('lose-glow', 'score-update');
    } else if (result === 'lose') {
        ELEMENTS.playerScoreCard.classList.add('lose-glow', 'score-update');
        ELEMENTS.computerScoreCard.classList.add('win-glow', 'score-update');
    } else if (result === 'draw') {
        ELEMENTS.drawScoreCard.classList.add('draw-glow', 'score-update');
    }

    setTimeout(() => {
        ELEMENTS.playerScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow');
        ELEMENTS.computerScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow');
        ELEMENTS.drawScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow');
    }, 1500);
}

function setArenaStates(result) {
    ELEMENTS.playerSide.classList.remove('win-state', 'lose-state', 'draw-state');
    ELEMENTS.computerSide.classList.remove('win-state', 'lose-state', 'draw-state');

    void ELEMENTS.playerSide.offsetWidth;

    if (result === 'win') {
        ELEMENTS.playerSide.classList.add('win-state');
        ELEMENTS.computerSide.classList.add('lose-state');
    } else if (result === 'lose') {
        ELEMENTS.playerSide.classList.add('lose-state');
        ELEMENTS.computerSide.classList.add('win-state');
    } else {
        ELEMENTS.playerSide.classList.add('draw-state');
        ELEMENTS.computerSide.classList.add('draw-state');
    }
}

function updateChoiceDisplay(element, choiceKey) {
    const choice = CHOICES[choiceKey];
    const emojiSpan = element.querySelector('.choice-emoji');

    element.classList.add('revealing');
    emojiSpan.textContent = choice.emoji;

    setTimeout(() => element.classList.remove('revealing'), 650);
}

function updateResultUI(result, playerChoice, computerChoice) {
    const player = CHOICES[playerChoice];
    const computer = CHOICES[computerChoice];

    const messages = {
        win:  { text: 'You Win! 🎉',              detail: `${player.name} beats ${computer.name}` },
        lose: { text: 'Computer Wins! 🤖',         detail: `${computer.name} beats ${player.name}` },
        draw: { text: "It's a Draw! 🤝",           detail: `Both chose ${player.name}` }
    };

    const msg = messages[result];

    ELEMENTS.resultArea.classList.remove('win', 'lose', 'draw');
    void ELEMENTS.resultArea.offsetWidth;

    ELEMENTS.resultArea.classList.add(result);
    ELEMENTS.resultMessage.style.animation = 'none';
    ELEMENTS.resultDetail.style.animation = 'none';
    void ELEMENTS.resultMessage.offsetWidth;
    ELEMENTS.resultMessage.style.animation = '';
    ELEMENTS.resultDetail.style.animation = '';

    ELEMENTS.resultMessage.textContent = msg.text;
    ELEMENTS.resultDetail.textContent = msg.detail;

    ELEMENTS.playerChoiceName.textContent = player.name;
    ELEMENTS.computerChoiceName.textContent = computer.name;
}

function addHistoryEntry(playerChoice, computerChoice, result) {
    const entry = {
        round: GameState.roundNumber,
        player: playerChoice,
        computer: computerChoice,
        result: result,
        timestamp: Date.now()
    };

    GameState.history.unshift(entry);
    if (GameState.history.length > 50) GameState.history.pop();

    renderHistory();
}

function renderHistory() {
    if (GameState.history.length === 0) {
        ELEMENTS.historyList.innerHTML = '<div class="history-empty">No rounds played yet. Make your first move!</div>';
        return;
    }

    const resultLabels = { win: 'Win', lose: 'Loss', draw: 'Draw' };

    const html = GameState.history.map(entry => {
        const p = CHOICES[entry.player];
        const c = CHOICES[entry.computer];
        return `
            <div class="history-item" role="listitem">
                <span class="history-round">R${entry.round}</span>
                <span class="history-choice history-player-choice">
                    <span class="history-choice-text">${p.name}</span>
                    <span class="history-choice-emoji" aria-hidden="true">${p.emoji}</span>
                </span>
                <span class="history-vs">VS</span>
                <span class="history-choice">
                    <span class="history-choice-emoji" aria-hidden="true">${c.emoji}</span>
                    <span class="history-choice-text">${c.name}</span>
                </span>
                <span class="history-result ${entry.result}" aria-label="Round result: ${resultLabels[entry.result]}">${resultLabels[entry.result]}</span>
            </div>
        `;
    }).join('');

    ELEMENTS.historyList.innerHTML = html;
}

function checkBestOf5GameOver() {
    if (GameState.mode !== 'bestof5') return false;
    const winsNeeded = 3;

    if (GameState.playerScore >= winsNeeded || GameState.computerScore >= winsNeeded) {
        GameState.gameOver = true;
        showGameOverBanner();
        return true;
    }
    return false;
}

function showGameOverBanner() {
    const playerWon = GameState.playerScore > GameState.computerScore;

    ELEMENTS.gameOverTitle.textContent = playerWon ? '🏆 Victory!' : '💻 Computer Wins!';
    ELEMENTS.gameOverSubtitle.textContent = `Final Score — You: ${GameState.playerScore} | Computer: ${GameState.computerScore} | Draws: ${GameState.draws}`;
    ELEMENTS.gameOverBanner.hidden = false;

    playSound('gameover');
    if (playerWon) triggerConfetti();

    disableChoiceButtons();
}

function hideGameOverBanner() {
    ELEMENTS.gameOverBanner.hidden = true;
}

function disableChoiceButtons() {
    ELEMENTS.choiceButtons.forEach(btn => { btn.disabled = true; });
}

function enableChoiceButtons() {
    ELEMENTS.choiceButtons.forEach(btn => { btn.disabled = false; });
}

function clearSelectedButton() {
    ELEMENTS.choiceButtons.forEach(btn => btn.classList.remove('selected'));
}

function setSelectedButton(choiceKey) {
    clearSelectedButton();
    const btn = document.querySelector(`.choice-btn[data-choice="${choiceKey}"]`);
    if (btn) btn.classList.add('selected');
}

function updateUI() {
    ELEMENTS.playerScore.textContent = GameState.playerScore;
    ELEMENTS.computerScore.textContent = GameState.computerScore;
    ELEMENTS.drawScore.textContent = GameState.draws;
    ELEMENTS.roundNumber.textContent = Math.max(1, GameState.roundNumber + (GameState.gameOver ? 0 : 1));
    ELEMENTS.winPercentage.textContent = `${getWinPercentage()}%`;
}

function resetDisplayChoices() {
    const playerEmoji = ELEMENTS.playerChoice.querySelector('.choice-emoji');
    const computerEmoji = ELEMENTS.computerChoice.querySelector('.choice-emoji');

    ELEMENTS.playerChoice.classList.remove('revealing');
    ELEMENTS.computerChoice.classList.remove('revealing');

    playerEmoji.textContent = '❓';
    computerEmoji.textContent = '❓';

    ELEMENTS.playerChoiceName.textContent = '—';
    ELEMENTS.computerChoiceName.textContent = '—';
}

function resetResultArea() {
    ELEMENTS.resultArea.classList.remove('win', 'lose', 'draw');
    ELEMENTS.resultMessage.textContent = 'Choose your weapon to start!';
    ELEMENTS.resultDetail.textContent = '';
}

function resetArenaStates() {
    ELEMENTS.playerSide.classList.remove('win-state', 'lose-state', 'draw-state');
    ELEMENTS.computerSide.classList.remove('win-state', 'lose-state', 'draw-state');
    ELEMENTS.playerScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow');
    ELEMENTS.computerScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow');
    ELEMENTS.drawScoreCard.classList.remove('win-glow', 'draw-glow', 'lose-glow');
}

function resetGame(fullReset = true) {
    initAudio();
    playSound('reset');

    ELEMENTS.resetBtn.classList.add('resetting');
    setTimeout(() => ELEMENTS.resetBtn.classList.remove('resetting'), 600);

    GameState.playerScore = 0;
    GameState.computerScore = 0;
    GameState.draws = 0;
    GameState.roundNumber = 0;
    GameState.gameOver = false;

    if (fullReset) {
        GameState.history = [];
        renderHistory();
    }

    hideGameOverBanner();
    resetDisplayChoices();
    resetResultArea();
    resetArenaStates();
    clearSelectedButton();
    enableChoiceButtons();
    updateUI();
    saveGameState();
}

function playGame(playerChoice) {
    initAudio();

    if (GameState.gameOver) return;
    if (!CHOICES[playerChoice]) return;

    playSound('click');
    setSelectedButton(playerChoice);
    disableChoiceButtons();

    const playerEmoji = ELEMENTS.playerChoice.querySelector('.choice-emoji');
    const computerEmoji = ELEMENTS.computerChoice.querySelector('.choice-emoji');
    playerEmoji.textContent = '🌀';
    computerEmoji.textContent = '🌀';
    ELEMENTS.playerChoiceName.textContent = 'Choosing...';
    ELEMENTS.computerChoiceName.textContent = 'Choosing...';

    const computerChoice = getComputerChoice();

    setTimeout(() => {
        updateChoiceDisplay(ELEMENTS.playerChoice, playerChoice);
        ELEMENTS.playerChoiceName.textContent = CHOICES[playerChoice].name;
        playSound('reveal');
    }, 350);

    setTimeout(() => {
        updateChoiceDisplay(ELEMENTS.computerChoice, computerChoice);
        ELEMENTS.computerChoiceName.textContent = CHOICES[computerChoice].name;
        playSound('reveal');
    }, 700);

    setTimeout(() => {
        const result = determineWinner(playerChoice, computerChoice);

        updateScore(result);
        updateScoreCards(result);
        setArenaStates(result);
        updateResultUI(result, playerChoice, computerChoice);
        addHistoryEntry(playerChoice, computerChoice, result);
        updateUI();
        saveGameState();

        playSound(result);

        if (result === 'win') triggerConfetti();

        if (!checkBestOf5GameOver()) {
            setTimeout(() => {
                enableChoiceButtons();
            }, 600);
        }
    }, 1100);
}

function saveGameState() {
    try {
        const toSave = {
            playerScore: GameState.playerScore,
            computerScore: GameState.computerScore,
            draws: GameState.draws,
            roundNumber: GameState.roundNumber,
            history: GameState.history.slice(0, 20),
            mode: GameState.mode
        };
        localStorage.setItem(STORAGE_KEYS.gameState, JSON.stringify(toSave));
    } catch (e) {
    }
}

function loadGameState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.gameState);
        if (saved) {
            const data = JSON.parse(saved);
            GameState.playerScore = data.playerScore || 0;
            GameState.computerScore = data.computerScore || 0;
            GameState.draws = data.draws || 0;
            GameState.roundNumber = data.roundNumber || 0;
            GameState.history = data.history || [];
            if (data.mode) setMode(data.mode, false);
        }

        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
        if (savedTheme) setTheme(savedTheme, false);

        const savedSound = localStorage.getItem(STORAGE_KEYS.sound);
        if (savedSound !== null) {
            GameState.soundEnabled = savedSound === 'true';
            ELEMENTS.soundIcon.textContent = GameState.soundEnabled ? '🔊' : '🔇';
        }
    } catch (e) {
    }
}

function setMode(mode, save = true) {
    GameState.mode = mode;

    ELEMENTS.modeButtons.forEach(btn => {
        const isActive = btn.dataset.mode === mode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    ELEMENTS.bestOfInfo.hidden = mode !== 'bestof5';

    if (save) {
        saveGameState();
        if (mode === 'bestof5') {
            resetGame(false);
        }
    }
}

function toggleSound() {
    initAudio();
    GameState.soundEnabled = !GameState.soundEnabled;
    ELEMENTS.soundIcon.textContent = GameState.soundEnabled ? '🔊' : '🔇';
    localStorage.setItem(STORAGE_KEYS.sound, String(GameState.soundEnabled));

    if (GameState.soundEnabled) playSound('click');
}

function setTheme(theme, save = true) {
    GameState.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    ELEMENTS.themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    if (save) localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function toggleTheme() {
    const newTheme = GameState.theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    initAudio();
    playSound('click');
}

function handleChoiceClick(e) {
    const btn = e.target.closest('.choice-btn');
    if (!btn || btn.disabled) return;

    const choice = btn.dataset.choice;
    if (choice) playGame(choice);
}

function handleKeydown(e) {
    if (e.repeat) return;

    const keyMap = {
        'r': 'rock',
        'p': 'paper',
        's': 'scissors'
    };

    const choice = keyMap[e.key.toLowerCase()];
    if (choice && !GameState.gameOver && !ELEMENTS.choiceButtons[0].disabled) {
        playGame(choice);
    }
}

function initEventListeners() {
    ELEMENTS.choiceButtons.forEach(btn => {
        btn.addEventListener('click', handleChoiceClick);
    });

    ELEMENTS.resetBtn.addEventListener('click', () => resetGame(true));
    ELEMENTS.playAgainBtn.addEventListener('click', () => resetGame(false));
    ELEMENTS.clearHistoryBtn.addEventListener('click', () => {
        GameState.history = [];
        renderHistory();
        saveGameState();
        initAudio();
        playSound('click');
    });

    ELEMENTS.modeButtons.forEach(btn => {
        btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    ELEMENTS.soundToggle.addEventListener('click', toggleSound);
    ELEMENTS.themeToggle.addEventListener('click', toggleTheme);

    document.addEventListener('keydown', handleKeydown);
}

function init() {
    loadGameState();
    initEventListeners();
    updateUI();
    renderHistory();

    if (GameState.mode === 'bestof5') {
        ELEMENTS.bestOfInfo.hidden = false;
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
