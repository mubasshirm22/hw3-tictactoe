// grab all the cells (the 9 squares)
const cells = document.querySelectorAll(".cell");

// grab the text that shows whose turn it is
const statusText = document.querySelector(".game--status");

// grab the restart button
const restartBtn = document.querySelector(".game--restart");

// this array keeps track of the board state
// each index matches a square on the board
let board = ["", "", "", "", "", "", "", "", ""];

// keep track of whose turn it is
let currentPlayer = "X";

// tells us if the game is still going
let gameActive = true;

// all possible winning combinations
const winningCombos = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
];

// runs when a cell is clicked
function handleCellClick(e) {
  const cell = e.target; // the cell that was clicked
  const index = cell.getAttribute("data-cell-index"); // which cell number it is

  // if the cell is already filled or the game is over, do nothing
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // place the current player's symbol
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  // check if the current player won
  if (checkWin()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  // check if the game is a draw
  if (checkDraw()) {
    statusText.textContent = "Draw!";
    gameActive = false;
    return;
  }

  // switch players
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }

  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// checks if there is a winning combination
function checkWin() {
  for (let i = 0; i < winningCombos.length; i++) {
    const [a, b, c] = winningCombos[i];

    // check if all three spots match and are not empty
    if (
      board[a] !== "" &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return true;
    }
  }
  return false;
}

// checks if the board is full
function checkDraw() {
  return !board.includes("");
}

// resets the game
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  // clear all the cells
  cells.forEach(cell => {
    cell.textContent = "";
  });
}

// add click listeners to each cell
cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

// add click listener to restart button
restartBtn.addEventListener("click", restartGame);

// show initial status
statusText.textContent = "Player X's turn";