import { gameState } from './gameState.js';
import { generateQuestion } from './questionGenerator.js';
import { ui } from './ui.js';

let currentQuestion = null;

export function initGame() {
    ui.showMainMenu(startChapter);
}

function startChapter(chapterId) {
    gameState.currentChapter = parseInt(chapterId);
    ui.showExplanation(chapterId, () => {
        gameState.reset();
        gameState.gameActive = true;
        gameState.currentChapter = parseInt(chapterId); // Ensure it's set
        ui.showGameScreen();
        ui.updateStats();
        nextTurn();
    });
}

function nextTurn() {
    if (!gameState.gameActive) return;

    // Check for chapter completion (e.g., 1000 points)
    if (gameState.score >= 1000) {
        endGame(true);
        return;
    }

    // Check for game over
    if (gameState.health <= 0) {
        endGame(false);
        return;
    }

    currentQuestion = generateQuestion(gameState.currentChapter, gameState.level);
    ui.showQuestion(currentQuestion, handleAnswer);
}

function handleAnswer(selectedOption) {
    if (!gameState.gameActive) return;

    const isCorrect = selectedOption === currentQuestion.answer;

    if (isCorrect) {
        gameState.updateScore(100 * gameState.level);
        gameState.increaseStreak();
        if (gameState.streak % 3 === 0) gameState.levelUp();
    } else {
        gameState.takeDamage(20);
        gameState.resetStreak();
    }

    ui.showFeedback(isCorrect);
    ui.updateStats();

    // Delay for feedback
    setTimeout(() => {
        nextTurn();
    }, 1000);
}

function endGame(isWin) {
    gameState.gameActive = false;
    if (isWin) {
        gameState.completeChapter(gameState.currentChapter);
        ui.showChapterComplete(gameState.currentChapter, () => {
            ui.showMainMenu(startChapter);
        });
    } else {
        ui.showGameOver(() => {
            ui.showMainMenu(startChapter);
        });
    }
}
