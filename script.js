'use strict';

let number = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
}

document.querySelector('.check').addEventListener('click', () => {
  if (score <= 0) {
    return;
  }

  const guess = Number(document.querySelector('.guess').value);

  if (!guess) {
    displayMessage('⛔ No number!');
  } else if (guess === number) {
    document.querySelector('.number').textContent = number;
    displayMessage('🎉 Correct Number!');
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess !== number) {
    displayMessage(guess > number ? '📈 Too high!' : '📉 Too low!');
    score--;

    if (score <= 0) {
      displayMessage('💥 You lost the game!');
    }
    document.querySelector('.score').textContent = score;
  }
});

document.querySelector('.again').addEventListener('click', () => {
  number = Math.trunc(Math.random() * 20) + 1;
  score = 20;

  document.querySelector('body').style.removeProperty('background-color');
  document.querySelector('.number').style.removeProperty('width');

  document.querySelector('.number').textContent = '?';
  document.querySelector('.score').textContent = score;
  displayMessage('Start guessing...');
  document.querySelector('.guess').value = '';
});
