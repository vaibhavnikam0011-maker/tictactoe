const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let playerScore = 0;
let computerScore = 0;
let gameOver = false;

const winningCombos = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function checkWinner() {
    for (let combo of winningCombos) {
        const [a,b,c] = combo;

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ) {
            return cells[a].textContent;
        }
    }
    return null;
}

function finishGame(winner) {
    gameOver = true;

    if (winner === "X") {
        playerScore++;
        statusText.textContent = "You Win! 🎉";
    } else if (winner === "O") {
        computerScore++;
        statusText.textContent = "Computer Wins! 🤖";
    } else {
        statusText.textContent = "It's a Draw!";
    }

    document.getElementById("playerScore").textContent = playerScore;
    document.getElementById("computerScore").textContent = computerScore;
}

function findBestMove(mark) {
    for (let i = 0; i < 9; i++) {
        if (cells[i].textContent === "") {
            cells[i].textContent = mark;

            const winner = checkWinner();

            cells[i].textContent = "";

            if (winner === mark) return i;
        }
    }
    return -1;
}

function computerMove() {
    const emptyCells = [...cells].filter(
        cell => cell.textContent === ""
    );

    if (emptyCells.length === 0) return;

    let move = findBestMove("O");

    if (move === -1) move = findBestMove("X");

    if (move === -1) {
        const randomCell = emptyCells[
            Math.floor(Math.random() * emptyCells.length)
        ];
        move = [...cells].indexOf(randomCell);
    }

    cells[move].textContent = "O";

    const winner = checkWinner();

    if (winner) {
        finishGame(winner);
    } else if ([...cells].every(cell => cell.textContent !== "")) {
        finishGame(null);
    } else {
        statusText.textContent = "Your Turn (X)";
    }
}

cells.forEach(cell => {
    cell.addEventListener("click", () => {

        if (cell.textContent !== "" || gameOver) return;

        cell.textContent = "X";

        const winner = checkWinner();

        if (winner) {
            finishGame(winner);
            return;
        }

        if ([...cells].every(c => c.textContent !== "")) {
            finishGame(null);
            return;
        }

        statusText.textContent = "Computer's Turn...";

        setTimeout(computerMove, 500);
    });
});

document.getElementById("restart").addEventListener("click", () => {
    cells.forEach(cell => cell.textContent = "");
    gameOver = false;
    statusText.textContent = "Your Turn (X)";
});