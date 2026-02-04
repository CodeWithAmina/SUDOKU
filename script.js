// Sample Sudoku Puzzle
const puzzle = [
    [5,3,"", "",7,"", "", "", ""],
    [6,"", "",1,9,5,"", "", ""],
    ["",9,8,"", "", "", "",6,""],
    [8,"", "", "",6,"", "", "",3],
    [4,"", "",8,"",3,"", "",1],
    [7,"", "", "",2,"", "", "",6],
    ["",6,"", "", "", "",2,8,""],
    ["", "", "",4,1,9,"", "",5],
    ["", "", "", "",8,"", "",7,9]
];

const grid = document.getElementById("sudoku-grid");
let startTime;
let timerInterval;

// Create Sudoku Grid
function createGrid() {
    grid.innerHTML = "";
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            let cell = document.createElement("input");
            cell.type = "number";
            cell.min = 1;
            cell.max = 9;

            if (puzzle[r][c] !== "") {
                cell.value = puzzle[r][c];
                cell.disabled = true;
            }

            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener("input", validateInput);

            grid.appendChild(cell);
        }
    }
}

// Validate input
function validateInput(e) {
    const cell = e.target;
    const value = cell.value;
    const row = cell.dataset.row;
    const col = cell.dataset.col;

    if (value === "") return;

    if (!isValid(row, col, value)) {
        alert("Invalid move!");
        cell.value = "";
    }
}

// Check row, column, 3x3 box
function isValid(row, col, value) {
    const cells = document.querySelectorAll("input");

    for (let cell of cells) {
        if (
            cell.value == value &&
            (cell.dataset.row == row ||
             cell.dataset.col == col ||
             (Math.floor(cell.dataset.row / 3) == Math.floor(row / 3) &&
              Math.floor(cell.dataset.col / 3) == Math.floor(col / 3)))
        ) {
            if (cell !== event.target) return false;
        }
    }
    return true;
}

// Check Solution
function checkSolution() {
    const cells = document.querySelectorAll("input");
    for (let cell of cells) {
        if (cell.value === "") {
            document.getElementById("message").innerText = "Incomplete solution!";
            return;
        }
    }
    document.getElementById("message").innerText = "🎉 Congratulations! Sudoku Solved!";
    clearInterval(timerInterval);
}

// Timer
function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        let elapsed = Math.floor((Date.now() - startTime) / 1000);
        let minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
        let seconds = String(elapsed % 60).padStart(2, "0");
        document.getElementById("timer").innerText = `Time: ${minutes}:${seconds}`;
    }, 1000);
}

// New Game / Reset
function newGame() {
    clearInterval(timerInterval);
    createGrid();
    startTimer();
    document.getElementById("message").innerText = "";
}

// Initialize
createGrid();
startTimer();
