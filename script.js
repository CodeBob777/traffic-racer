const car = document.getElementById('car');
const obstacle = document.getElementById('obstacle');
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const startButton = document.getElementById('startButton');

const backgroundAudio = document.getElementById('backgroundAudio');
const collisionAudio = document.getElementById('collisionAudio');

let carPosition = 135; // Ajuste para o centro do jogo
let obstaclePosition = -50; // Posição inicial do obstáculo
let carWidth = 80;
let carHeight = 160;
let obstacleWidth = 80;
let obstacleHeight = 160;
let score = 0;
let isGameOver = false;

// Função para tocar o áudio de fundo
function playBackgroundMusic() {
    backgroundAudio.loop = true;
    backgroundAudio.volume = 0.5;
    backgroundAudio.play();
}

// Iniciar o jogo
startButton.addEventListener('click', () => {
    playBackgroundMusic();
    startButton.style.display = 'none';
    generateObstacle();
});

// Movendo o carro para a esquerda e direita
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && carPosition > 0) {
        carPosition -= 15;
    } else if (event.key === 'ArrowRight' && carPosition < 270) { // Ajuste de acordo com a largura do carro
        carPosition += 15;
    }
    car.style.left = carPosition + 'px';
});

// Função para gerar obstáculos
function generateObstacle() {
    obstaclePosition += 5; // Aumenta a posição do obstáculo
    obstacle.style.top = obstaclePosition + 'px';

    // Verifica se o obstáculo saiu da tela
    if (obstaclePosition > 800) {
        obstaclePosition = -50; // Reseta a posição do obstáculo
        obstacle.style.left = Math.random() * (gameArea.clientWidth - 160) + 'px'; // Muda a posição do obstáculo
        score++;
        scoreDisplay.textContent = 'Pontuação: ' + score;
    }

    // Verifica colisão
    if (
        obstaclePosition > 600 &&
        obstaclePosition < 800 &&
        parseInt(obstacle.style.left) >= carPosition &&
        parseInt(obstacle.style.left) <= carPosition + 80 // Ajuste para a largura do carro
    ) {
        collisionAudio.play();
        backgroundAudio.pause();
        isGameOver = true;
        return;
    }

    if (!isGameOver) {
        requestAnimationFrame(generateObstacle);
    }
}
