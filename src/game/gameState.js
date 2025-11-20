export const gameState = {
    score: 0,
    level: 1,
    streak: 0,
    health: 100,
    maxHealth: 100,
    currentChapter: 1,
    gameActive: false,
    unlockedChapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], // All chapters unlocked for free play
    completedChapters: [],

    reset() {
        this.score = 0;
        this.level = 1;
        this.streak = 0;
        this.health = 100;
        this.gameActive = false;
    },

    updateScore(points) {
        this.score += points;
    },

    increaseStreak() {
        this.streak++;
    },

    resetStreak() {
        this.streak = 0;
    },

    takeDamage(amount) {
        this.health = Math.max(0, this.health - amount);
    },

    levelUp() {
        this.level++;
    },

    completeChapter(chapterId) {
        if (!this.completedChapters.includes(chapterId)) {
            this.completedChapters.push(chapterId);
            const nextChapter = chapterId + 1;
            if (nextChapter <= 10 && !this.unlockedChapters.includes(nextChapter)) {
                this.unlockedChapters.push(nextChapter);
            }
        }
    },

    isChapterUnlocked(chapterId) {
        return this.unlockedChapters.includes(chapterId);
    }
};
