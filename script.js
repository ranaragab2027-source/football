const field = document.getElementById("field");

const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const ball = document.getElementById("ball");

const score1Element = document.getElementById("score1");
const score2Element = document.getElementById("score2");

const timerElement = document.getElementById("timer");
const message = document.getElementById("message");
const winner = document.getElementById("winner");

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");


let player1X = 180;
let player1Y = 220;

let player2X = 665;
let player2Y = 220;


let ballX = 430;
let ballY = 230;


let ballVX = 0;
let ballVY = 0;


let score1 = 0;
let score2 = 0;


let timeLeft = 60;

let gameRunning = false;

let gameTimer;


const playerSpeed = 5;

const friction = 0.96;

const ballKickPower = 7;


const keys = {};


document.addEventListener("keydown", function(event) {

    keys[event.key] = true;

    if (
        [
            "ArrowUp",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
            " "
        ].includes(event.key)
    ) {
        event.preventDefault();
    }

});


document.addEventListener("keyup", function(event) {

    keys[event.key] = false;

});


startBtn.addEventListener("click", startGame);

resetBtn.addEventListener("click", resetGame);


function startGame() {

    if (gameRunning) {
        return;
    }

    gameRunning = true;

    winner.textContent = "";

    message.innerHTML =
        "Player 1: W A S D<br>" +
        "Player 2: Arrow Keys";

    startBtn.textContent = "Game Running";

    gameTimer = setInterval(function() {

        if (!gameRunning) {
            return;
        }

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {

            endGame();

        }

    }, 1000);

}


function updatePlayers() {

    if (!gameRunning) {
        return;
    }


    // Player 1

    if (keys["w"] || keys["W"]) {
        player1Y -= playerSpeed;
    }

    if (keys["s"] || keys["S"]) {
        player1Y += playerSpeed;
    }

    if (keys["a"] || keys["A"]) {
        player1X -= playerSpeed;
    }

    if (keys["d"] || keys["D"]) {
        player1X += playerSpeed;
    }


    // Player 2

    if (keys["ArrowUp"]) {
        player2Y -= playerSpeed;
    }

    if (keys["ArrowDown"]) {
        player2Y += playerSpeed;
    }

    if (keys["ArrowLeft"]) {
        player2X -= playerSpeed;
    }

    if (keys["ArrowRight"]) {
        player2X += playerSpeed;
    }


    keepPlayerInsideField(
        1
    );

    keepPlayerInsideField(
        2
    );


    updatePlayerPositions();

}


function keepPlayerInsideField(playerNumber) {

    const maxX = field.clientWidth - 60;

    const maxY = field.clientHeight - 60;


    if (playerNumber === 1) {

        player1X = Math.max(
            0,
            Math.min(player1X, maxX)
        );

        player1Y = Math.max(
            0,
            Math.min(player1Y, maxY)
        );

    }


    if (playerNumber === 2) {

        player2X = Math.max(
            0,
            Math.min(player2X, maxX)
        );

        player2Y = Math.max(
            0,
            Math.min(player2Y, maxY)
        );

    }

}


function updatePlayerPositions() {

    player1.style.left = player1X + "px";

    player1.style.top = player1Y + "px";


    player2.style.left = player2X + "px";

    player2.style.top = player2Y + "px";

}


function checkPlayerBallCollision() {

    checkCollision(
        player1X,
        player1Y,
        "player1"
    );


    checkCollision(
        player2X,
        player2Y,
        "player2"
    );

}


function checkCollision(
    playerX,
    playerY,
    player
) {

    const playerCenterX =
        playerX + 27;

    const playerCenterY =
        playerY + 27;


    const ballCenterX =
        ballX + 20;

    const ballCenterY =
        ballY + 20;


    const dx =
        ballCenterX - playerCenterX;

    const dy =
        ballCenterY - playerCenterY;


    const distance =
        Math.sqrt(dx * dx + dy * dy);


    if (distance < 55) {

        let angle =
            Math.atan2(dy, dx);


        if (distance === 0) {

            angle = 0;

        }


        ballVX =
            Math.cos(angle) * ballKickPower;

        ballVY =
            Math.sin(angle) * ballKickPower;


        // Player 1 can kick harder

        if (player === "player1") {

            ballVX *= 1.2;

            ballVY *= 1.2;

        }

    }

}


function updateBall() {

    if (!gameRunning) {
        return;
    }


    ballX += ballVX;

    ballY += ballVY;


    ballVX *= friction;

    ballVY *= friction;


    // Top wall

    if (ballY <= 0) {

        ballY = 0;

        ballVY *= -0.8;

    }


    // Bottom wall

    if (ballY >= field.clientHeight - 40) {

        ballY =
            field.clientHeight - 40;

        ballVY *= -0.8;

    }


    // Left wall

    if (ballX <= 0) {

        if (ballY > 165 && ballY < 335) {

            checkGoal();

        } else {

            ballX = 0;

            ballVX *= -0.8;

        }

    }


    // Right wall

    if (
        ballX >=
        field.clientWidth - 40
    ) {

        if (ballY > 165 && ballY < 335) {

            checkGoal();

        } else {

            ballX =
                field.clientWidth - 40;

            ballVX *= -0.8;

        }

    }


    ball.style.left =
        ballX + "px";

    ball.style.top =
        ballY + "px";

}


function checkGoal() {

    // Ball enters left goal

    if (ballX <= 0) {

        score2++;

        score2Element.textContent =
            score2;

        showGoalMessage(
            "Player 2 scored!"
        );

        resetPositionsAfterGoal();

    }


    // Ball enters right goal

    else if (
        ballX >= field.clientWidth - 40
    ) {

        score1++;

        score1Element.textContent =
            score1;

        showGoalMessage(
            "Player 1 scored!"
        );

        resetPositionsAfterGoal();

    }

}


function showGoalMessage(text) {

    message.textContent = "GOAL! " + text;

}


function resetPositionsAfterGoal() {

    ballX =
        field.clientWidth / 2 - 20;

    ballY =
        field.clientHeight / 2 - 20;


    ballVX = 0;

    ballVY = 0;


    player1X = 180;

    player1Y =
        field.clientHeight / 2 - 30;


    player2X =
        field.clientWidth - 235;

    player2Y =
        field.clientHeight / 2 - 30;


    updatePlayerPositions();

}


function endGame() {

    gameRunning = false;

    clearInterval(gameTimer);

    startBtn.textContent =
        "Start Game";


    if (score1 > score2) {

        winner.textContent =
            "Player 1 Wins!";

    }

    else if (score2 > score1) {

        winner.textContent =
            "Player 2 Wins!";

    }

    else {

        winner.textContent =
            "Draw!";

    }


    message.textContent =
        "Game Over";


}


function resetGame() {

    clearInterval(gameTimer);

    gameRunning = false;

    score1 = 0;

    score2 = 0;

    timeLeft = 60;


    score1Element.textContent =
        "0";

    score2Element.textContent =
        "0";

    timerElement.textContent =
        "60";


    winner.textContent = "";

    message.innerHTML =
        "Player 1: W A S D<br>" +
        "Player 2: Arrow Keys";


    startBtn.textContent =
        "Start Game";


    player1X = 180;

    player1Y =
        field.clientHeight / 2 - 30;


    player2X =
        field.clientWidth - 235;

    player2Y =
        field.clientHeight / 2 - 30;


    ballX =
        field.clientWidth / 2 - 20;

    ballY =
        field.clientHeight / 2 - 20;


    ballVX = 0;

    ballVY = 0;


    updatePlayerPositions();


    ball.style.left =
        ballX + "px";

    ball.style.top =
        ballY + "px";

}


function gameLoop() {

    updatePlayers();

    checkPlayerBallCollision();

    updateBall();

    requestAnimationFrame(gameLoop);

}


resetGame();

gameLoop();