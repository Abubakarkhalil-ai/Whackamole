let currMolePipe;
let currBomb;
let score = 0;
let gameOver = false;
let moleIntervalId = null;
let bombIntervalId = null;

window.addEventListener("load", setGame);

function setGame() {
  const currentEmail = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === currentEmail);
  const name = user?.name || "Guest";
  const playerNameEl = document.getElementById("playerName");
  if (playerNameEl) playerNameEl.innerText = `Player: ${name}`;

  for (let i = 0; i < 9; i++) {
    let tile = document.createElement("div");
    tile.id = i.toString();
    tile.addEventListener("click", selectPipe);
    document.getElementById("board").appendChild(tile);
  }
  moleIntervalId = setInterval(setMole, 500);
  bombIntervalId = setInterval(setBomb, 1000);
}

function getRandomPipe() {
  let num = Math.floor(Math.random() * 9);
  return num.toString();
}

function setMole() {
  if (gameOver) return;
  if (currMolePipe) currMolePipe.innerHTML = "";

  let mole = document.createElement("img");
  mole.src = "../Images/mole.png";
  mole.classList.add("mole");

  let num = getRandomPipe();
  if (currMolePipe && currBomb && currBomb.id == num) return;
  currMolePipe = document.getElementById(num);
  currMolePipe.appendChild(mole);
}

function selectPipe() {
  if (gameOver) return;

  if (this === currMolePipe) {
    score += 5;
    const scoreEl = document.getElementById("score");
    if (scoreEl) scoreEl.innerText = score.toString();
    return;
  }

  if (this === currBomb) {
    const scoreEl = document.getElementById("score");
    if (scoreEl) scoreEl.innerText = "GAME OVER: " + score.toString();
    gameOver = true;

    const playBtn = document.getElementById("playAgainBtn");
    if (playBtn) playBtn.style.display = "inline";

    saveRanking(score);
    clearInterval(moleIntervalId);
    clearInterval(bombIntervalId);

    // optional: remove redirect if you want player to use Play Again button
    setTimeout(() => {
      window.location.href = "../html/ranking.html";
    }, 3000);
  }
}

function setBomb() {
  if (gameOver) return;
  if (currBomb) currBomb.innerHTML = "";

  let Bomb = document.createElement("img");
  Bomb.src = "../Images/Bomb.png";
  Bomb.classList.add("bomb");

  let num = getRandomPipe();
  if (currBomb && currMolePipe && currMolePipe.id == num) return;
  currBomb = document.getElementById(num);
  currBomb.appendChild(Bomb);
}

// single saveRanking function (keep this)
function saveRanking(finalScore) {
  const currentEmail = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === currentEmail);
  const name = user?.name || "Guest";
  const rankings = JSON.parse(localStorage.getItem("rankings")) || [];

  rankings.push({
    name,
    email: currentEmail,
    score: finalScore,
    date: new Date().toISOString()
  });

  localStorage.setItem("rankings", JSON.stringify(rankings));
}

// attach play-again listener safely
document.addEventListener("DOMContentLoaded", () => {
  const playAgainBtn = document.getElementById("playAgainBtn");
  if (playAgainBtn) {
    playAgainBtn.addEventListener("click", () => {
      location.reload();
    });
  }
});