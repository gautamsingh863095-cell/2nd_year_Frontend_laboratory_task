let cells = document.querySelectorAll(".cell");

let statusText = document.getElementById("status");

let restartBtn = document.getElementById("restart");

let currentPlayer = "X";

let gameOver = false;

// All 8 winning combinations
let winningPatterns = [
[0, 1, 2],
[3, 4, 5],
[6, 7, 8],
[0, 3, 6],
[1, 4, 7],
[2, 5, 8],
[0, 4, 8],
[2, 4, 6]
];

// Handle cell clicks
cells.forEach((cell) => {

cell.addEventListener("click", () => {

    if (cell.innerText !== "" || gameOver) {
        return;
    }

    cell.innerText = currentPlayer;

    checkWinner();

    if (!gameOver) {

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        statusText.innerText = "Player " + currentPlayer + "'s Turn";

    }

});

});

// Check winner or draw
function checkWinner() {

for (let pattern of winningPatterns) {

    let a = cells[pattern[0]].innerText;
    let b = cells[pattern[1]].innerText;
    let c = cells[pattern[2]].innerText;

    if (a !== "" && a === b && b === c) {

        statusText.innerText = "Player " + a + " Wins!";

        gameOver = true;

        return;
    }

}

let draw = true;

cells.forEach((cell) => {

    if (cell.innerText === "") {
        draw = false;
    }

});

if (draw) {

    statusText.innerText = "Match Draw!";

    gameOver = true;

}

}

// Restart game
restartBtn.addEventListener("click", () => {

cells.forEach((cell) => {
    cell.innerText = "";
});

currentPlayer = "X";

gameOver = false;

statusText.innerText = "Player X's Turn";

});