const colors = ['red', 'blue', 'green', 'purple', 'orange', 'pink'];
let cards = [];
let selectedCards = [];
let score = 0;
let timeLeft = 30;
let timerId = null;

const startBtn = document.getElementById('startbtn');
const gameContainer = document.getElementById('game-container');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function createCards() {
    gameContainer.innerHTML = '';
    cards = shuffle([...colors, ...colors]);
    cards.forEach(color => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.color = color;
        card.textContent = '?';
        card.onclick = () => flipCard(card);
        gameContainer.appendChild(card);
    });
}

function flipCard(card) {
    if (card.classList.contains('matched') || selectedCards.includes(card) || selectedCards.length === 2) {
        return;
    }
    card.textContent = card.dataset.color;
    card.style.backgroundColor = card.dataset.color;
    selectedCards.push(card);

    if (selectedCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    const [first, second] = selectedCards;
    if (first.dataset.color === second.dataset.color) {
        first.classList.add('matched');
        second.classList.add('matched');
        score += 2;
        scoreEl.textContent = `Score: ${score}`;
    } else {
        first.textContent = '?';
        second.textContent = '?';
        first.style.backgroundColor = '';
        second.style.backgroundColor = '';
    }
    selectedCards = [];
}

function startGame() {
    clearInterval(timerId);
    score = 0;
    timeLeft = 30;
    selectedCards = [];
    scoreEl.textContent = 'Score: 0';
    timerEl.textContent = 'Time Left: 30';
    startBtn.disabled = true;
    createCards();

    timerId = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time Left: ${timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(timerId);
            startBtn.disabled = false;
            alert('Game Over!');
        }
    }, 1000);
}

startBtn.onclick = startGame;