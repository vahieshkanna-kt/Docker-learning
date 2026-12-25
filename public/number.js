
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

guessBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

function checkGuess() {

    if (gameOver) return;

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.textContent = "Please enter a number between 1 and 100!";
        return;
    }

    attempts++;
    attemptsDisplay.textContent = attempts;

    if (guess === randomNumber) {
        message.textContent = "🎉 Congratulations! You won!";
        gameOver = true;
        guessBtn.disabled = true;
    }
    else if (guess < randomNumber) {
        message.textContent = "📉 Too low! Try a bigger number.";
    }
    else {
        message.textContent = "📈 Too high! Try a smaller number.";
    }

    guessInput.value = "";
    guessInput.focus();
}

restartBtn.addEventListener("click", restartGame);

function restartGame() {

    randomNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;
    gameOver = false;

    attemptsDisplay.textContent = "0";
    message.textContent = "Start guessing!";

    guessInput.value = "";
    guessBtn.disabled = false;

    guessInput.focus();
}
