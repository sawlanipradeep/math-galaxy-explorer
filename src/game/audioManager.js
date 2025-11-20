export class AudioManager {
    constructor() {
        this.ctx = null;
        this.oscillators = [];
        this.gainNodes = [];
        this._isPlaying = false;
        this.volume = 0.3;
    }

    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
    }

    startMusic() {
        if (this._isPlaying) return;
        this.init();
        this._isPlaying = true;

        // Create a drone effect with multiple oscillators
        const freqs = [55, 110, 165, 220]; // A1, A2, E3, A3

        freqs.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = i % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

            // LFO for subtle modulation
            const lfo = this.ctx.createOscillator();
            lfo.type = 'sine';
            lfo.frequency.value = 0.1 + (Math.random() * 0.2);
            const lfoGain = this.ctx.createGain();
            lfoGain.gain.value = 5;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);
            lfo.start();

            gain.gain.setValueAtTime(0, this.ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.05 * this.volume, this.ctx.currentTime + 5); // Fade in

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start();
            this.oscillators.push(osc);
            this.gainNodes.push(gain);
        });
    }

    stopMusic() {
        if (!this._isPlaying) return;
        this._isPlaying = false;

        this.gainNodes.forEach(gain => {
            gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 2); // Fade out
        });

        setTimeout(() => {
            this.oscillators.forEach(osc => osc.stop());
            this.oscillators = [];
            this.gainNodes = [];
        }, 2000);
    }

    isPlaying() {
        return this._isPlaying;
    }

    toggle() {
        if (this._isPlaying) this.stopMusic();
        else this.startMusic();
        return this._isPlaying;
    }
}

export const audioManager = new AudioManager();
