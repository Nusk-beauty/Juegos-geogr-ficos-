const flagImage = document.getElementById('flag-image');
const optionsContainer = document.getElementById('options-container');
const resultText = document.getElementById('result');

let countries = [];
let correctAnswer = null;
let streak = 0;
const achievementContainer = document.getElementById('achievement-container');
let quizMode = false;
let quizScore = 0;
let quizQuestionsAsked = 0;

const startQuizBtn = document.getElementById('start-quiz-btn');
const quizScoreContainer = document.getElementById('quiz-score-container');
const quizScoreEl = document.getElementById('quiz-score');

startQuizBtn.addEventListener('click', startQuiz);

async function fetchCountries() {
    try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags');
        countries = await response.json();
        loadNewQuestion();
    } catch (error) {
        console.error('Error fetching countries:', error);
        resultText.textContent = 'Failed to load country data. Please try again later.';
    }
}

function loadNewQuestion() {
    resultText.textContent = '';
    optionsContainer.innerHTML = '';
    if (quizMode) {
        startQuizBtn.classList.add('hidden');
    }

    // Select 4 random countries
    const randomCountries = [];
    for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * countries.length);
        randomCountries.push(countries[randomIndex]);
    }

    correctAnswer = randomCountries[0];

    // Set the flag image
    flagImage.src = correctAnswer.flags.svg;

    // Shuffle the options
    const shuffledOptions = randomCountries.sort(() => Math.random() - 0.5);

    // Create buttons for each option
    shuffledOptions.forEach(country => {
        const button = document.createElement('button');
        button.textContent = country.name.common;
        button.addEventListener('click', () => checkAnswer(country));
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedCountry) {
    if (quizMode) {
        quizQuestionsAsked++;
        if (selectedCountry.name.common === correctAnswer.name.common) {
            quizScore++;
            resultText.textContent = 'Correct!';
            resultText.style.color = 'green';
        } else {
            resultText.textContent = `Wrong! The correct answer was ${correctAnswer.name.common}`;
            resultText.style.color = 'red';
        }
        if (quizQuestionsAsked >= 10) {
            setTimeout(endQuiz, 2000);
        } else {
            setTimeout(loadNewQuestion, 2000);
        }
    } else {
        if (selectedCountry.name.common === correctAnswer.name.common) {
            resultText.textContent = 'Correct!';
            resultText.style.color = 'green';
            streak++;
            if (streak === 5) {
                showAchievement();
            }
        } else {
            resultText.textContent = `Wrong! The correct answer was ${correctAnswer.name.common}`;
            resultText.style.color = 'red';
            streak = 0;
        }
        setTimeout(loadNewQuestion, 2000); // Load new question after 2 seconds
    }
}

function showAchievement() {
    achievementContainer.classList.remove('hidden');
    setTimeout(() => {
        achievementContainer.classList.add('hidden');
    }, 3000);
}

function startQuiz() {
    quizMode = true;
    quizScore = 0;
    quizQuestionsAsked = 0;
    resultText.textContent = '';
    startQuizBtn.classList.add('hidden');
    quizScoreContainer.classList.add('hidden');
    loadNewQuestion();
}

function endQuiz() {
    quizMode = false;
    resultText.textContent = `Quiz Complete! Your score: ${quizScore}/10`;
    quizScoreEl.textContent = `${quizScore}/10`;
    quizScoreContainer.classList.remove('hidden');
    startQuizBtn.classList.remove('hidden');
}

fetchCountries();
