import { gameState } from './gameState.js';
import { getExplanation } from './questionGenerator.js';
import { visuals } from './visuals.js';
import { audioManager } from './audioManager.js';

const app = document.getElementById('app');
const container = document.getElementById('game-container');

export const ui = {
  showMainMenu(startGameCallback) {
    const chapters = [];
    for (let i = 1; i <= 10; i++) {
      const isUnlocked = gameState.isChapterUnlocked(i);
      const isCompleted = gameState.completedChapters.includes(i);
      let statusClass = 'locked';
      if (isCompleted) statusClass = 'completed';
      else if (isUnlocked) statusClass = 'unlocked';

      chapters.push(`
        <button 
          class="planet-btn ${statusClass}" 
          data-chapter="${i}" 
          ${!isUnlocked ? 'disabled' : ''}
        >
          <div class="planet-icon">${i}</div>
          <span class="planet-name">Chapter ${i}</span>
        </button>
      `);
    }

    container.innerHTML = `
      <h1 class="title">Math Galaxy Map</h1>
      <div class="galaxy-grid">
        ${chapters.join('')}
      </div>
    `;

    container.querySelectorAll('.planet-btn').forEach(btn => {
      if (!btn.disabled) {
        btn.addEventListener('click', (e) => {
          const chapter = e.currentTarget.dataset.chapter;
          startGameCallback(chapter);
        });
      }
    });
  },

  showGameScreen() {
    container.innerHTML = `
      <div class="hud">
        <div class="stat">Score: <span id="score">0</span></div>
        <div class="stat">Shield: <span id="health">100</span>%</div>
        <div class="stat">Level: <span id="level">1</span></div>
      </div>
      <div class="question-area">
        <div id="question-text" class="question">Ready?</div>
        <div id="options-container" class="options-grid"></div>
      </div>
      <div id="feedback" class="feedback hidden"></div>
    `;
  },

  updateStats() {
    const scoreEl = document.getElementById('score');
    const healthEl = document.getElementById('health');
    const levelEl = document.getElementById('level');

    if (scoreEl) scoreEl.textContent = gameState.score;
    if (healthEl) healthEl.textContent = gameState.health;
    if (levelEl) levelEl.textContent = gameState.level;
  },

  showQuestion(question, answerCallback) {
    const qText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');

    if (!qText || !optionsContainer) return;

    qText.textContent = question.text;
    optionsContainer.innerHTML = '';

    question.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.className = 'option-btn';
      btn.addEventListener('click', () => answerCallback(opt));
      optionsContainer.appendChild(btn);
    });
  },

  showFeedback(isCorrect) {
    const feedback = document.getElementById('feedback');
    if (!feedback) return;

    feedback.textContent = isCorrect ? 'Correct!' : 'Missed!';
    feedback.className = `feedback ${isCorrect ? 'correct' : 'wrong'}`;
    feedback.classList.remove('hidden');

    setTimeout(() => {
      feedback.classList.add('hidden');
    }, 1000);
  },

  showGameOver(restartCallback) {
    container.innerHTML = `
      <h1 class="title">Mission Failed!</h1>
      <p class="final-score">Final Score: ${gameState.score}</p>
      <button id="restart-btn">Return to Map</button>
    `;
    document.getElementById('restart-btn').addEventListener('click', restartCallback);
  },

  showChapterComplete(chapterId, mapCallback) {
    container.innerHTML = `
      <h1 class="title">Chapter ${chapterId} Complete!</h1>
      <p class="final-score">Score: ${gameState.score}</p>
      <p class="unlock-msg">Next Sector Unlocked!</p>
      <button id="map-btn">Return to Map</button>
    `;
    document.getElementById('map-btn').addEventListener('click', mapCallback);
  },

  showExplanation(chapter, startCallback) {
    const data = getExplanation(chapter);

    // Video Embed HTML
    let videoHtml = '';
    if (data.videoId) {
      videoHtml = `
        <div class="video-container">
          <iframe 
            width="100%" 
            height="200" 
            src="https://www.youtube.com/embed/${data.videoId}" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
          <div class="video-fallback">
            <a href="https://www.youtube.com/watch?v=${data.videoId}" target="_blank" rel="noopener noreferrer">
              Watch on YouTube ↗
            </a>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="explanation-screen">
        <h2>${data.title}</h2>
        
        <div class="media-grid">
          <div class="visual-container">
            <canvas id="visual-canvas" width="400" height="200"></canvas>
          </div>
          ${videoHtml}
        </div>

        <div class="explanation-text">${data.text}</div>
        
        <div class="button-group">
          <button id="read-btn" class="secondary-btn">🔊 Read Aloud</button>
          <button id="music-btn" class="secondary-btn">🎵 Music: Off</button>
          <button id="start-quiz-btn">Start Mission</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById('visual-canvas');
    const ctx = canvas.getContext('2d');

    // Draw visual based on type
    if (data.visual === 'numberLine') visuals.drawNumberLine(ctx, 400, 200, 'integer');
    else if (data.visual === 'fractionPie') visuals.drawFractionPie(ctx, 400, 200, 3, 4);
    else if (data.visual === 'equationScale') visuals.drawEquationScale(ctx, 400, 200);
    else if (data.visual === 'areaPolygon') visuals.drawAreaPolygon(ctx, 400, 200);
    else if (data.visual === 'ratioGroups') visuals.drawRatioGroups(ctx, 400, 200);
    else if (data.visual === 'percentGrid') visuals.drawPercentGrid(ctx, 400, 200);
    else if (data.visual === 'volumeCube') visuals.drawVolumeCube(ctx, 400, 200);

    // TTS Logic
    const readBtn = document.getElementById('read-btn');
    readBtn.addEventListener('click', () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        readBtn.textContent = '🔊 Read Aloud';
      } else {
        // Strip HTML tags for reading
        const textToRead = data.text.replace(/<[^>]*>/g, ' ');
        const utterance = new SpeechSynthesisUtterance(`${data.title}. ${textToRead}`);
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.onend = () => {
          readBtn.textContent = '🔊 Read Aloud';
        };
        window.speechSynthesis.speak(utterance);
        readBtn.textContent = '⏹ Stop';
      }
    });

    // Music Logic
    const musicBtn = document.getElementById('music-btn');
    // Initialize button text based on current music state
    musicBtn.textContent = audioManager.isPlaying() ? '🎵 Music: On' : '🎵 Music: Off';
    musicBtn.classList.toggle('active', audioManager.isPlaying());

    musicBtn.addEventListener('click', () => {
      const isPlaying = audioManager.toggle();
      musicBtn.textContent = isPlaying ? '🎵 Music: On' : '🎵 Music: Off';
      musicBtn.classList.toggle('active', isPlaying);
    });

    document.getElementById('start-quiz-btn').addEventListener('click', () => {
      window.speechSynthesis.cancel(); // Stop audio when starting
      startCallback();
    });
  }
};
