'use strict';

let userScore = 20

let secretNumber = Math.trunc(Math.random() * 20) + 1
console.log(secretNumber)

document.querySelector('.check').addEventListener
('click', function() {
  let userGuess = parseInt(document.querySelector('.guess').value);

  // When there is an invalid answer
  if (!userGuess || userGuess > 20 || userGuess < 1) {
    document.querySelector('.message').textContent = "No valid number!";

  // When player wins
  } else if (userGuess === secretNumber) {
    document.querySelector('.score').textContent = userScore
    document.querySelector('.message').textContent = "🎉 That's Correct!";
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60b347'
    document.querySelector('.number').style.width = '30rem'


    let userHighscore = document.querySelector('.highscore').textContent;

    if (userScore > userHighscore) {
      document.querySelector('.highscore').textContent = userScore;
    }
  } else if (userScore > 1) {
    userScore--
    document.querySelector('.score').textContent = userScore
    userGuess = parseInt(document.querySelector('.guess').value);

    document.querySelector('.message').textContent =
      userGuess > secretNumber  ? "To High. Guess again!" : "To Low. Guess again!";

  } else if (userScore === 1) {
    document.querySelector('.message').textContent = "You lost the game."
    userScore--
    document.querySelector('.score').textContent = userScore
  }
});

document.querySelector('.again').addEventListener
('click', function() {
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').textContent = '?'
  document.querySelector('.number').style.width = '15rem'
  userScore = 20
  document.querySelector('.score').textContent = userScore
  document.querySelector('.message').textContent = "Start guessing..."
  document.querySelector('.guess').value = "";
  secretNumber = Math.trunc(Math.random() * 20) + 1
  console.log(secretNumber)
})




















