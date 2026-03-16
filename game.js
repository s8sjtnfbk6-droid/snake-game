const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let snake = [{x: 200, y: 200}];
let food = {x: 100, y: 100};
let dx = 20;
let dy = 0;
let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const key = event.key;

    if (key === "ArrowUp" && dy === 0) {
        dx = 0;
        dy = -20;
    }
    if (key === "ArrowDown" && dy === 0) {
        dx = 0;
        dy = 20;
    }
    if (key === "ArrowLeft" && dx === 0) {
        dx = -20;
        dy = 0;
    }
    if (key === "ArrowRight" && dx === 0) {
        dx = 20;
        dy = 0;
    }
}

function drawSnake() {
    ctx.fillStyle = "lime";
    snake.forEach(part => {
        ctx.fillRect(part.x, part.y, 20, 20);
    });
}

function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 20, 20);
}

function moveSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        document.getElementById("score").textContent = "Score: " + score;
        food = {
            x: Math.floor(Math.random()*20)*20,
            y: Math.floor(Math.random()*20)*20
        };
    } else {
        snake.pop();
    }
}

function clear() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function gameLoop() {
    clear();
    moveSnake();
    drawSnake();
    drawFood();
}

function restart() {
    snake = [{x:200,y:200}];
    dx = 20;
    dy = 0;
    score = 0;
}

setInterval(gameLoop, 150);
