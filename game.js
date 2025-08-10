const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let gameRunning = false;
let score = 0;
let level = 1;
let kills = 0;

// 🎵 Embedded Background Music (Base64 MP3)
const bgMusic = new Audio("data:audio/mp3;base64,SUQzAwAAAA..."); // shortened for now
bgMusic.loop = true;
bgMusic.volume = 0.5;

// 🎨 Embedded Images (Base64 PNG)
const playerImg = new Image();
playerImg.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."; // IVY green plane

const enemyImg = new Image();
enemyImg.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."; // Red plane

const bulletImg = new Image();
bulletImg.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."; // Yellow bullet

// 📦 Game Objects
let player = {
    x: canvas.width / 2 - 40,
    y: canvas.height - 100,
    width: 80,
    height: 80,
    speed: 7
};

let bullets = [];
let enemies = [];
// 🎮 Controls
let keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
    if (e.key === " " && gameRunning) {
        shoot();
    }
});

window.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

// 🚀 Shooting
function shoot() {
    bullets.push({
        x: player.x + player.width / 2 - 5,
        y: player.y,
        width: 10,
        height: 20,
        speed: 10
    });
}

// 👾 Spawn Enemies
function spawnEnemy() {
    let size = 60;
    enemies.push({
        x: Math.random() * (canvas.width - size),
        y: -size,
        width: size,
        height: size,
        speed: 2 + (level * 0.5) // slower start, speeds up each level
    });
}

setInterval(() => {
    if (gameRunning) {
        spawnEnemy();
    }
}, 1500);
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let gameRunning = false;
let score = 0;
let level = 1;
let kills = 0;

// 🎵 Background Music
const bgMusic = new Audio("data:audio/mp3;base64,SUQzAwAAAA..."); // replace with full base64 if needed
bgMusic.loop = true;
bgMusic.volume = 0.5;

// 🎨 Images
const playerImg = new Image();
playerImg.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."; // green IVY plane

const enemyImg = new Image();
enemyImg.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."; // red plane

const bulletImg = new Image();
bulletImg.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."; // yellow bullet

// 📦 Game Objects
let player = {
    x: canvas.width / 2 - 40,
    y: canvas.height - 100,
    width: 80,
    height: 80,
    speed: 7
};

let bullets = [];
let enemies = [];

// 🎮 Controls
let keys = {};
window.addEventListener("keydown", (e) => {
    keys[e
