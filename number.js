
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {

    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (guess < 1 || guess > 100 || !Number.isInteger(guess)) {
        message.innerText = "Enter a number from 1 to 100!";
        return;
    }

    attempts++;

    if (guess === randomNumber) {
        message.innerText = "🎉 Correct! You won in " + attempts + " attempts!";
    }
    else if (guess < randomNumber) {
        message.innerText = "Too low! Try again.";
    }
    else {
        message.innerText = "Too high! Try again.";
    }
}

function restartGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("guess").value = "";
    document.getElementById("message").innerText = "Start guessing!";
}
