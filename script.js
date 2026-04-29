const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const size = 20; 
canvas.width = 300;
canvas.height = 300;

let score = 0;
let pacman = { x: 140, y: 140, dir: "stop", speed: 3 };
let food = { x: 60, y: 60 };

// Criando o Fantasma
let ghost = { 
    x: 0, 
    y: 0, 
    speed: 1.5, // Mais lento que o Pac-Man para podermos fugir
    color: "#00ffde" 
};

function changeDir(newDir) {
    pacman.dir = newDir;
}

function update() {
    movePacman();
    moveGhost(); // Nova função de IA
    checkCollision();
}

function movePacman() {
    if (pacman.dir === "right") pacman.x += pacman.speed;
    if (pacman.dir === "left") pacman.x -= pacman.speed;
    if (pacman.dir === "up") pacman.y -= pacman.speed;
    if (pacman.dir === "down") pacman.y += pacman.speed;

    if (pacman.x >= canvas.width) pacman.x = 0;
    if (pacman.x < 0) pacman.x = canvas.width - size;
    if (pacman.y >= canvas.height) pacman.y = 0;
    if (pacman.y < 0) pacman.y = canvas.height - size;
}

// Lógica de IA: Perseguição
function moveGhost() {
    if (ghost.x < pacman.x) ghost.x += ghost.speed;
    if (ghost.x > pacman.x) ghost.x -= ghost.speed;
    if (ghost.y < pacman.y) ghost.y += ghost.speed;
    if (ghost.y > pacman.y) ghost.y -= ghost.speed;
}

function checkCollision() {
    // Colisão com a Comida
    let dFood = Math.hypot((pacman.x - food.x), (pacman.y - food.y));
    if (dFood < size) {
        score += 10;
        scoreEl.innerText = score;
        food.x = Math.floor(Math.random() * (canvas.width - size));
        food.y = Math.floor(Math.random() * (canvas.height - size));
    }

    // Colisão com o Fantasma (Game Over)
    let dGhost = Math.hypot((pacman.x - ghost.x), (pacman.y - ghost.y));
    if (dGhost < size) {
        alert("O fantasma apanhou-te! Pontos: " + score);
        resetGame();
    }
}

function resetGame() {
    score = 0;
    scoreEl.innerText = score;
    pacman.x = 140; pacman.y = 140; pacman.dir = "stop";
    ghost.x = 0; ghost.y = 0;
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenhar Comida
    ctx.fillStyle = "#ff5e5e";
    ctx.beginPath();
    ctx.arc(food.x + size/2, food.y + size/2, 6, 0, Math.PI * 2);
    ctx.fill();

    // Desenhar Pac-Man
    ctx.fillStyle = "yellow";
    ctx.beginPath();
    ctx.arc(pacman.x + size/2, pacman.y + size/2, size/2, 0.2 * Math.PI, 1.8 * Math.PI);
    ctx.lineTo(pacman.x + size/2, pacman.y + size/2);
    ctx.fill();

    // Desenhar Fantasma
    ctx.fillStyle = ghost.color;
    ctx.fillRect(ghost.x, ghost.y, size, size); // Desenho simples de um quadrado
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();