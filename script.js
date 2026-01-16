let score = 0;
let highScore = 0;
let timeLeft = 0;
let gameTimer = null;
let moveTimer = null;
let speed = 1000;
let paused = false;

const emojis = ["😀","😂","😎","🤯","🥶","🔥","👻","🤡","🐸","🍕","🚀"];

function togglePanel() {
    let panel = document.getElementById("panel");
    panel.style.display = panel.style.display === "none" ? "block" : "none";
}

function startGame() {
    let diff = document.getElementById("difficulty").value;

    if (diff === "") {
        alert("Please select a difficulty!");
        return;
    }

    document.getElementById("panel").style.display = "none";

    if (paused) {
        paused = false;
        gameTimer = setInterval(countDown, 1000);
        moveTimer = setInterval(moveEmoji, speed);
        return;
    }

    score = 0;

    if (diff === "easy") {
        timeLeft = 300;
        speed = 1800;
    } else if (diff === "medium") {
        timeLeft = 180;
        speed = 1200;
    } else {
        timeLeft = 60;
        speed = 600;
    }

    updateLiveInfo();

    clearInterval(gameTimer);
    clearInterval(moveTimer);

    gameTimer = setInterval(countDown, 1000);
    moveTimer = setInterval(moveEmoji, speed);

    moveEmoji();
}

function pauseGame() {
    clearInterval(gameTimer);
    clearInterval(moveTimer);
    paused = true;
}

function stopGame() {
    clearInterval(gameTimer);
    clearInterval(moveTimer);
    paused = false;

    if (score > highScore) {
        highScore = score;
        document.getElementById("highScore").innerText = highScore;
    }

    score = 0;
    timeLeft = 0;
    updateLiveInfo();
}

function countDown() {
    if (timeLeft > 0) {
        timeLeft--;
        updateLiveInfo();
    } else {
        stopGame();
        alert("⏰ Time's up! Final Score: " + score);
    }
}

function hitEmoji() {
    if (paused || timeLeft <= 0) return;
    score++;
    updateLiveInfo();
    moveEmoji();
}

function moveEmoji() {
    let emoji = document.getElementById("emoji");

    let x = Math.random() * (window.innerWidth - 80);
    let y = Math.random() * (window.innerHeight - 80);

    emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = x + "px";
    emoji.style.top = y + "px";
}

function updateLiveInfo() {
    document.getElementById("liveScore").innerText = "Score: " + score;
    document.getElementById("liveTimer").innerText = "Time Left: " + timeLeft + "s";
}
