let score = 0;
let lives = 3;

function addPoint() {
    score++;
    checkScore();
    updateDisplay();

}

// Esta função adiciona pontos.

function checkScore() {
    if (score % 20 === 0 && score >0) {
        lives++;
    }
    if (score <0) {
        lives--;
        score = 0;
    }
    if (lives <= 0) {
        alert("Fim de Jogo! Você Perdeu Todas as Vidas.");
        resetGame();
    }
}

function updateDisplay() {
    document.getElementById("score").innerText = score;
    document.getElementById("lives").innerText = lives;
}

function losePoint() {
    score--;
    checkScore();
    updateDisplay();

}

// Esta função retira pontos.

function bonus() {
    score += 10;
    checkScore();
    updateDisplay();

}

function resetGame() {
    score = 0;
    lives = 3;
    updateDisplay();
}