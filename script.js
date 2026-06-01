// ===== TYPING TEST - SIMPLE & CLEAN =====

// --- Data ---
const paragraphs = [
    "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the English alphabet at least once.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. Keep pushing forward every day.",
    "In the middle of difficulty lies opportunity. The greatest discoveries often come from the hardest challenges we face.",
    "Technology is best when it brings people together. We build tools to connect, create, and share our stories with the world.",
    "The only way to do great work is to love what you do. If you haven't found it yet, keep looking and don't settle.",
    "Creativity is intelligence having fun. Never stop exploring new ideas and expressing yourself through your unique talents.",
    "Believe you can and you're halfway there. Confidence comes from preparation and the willingness to try again after failure.",
    "Your time is limited, so don't waste it living someone else's life. Have the courage to follow your heart and intuition."
];

// --- Elements ---
const typingText = document.getElementById('typing-text');
const inputField = document.getElementById('input-field');
const timerTag = document.getElementById('timer');
const mistakeTag = document.getElementById('mistakes');
const wpmTag = document.getElementById('wpm');
const cpmTag = document.getElementById('cpm');
const progressFill = document.getElementById('progress-fill');
const resultPopup = document.getElementById('result-popup');

// --- State ---
let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;
let currentText = '';

// --- Functions ---

// Load a random paragraph
function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    currentText = paragraphs[randomIndex];

    // Clear and reset
    typingText.innerHTML = '';
    inputField.value = '';
    charIndex = 0;
    mistakes = 0;
    isTyping = false;
    timeLeft = maxTime;

    // Create span for each character
    currentText.split('').forEach(char => {
        const span = document.createElement('span');
        span.textContent = char;
        span.classList.add('char');
        typingText.appendChild(span);
    });

    // Highlight first character
    typingText.querySelectorAll('span')[0].classList.add('active');

    // Reset stats
    updateStats();
    progressFill.style.width = '0%';
    clearInterval(timer);
}

// Update display stats
function updateStats() {
    timerTag.textContent = timeLeft + 's';
    mistakeTag.textContent = mistakes;

    // Calculate WPM: (chars typed / 5) / (time in minutes)
    let wpm = Math.round(((charIndex - mistakes) / 5) / (maxTime - timeLeft) * 60);
    wpm = wpm < 0 || !wpm || wpm === Infinity ? 0 : wpm;
    wpmTag.textContent = wpm;

    // Calculate CPM: chars per minute
    let cpm = Math.round((charIndex - mistakes) / (maxTime - timeLeft) * 60);
    cpm = cpm < 0 || !cpm || cpm === Infinity ? 0 : cpm;
    cpmTag.textContent = cpm;

    // Update progress bar
    const progress = (charIndex / currentText.length) * 100;
    progressFill.style.width = progress + '%';
}

// Handle user typing
function handleTyping() {
    const typedText = inputField.value;
    const characters = typingText.querySelectorAll('span');

    // Start timer on first keystroke
    if (!isTyping) {
        isTyping = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateStats();
            } else {
                // Time's up!
                clearInterval(timer);
                showResult();
            }
        }, 1000);
    }

    // Check each character
    charIndex = typedText.length;
    mistakes = 0;

    characters.forEach((char, index) => {
        // Remove all state classes
        char.classList.remove('correct', 'incorrect', 'active');

        if (index < typedText.length) {
            // Character has been typed
            if (typedText[index] === currentText[index]) {
                char.classList.add('correct');
            } else {
                char.classList.add('incorrect');
                mistakes++;
            }
        } else if (index === typedText.length) {
            // Current position cursor
            char.classList.add('active');
        }
    });

    updateStats();

    // Check if complete
    if (typedText.length >= currentText.length) {
        clearInterval(timer);
        showResult();
    }
}

// Show result popup
function showResult() {
    const finalWPM = wpmTag.textContent;
    const finalCPM = cpmTag.textContent;
    const totalChars = currentText.length;
    const accuracy = Math.round(((totalChars - mistakes) / totalChars) * 100);

    document.getElementById('final-wpm').textContent = finalWPM;
    document.getElementById('final-cpm').textContent = finalCPM;
    document.getElementById('final-mistakes').textContent = mistakes;
    document.getElementById('final-accuracy').textContent = accuracy + '%';

    resultPopup.classList.add('show');
    inputField.blur();
}

// Hide result popup
function hideResult() {
    resultPopup.classList.remove('show');
}

// Reset everything
function resetTest() {
    hideResult();
    loadParagraph();
    inputField.focus();
}

// --- Event Listeners ---

// Typing input
inputField.addEventListener('input', handleTyping);

// Click on text area to focus input
document.querySelector('.text-display').addEventListener('click', () => {
    inputField.focus();
});

// Buttons
document.getElementById('restart-btn').addEventListener('click', resetTest);
document.getElementById('new-text-btn').addEventListener('click', () => {
    hideResult();
    loadParagraph();
    inputField.focus();
});
document.getElementById('popup-restart').addEventListener('click', resetTest);

// Prevent pasting
inputField.addEventListener('paste', (e) => {
    e.preventDefault();
});

// --- Initialize ---
loadParagraph();
