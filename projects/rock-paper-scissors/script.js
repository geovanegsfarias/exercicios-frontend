let humanScore = 0, computerScore = 0;

function getComputerChoice() {
    const computerChoice = Math.floor((Math.random() * 3));

    if (computerChoice === 0) {
        return "rock";
    } else if (computerChoice === 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

const btnRock = document.querySelector("#btn-rock");
const btnPaper = document.querySelector("#btn-paper");
const btnScissors = document.querySelector("#btn-scissors");
const btnRestart = document.querySelector("#btn-restart");
const roundResultText = document.querySelector(".round-result");
const scoreText = document.querySelector(".score");
const gameResultText = document.querySelector(".game-result");

function disableButtons() {
    btnRock.disabled = true;
    btnPaper.disabled = true;
    btnScissors.disabled = true;
}

function restartGame() {
    humanScore = 0;
    computerScore = 0;
    btnRock.disabled = false;
    btnPaper.disabled = false;
    btnScissors.disabled = false;
    btnRestart.disabled = true;
    roundResultText.textContent = "Choose between rock, paper, and scissors.";
    scoreText.textContent = "Your score: 0 - Computer score: 0";
    gameResultText.textContent = "The first to reach 5 points wins the game."
}

function playRound(computerChoice, humanChoice) {
    if (humanScore === 5 || computerScore === 5) {
        return;
    }

    if ((computerChoice === "rock" && humanChoice === "scissors") || (computerChoice === "paper" && humanChoice === "rock") || (computerChoice === "scissors" && humanChoice === "paper")) {
        roundResultText.textContent = `You lose the round! ${computerChoice} beats ${humanChoice} `;
        computerScore++;
    } else if ((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")) {
        roundResultText.textContent = `You won the round! ${humanChoice} beats ${computerChoice}`;
        humanScore++;
    } else {
        roundResultText.textContent = "The round ends in a draw!";
    }

    scoreText.textContent = `Your score: ${humanScore} - Computer score: ${computerScore}`;

    if (humanScore === 5) {
        gameResultText.textContent = `You won the game ${humanScore} to ${computerScore}!`;
    } else if (computerScore === 5) {
        gameResultText.textContent = `You lose the game ${humanScore} to ${computerScore}!`;
    }

    if (humanScore === 5 || computerScore === 5) {
        disableButtons();
        btnRestart.disabled = false;
    }
}

btnRock.addEventListener("click", () => {
    playRound(getComputerChoice(), "rock");
});

btnPaper.addEventListener("click", () => {
    playRound(getComputerChoice(), "paper");
});

btnScissors.addEventListener("click", () => {
    playRound(getComputerChoice(), "scissors");
});

btnRestart.addEventListener("click", () => {
    restartGame();
});