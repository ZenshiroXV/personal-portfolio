
// GET HTML ELEMENTS

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const bestDisplay = document.getElementById("best-score");
const statusDisplay = document.getElementById("snake-status");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");


// GAME SETTINGS

const tileSize = 20;
const tileCount = canvas.width / tileSize;

let snake;
let apple;

let directionX;
let directionY;

let nextDirectionX;
let nextDirectionY;

let score = 0;

let bestScore = Number(localStorage.getItem("snakeBestScore")) || 0;

let gameInterval = null;
let gameRunning = false;
let gameOver = false;


// DISPLAY BEST SCORE

bestDisplay.textContent = bestScore;


// RESET GAME

function resetGame() {

    clearInterval(gameInterval);
    gameInterval = null;

    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    directionX = 1;
    directionY = 0;

    nextDirectionX = 1;
    nextDirectionY = 0;

    score = 0;

    gameRunning = false;
    gameOver = false;

    scoreDisplay.textContent = score;
    statusDisplay.textContent = "Press Start Game to begin!";

    startButton.textContent = "Start Game";

    createApple();
    drawGame();
}


// CREATE APPLE

function createApple() {

    apple = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };

    // Make sure apple does not spawn inside snake
    for (let part of snake) {

        if (part.x === apple.x && part.y === apple.y) {
            createApple();
            return;
        }
    }
}


// START GAME

function startGame() {

    if (gameRunning) {
        return;
    }

    if (gameOver) {
        resetGame();
    }

    gameRunning = true;

    statusDisplay.textContent = "Game in progress!";

    startButton.textContent = "Playing...";

    gameInterval = setInterval(updateGame, 120);
}


// UPDATE GAME

function updateGame() {

    directionX = nextDirectionX;
    directionY = nextDirectionY;

    // Calculate new snake head position

    const head = {
        x: snake[0].x + directionX,
        y: snake[0].y + directionY
    };

    const eatingApple =
        head.x === apple.x && head.y === apple.y;

    // Check for wall collision

    if (
        head.x < 0 ||
        head.x >= tileCount ||
        head.y < 0 ||
        head.y >= tileCount
    ) {
        endGame();
        return;
    }

    // Check for collision with snake body

    const body = eatingApple ? snake : snake.slice(0, -1);

    for (let part of body) {

        if (head.x === part.x && head.y === part.y) {
            endGame();
            return;
        }
    }

    // Move snake

    snake.unshift(head);

    // Check if snake eats apple

    if (eatingApple) {

        score += 10;

        scoreDisplay.textContent = score;

        // Update best score

        if (score > bestScore) {

            bestScore = score;

            bestDisplay.textContent = bestScore;

            localStorage.setItem("snakeBestScore", bestScore);
        }

        createApple();

    } else {

        // Remove last part if no apple was eaten
        snake.pop();
    }

    // Check if board is full

    if (snake.length === tileCount * tileCount) {
        statusDisplay.textContent = "You filled the entire board!";
        endGame();
        return;
    }

    drawGame();
}


// DRAW GAME

function drawGame() {

    // Clear board

    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid

    ctx.strokeStyle = "#202020";
    ctx.lineWidth = 1;

    for (let i = 0; i <= tileCount; i++) {

        ctx.beginPath();

        ctx.moveTo(i * tileSize, 0);
        ctx.lineTo(i * tileSize, canvas.height);

        ctx.moveTo(0, i * tileSize);
        ctx.lineTo(canvas.width, i * tileSize);

        ctx.stroke();
    }

    // Draw apple

    ctx.fillStyle = "#ff4545";

    ctx.beginPath();

    ctx.arc(
        apple.x * tileSize + tileSize / 2,
        apple.y * tileSize + tileSize / 2,
        tileSize / 2 - 3,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Draw snake

    snake.forEach(function (part, index) {

        if (index === 0) {
            ctx.fillStyle = "#baffb2";
        } else {
            ctx.fillStyle = "#55b85a";
        }

        ctx.fillRect(
            part.x * tileSize + 2,
            part.y * tileSize + 2,
            tileSize - 4,
            tileSize - 4
        );
    });
}


// CHANGE DIRECTION

function changeDirection(newX, newY) {

    if (!gameRunning) {
        return;
    }

    // Prevent snake from moving backwards

    if (
        newX === -directionX &&
        newY === -directionY
    ) {
        return;
    }

    if (
        newX === -nextDirectionX &&
        newY === -nextDirectionY
    ) {
        return;
    }

    nextDirectionX = newX;
    nextDirectionY = newY;
}


// KEYBOARD CONTROLS

document.addEventListener("keydown", function (event) {

    const key = event.key.toLowerCase();

    if (
        key === "arrowup" ||
        key === "arrowdown" ||
        key === "arrowleft" ||
        key === "arrowright"
    ) {
        event.preventDefault();
    }

    if (key === "w" || key === "arrowup") {
        changeDirection(0, -1);
    }

    if (key === "s" || key === "arrowdown") {
        changeDirection(0, 1);
    }

    if (key === "a" || key === "arrowleft") {
        changeDirection(-1, 0);
    }

    if (key === "d" || key === "arrowright") {
        changeDirection(1, 0);
    }
});


// MOBILE CONTROLS

document.querySelectorAll("[data-direction]").forEach(function (button) {

    button.addEventListener("click", function () {

        const direction = button.dataset.direction;

        if (direction === "up") {
            changeDirection(0, -1);
        }

        if (direction === "down") {
            changeDirection(0, 1);
        }

        if (direction === "left") {
            changeDirection(-1, 0);
        }

        if (direction === "right") {
            changeDirection(1, 0);
        }
    });
});


// END GAME

function endGame() {

    clearInterval(gameInterval);

    gameInterval = null;

    gameRunning = false;
    gameOver = true;

    statusDisplay.textContent =
        "Game Over! Your score: " + score;

    startButton.textContent = "Play Again";
}


// BUTTON EVENTS

startButton.addEventListener("click", startGame);

restartButton.addEventListener("click", resetGame);


// INITIALIZE GAME

resetGame();
