let questions = [];
let currentQuestionIndex = 0;
let correctCount = 0;
let score = 0;
let timeLeft = 20;
let timerInterval = null;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionNumEl = document.getElementById('question-number');
const questionTextEl = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const timeLeftEl = document.getElementById('time-left');
const currentScoreEl = document.getElementById('current-score');

const correctStatsEl = document.getElementById('correct-stats');
const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');

// Fetch Questions from JSON
async function loadQuestions() {
  try {
    const res = await fetch('data.json');
    questions = await res.json();
  } catch (error) {
    console.error('Failed to load data.json:', error);
  }
}

function startQuiz() {
  currentQuestionIndex = 0;
  correctCount = 0;
  score = 0;
  currentScoreEl.textContent = score;
  
  startScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  
  showQuestion();
}

function showQuestion() {
  clearInterval(timerInterval);
  timeLeft = 20;
  timeLeftEl.textContent = timeLeft;
  
  const q = questions[currentQuestionIndex];
  questionNumEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionTextEl.textContent = q.question;
  
  optionsContainer.innerHTML = '';
  q.options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    btn.textContent = `${String.fromCharCode(65 + index)}. ${opt}`;
    btn.onclick = () => selectAnswer(index);
    optionsContainer.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      nextQuestion(); // Time out = wrong answer (0 points)
    }
  }, 1000);
}

function selectAnswer(selectedIndex) {
  clearInterval(timerInterval);
  const q = questions[currentQuestionIndex];
  
  if (selectedIndex === q.answer) {
    correctCount++;
    score += 100;
    currentScoreEl.textContent = score;
  }
  
  nextQuestion();
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  
  // Display stats format: "Correct X out of 50"
  correctStatsEl.textContent = `Correct ${correctCount} out of ${questions.length}`;
  finalScoreEl.textContent = score;
  
  // Custom feedback messages based on performance
  if (correctCount === 50) {
    resultMessageEl.textContent = "PERFECT SCORE! You are a walking football encyclopedia!";
  } else if (correctCount >= 40) {
    resultMessageEl.textContent = "Outstanding! Your football knowledge is world-class!";
  } else if (correctCount >= 25) {
    resultMessageEl.textContent = "Solid performance! You clearly know your football trivia.";
  } else if (correctCount >= 10) {
    resultMessageEl.textContent = "Not bad, but you might need to watch a few more matches!";
  } else {
    resultMessageEl.textContent = "Ouch! You might want to switch from football to golf!";
  }
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);

// Initialize
loadQuestions();