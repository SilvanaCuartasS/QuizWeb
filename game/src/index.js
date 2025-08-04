import { gameData } from '../data/index.js';


const scrambledWordElement = document.getElementById('scrambled-word');
const userInputElement = document.getElementById('user-input');
const checkButton = document.getElementById('check-btn');
const randomButton = document.getElementById('random-btn');
const resultElement = document.getElementById('result');
const correctCountElement = document.getElementById('correct-count');
const incorrectCountElement = document.getElementById('incorrect-count');


let currentWord = '';
let correctCount = 0;
let incorrectCount = 0;

// Función para desordenar una palabra
function scrambleWord(word) {
  return word.split('').sort(() => Math.random() - 0.5).join('');
}

// Función para obtener palabra aleatoria
function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * gameData.length);
  currentWord = gameData[randomIndex].word.toLowerCase();
  scrambledWordElement.textContent = scrambleWord(currentWord);
  userInputElement.value = '';
  resultElement.textContent = '';
  resultElement.className = 'result';
  userInputElement.focus();
}

// Función para verificar respuesta
function checkAnswer() {
  const userAnswer = userInputElement.value.trim().toLowerCase();
  
  if (!userAnswer) return;
  
  if (userAnswer === currentWord) {
    resultElement.textContent = '¡Correcto! ☑️';
    resultElement.className = 'result correct';
    correctCount++;
    correctCountElement.textContent = correctCount;
  } else {
    resultElement.textContent = 'Incorrecto ✖️ ¡Inténtalo de nuevo!';
    resultElement.className = 'result incorrect';
    incorrectCount++;
    incorrectCountElement.textContent = incorrectCount;
  }
}

// Event listeners
checkButton.addEventListener('click', checkAnswer);
randomButton.addEventListener('click', getRandomWord);
userInputElement.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkAnswer();
});

// Inicializar juego
getRandomWord();