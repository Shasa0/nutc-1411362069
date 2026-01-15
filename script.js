let ROWS = 9;
let COLS = 9;
let MINES = 10;

let firstClick;
let board, revealed, flagged, buttons;
let gameEnded = false;


const dirs = [
  [-1,-1],[-1,0],[-1,1],
  [0,-1],        [0,1],
  [1,-1],[1,0],[1,1]
];

const gameDiv = document.getElementById("game");

function setDifficulty(level) {
  if (level === "easy") {
    ROWS = 9; COLS = 9; MINES = 10;
  } else if (level === "medium") {
    ROWS = 16; COLS = 16; MINES = 40;
  } else if (level === "hard") {
    ROWS = 16; COLS = 30; MINES = 99;
  }
  initGame();
}

function initGame() {
  firstClick = true;
  gameEnded = false;

  board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  revealed = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  flagged = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  buttons = [];

  gameDiv.innerHTML = "";
  gameDiv.style.gridTemplateColumns = `repeat(${COLS}, 32px)`;

  for (let r = 0; r < ROWS; r++) {
    buttons[r] = [];
    for (let c = 0; c < COLS; c++) {
      const btn = document.createElement("button");

      btn.onclick = () => openCell(r, c);
      btn.oncontextmenu = (e) => {
        e.preventDefault();
        toggleFlag(r, c);
      };

      gameDiv.appendChild(btn);
      buttons[r][c] = btn;
    }
  }
}

function openCell(r, c) {
    if (gameEnded) return;

    if (firstClick) {
        placeMines(r, c);
        calculateNumbers();
        firstClick = false;
    }

if (!inRange(r, c) || revealed[r][c] || flagged[r][c]) return;

    revealed[r][c] = true;
    const btn = buttons[r][c];
    btn.classList.add("open");

if (board[r][c] === -1) {
        btn.textContent = "💣";
        gameOver();
        eturn;
    }

if (board[r][c] > 0) {
        btn.textContent = board[r][c];
        checkWin();
        return;
    }

for (const [dr, dc] of dirs) {
        openCell(r + dr, c + dc);
    }

  checkWin();
}

function placeMines(sr, sc) 
{
  let mines = 0;
  while (mines < MINES) {
    const r = Math.floor(Math.random() * ROWS);
    const c = Math.floor(Math.random() * COLS);

    if (Math.abs(r - sr) <= 1 && Math.abs(c - sc) <= 1) continue;
    if (board[r][c] !== -1) {
      board[r][c] = -1;
      mines++;
    }
  }
}

function calculateNumbers() 
{
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] === -1) continue;

      let count = 0;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (inRange(nr, nc) && board[nr][nc] === -1) count++;
      }
      board[r][c] = count;
    }
  }
}

function toggleFlag(r, c) {
if (gameEnded) return;
if (revealed[r][c]) return;

  flagged[r][c] = !flagged[r][c];
  buttons[r][c].textContent = flagged[r][c] ? "🚩" : "";
}

function gameOver() {
gameEnded = true;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] === -1) {
        buttons[r][c].textContent = "💣";
      }
    }
  }
  setTimeout(() => alert("你踩到地雷了！"), 100);
}

function checkWin() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] !== -1 && !revealed[r][c]) return;
    }
  }
    gameEnded = true; 
    setTimeout(() => alert("你贏了！"), 100);
}

function inRange(r, c) {
  return r >= 0 && r < ROWS && c >= 0 && c < COLS;
}

initGame();
