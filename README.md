# Math Galaxy Explorer 🚀

An interactive, space-themed math learning game designed for 6th grade students, aligned with the **Big Ideas Math Advanced 1** curriculum.

## Screenshots

### Galaxy Map - Chapter Selection
![Galaxy Map](screenshots/galaxy-map.png)
*Choose from 10 chapters covering all major 6th grade math topics*

### Interactive Learning - Explanation Screen
![Explanation Screen](screenshots/explanation-screen.png)
*Each chapter includes visual aids, embedded videos, and audio explanations*

### Engaging Gameplay
![Gameplay](screenshots/gameplay.png)
*Real-time feedback, scoring system, and progressive difficulty*


## Features

### 📚 Comprehensive Curriculum
- **10 Chapters** covering all major 6th grade math topics:
  1. Integers & Absolute Value
  2. Rational Numbers (Fractions & Decimals)
  3. Algebraic Expressions
  4. Equations & Inequalities
  5. Ratios & Proportions
  6. Percents
  7. Area (Parallelograms, Triangles, Trapezoids)
  8. Surface Area & Volume
  9. Statistics (Mean, Median, Mode, Range)
  10. Final Mission (Mixed Review)

### 🎮 Interactive Learning
- **Explain then Quiz** flow with visual aids
- Dynamic canvas-based mathematical visualizations
- Word problems integrated into key chapters
- Progressive difficulty scaling
- Real-time feedback and scoring system

### 🎵 Multimedia Experience
- **Procedural Space Ambient Music** using Web Audio API
- **Text-to-Speech (TTS)** audio explanations for all chapters
- **Embedded YouTube Videos** with educational content
- Fallback links for restricted videos

### 🌟 Engaging Design
- Space-themed UI with animations
- Visual progress tracking
- Chapter completion rewards
- All chapters unlocked for independent exploration

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation

1. **Install dependencies:**
   ```bash
   cd /Users/pradeepsawlani/devel/math_game
   npm install
   ```

2. **Run locally:**
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173`

3. **Host on local network** (for other devices):
   ```bash
   npm run host
   ```
   Access from any device on your network using the displayed Network URL (e.g., `http://192.168.1.X:5173`)

### Build for Production
```bash
npm run build
npm run preview
```

## Project Structure

```
math_game/
├── index.html              # Main HTML entry point
├── package.json            # NPM configuration
└── src/
    ├── main.js             # Application entry point
    ├── style.css           # Global styles and animations
    └── game/
        ├── audioManager.js      # Procedural music system
        ├── gameLoop.js          # Core game logic and flow
        ├── gameState.js         # State management
        ├── questionGenerator.js # Question and explanation engine
        ├── ui.js                # UI rendering and interactions
        └── visuals.js           # Canvas-based math visualizations
```

## Tech Stack

- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** - No framework dependencies
- **Canvas API** - Mathematical visualizations
- **Web Audio API** - Procedural music generation
- **SpeechSynthesis API** - Text-to-speech functionality
- **CSS3** - Animations and responsive design

## Usage

### For Students
1. Select a chapter from the Galaxy Map
2. Watch the video explanation (optional)
3. Listen to the audio explanation (optional)
4. Toggle background music on/off
5. Start the mission and answer questions
6. Track your progress and score

### For Parents/Teachers
- All chapters are unlocked by default for flexible learning
- Monitor progress through the visual chapter completion system
- Use local network hosting to enable multi-device access
- Adjust difficulty by selecting different chapters

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run host` - Start dev server accessible on local network

### Adding New Content
- **Questions**: Edit `src/game/questionGenerator.js`
- **Explanations**: Update `getExplanation()` in `questionGenerator.js`
- **Visuals**: Add new drawing functions in `src/game/visuals.js`
- **Styles**: Modify `src/style.css`

## License

This project is created for educational purposes.

## Acknowledgments

- Curriculum aligned with **Big Ideas Math Advanced 1**
- Video content from Khan Academy and Math Antics
- Space theme inspired by educational gaming best practices

## Development Tools

This project was developed using [**Antigravity IDE**](https://antigravity.google/) with AI assistance from:
- **Gemini 3 Pro (High)** - Primary development
- **Claude Sonnet 4.5** - Additional development when Gemini tokens ran out 😊

---

**Built with ❤️ for 6th grade math learners**
