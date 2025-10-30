// ========== 3) Random sentence generation ==========
const SENTENCES = [
    "The quick brown fox jumps over the lazy dog.",
    "Typing is a skill that grows with practice.",
    "Small steps each day build strong habits.",
    "Keep your eyes on the screen and relax your shoulders.",
    "Consistency beats intensity when learning to type.",
    "Clean code is a kind of kindness to your future self.",
    "JavaScript runs in the browser and reacts to your input.",
    "Focus on accuracy first, speed will come next.",
    "Breathe, read the line, and then type steadily.",
    "Practice makes progress, not perfection."
];

const promptEl = document.getElementById('prompt');
const typedEl = document.getElementById('typed');
const timeEl = document.getElementById('time');
const resultsEl = document.getElementById('results');
const wpmEl = document.getElementById('wpm');
const accuracyEl = document.getElementById('accuracy');
const correctWordsEl = document.getElementById('correctWords');
const totalWordsEl = document.getElementById('totalWords');
const newTextBtn = document.getElementById('newTextBtn');
const resetBtn = document.getElementById('resetBtn');

function pickRandomSentence() {
    const idx = Math.floor(Math.random() * SENTENCES.length);
    return SENTENCES[idx];
}

function showNewPrompt() {
    currentPrompt = pickRandomSentence();
    promptEl.textContent = currentPrompt;
}

let currentPrompt = '';
showNewPrompt();

// ========== 4) Countdown timer logic ==========
let timeLeft = 60;
let timerId = null;
let hasStarted = false;
let startTimestamp = 0;

function startTimer() {
    timerId = setInterval(() => {
        timeLeft -= 1;
        timeEl.textContent = String(timeLeft);
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}
function stopTimer() { clearInterval(timerId); timerId = null; }

typedEl.addEventListener('input', () => {
    if (!hasStarted && typedEl.value.length > 0) {
        hasStarted = true;
        startTimestamp = Date.now();
        startTimer();
    }
    if (timeLeft <= 0) endGame();
});

// ========== 5) End-game: compute WPM & accuracy ==========
function endGame() {
    if (timerId) stopTimer();
    if (timeLeft < 0) timeLeft = 0;
    timeEl.textContent = String(timeLeft);
    typedEl.disabled = true;

    const original = currentPrompt.trim();
    const typed = typedEl.value.trim();

    const originalWords = original.split(/\s+/);
    const typedWords = typed.split(/\s+/);

    let correctWords = 0;
    const compareCount = Math.min(originalWords.length, typedWords.length);
    for (let i = 0; i < compareCount; i++) {
        if (typedWords[i] === originalWords[i]) correctWords++;
    }

    const maxLen = Math.max(original.length, typed.length);
    let matchingChars = 0;
    for (let i = 0; i < Math.min(original.length, typed.length); i++) {
        if (typed[i] === original[i]) matchingChars++;
    }
    const accuracy = maxLen === 0 ? 0 : Math.round((matchingChars / original.length) * 100);

    const elapsedMs = Math.max(1, Date.now() - startTimestamp);
    const elapsedMinutes = elapsedMs / (1000 * 60);
    const wpm = Math.round(correctWords / elapsedMinutes);

    wpmEl.textContent = String(wpm);
    accuracyEl.textContent = String(accuracy);
    correctWordsEl.textContent = String(correctWords);
    totalWordsEl.textContent = String(originalWords.length);

    resultsEl.hidden = false;
}

// ========== 6) Controls ==========
function resetGame({ keepPrompt = true } = {}) {
    if (timerId) stopTimer();
    timeLeft = 60;
    hasStarted = false;
    startTimestamp = 0;
    timeEl.textContent = '60';
    typedEl.value = '';
    typedEl.disabled = false;
    typedEl.focus();
    resultsEl.hidden = true;
    if (!keepPrompt) showNewPrompt();
}

newTextBtn.addEventListener('click', () => resetGame({ keepPrompt: false }));
resetBtn.addEventListener('click', () => resetGame());