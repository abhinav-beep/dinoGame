const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreDisplay = document.getElementById("score");
const gameOverScreen = document.getElementById("game-over");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart");

let isJumping = false;
let score = 0;
let gameInterval;

function jump() {
  if (isJumping) return;
  isJumping = true;
  let position = 0;
  let upInterval = setInterval(() => {
    if (position >= 120) {
      clearInterval(upInterval);
      let downInterval = setInterval(() => {
        if (position <= 0) {
          clearInterval(downInterval);
          isJumping = false;
        }
        position -= 5;
        dino.style.bottom = position + "px";
      }, 20);
    }
    position += 5;
    dino.style.bottom = position + "px";
  }, 20);
}

function startGame() {
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  gameOverScreen.style.display = "none";
  obstacle.style.animation = "move 2s linear infinite";

  gameInterval = setInterval(() => {
    score++;
    scoreDisplay.textContent = "Score: " + score;

    let dinoRect = dino.getBoundingClientRect();
    let obstacleRect = obstacle.getBoundingClientRect();

    if (
      dinoRect.right > obstacleRect.left &&
      dinoRect.left < obstacleRect.right &&
      dinoRect.bottom > obstacleRect.top
    ) {
      endGame();
    }
  }, 100);
}

function endGame() {
  clearInterval(gameInterval);
  obstacle.style.animation = "none";
  finalScore.textContent = "Final Score: " + score;
  gameOverScreen.style.display = "block";
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    jump();
  }
});

restartBtn.addEventListener("click", () => {
  startGame();
});

// Start game on load
startGame();
