# Typing Rainfall - Refactored

A clean, component-based architecture for the Typing Rainfall game.

## 📁 Project Structure

```
typing-rainfall-refactored/
├── TypingRainfall.jsx          # Main component
├── components/
│   ├── ComboNotification.jsx   # Shows combo notification
│   ├── DifficultySelector.jsx  # Difficulty selection buttons
│   ├── FallingWord.jsx         # Individual falling word
│   ├── GameArea.jsx            # Main game canvas
│   ├── GameHeader.jsx          # Title and header
│   ├── GameInput.jsx           # Input field for typing
│   ├── GameOverScreen.jsx      # Game over overlay
│   ├── GlobalStyles.jsx        # Global styles and fonts
│   ├── Instructions.jsx        # Instructions text
│   ├── Particle.jsx            # Individual particle
│   └── StatsDisplay.jsx        # Score, WPM, Accuracy, Combo display
├── hooks/
│   ├── useGameLogic.js         # Game state and logic
│   └── useParticles.js         # Particle system logic
└── config/
    └── gameConfig.js           # Word lists and difficulty settings

```

## 🎯 Component Breakdown

### Main Component
- **TypingRainfall.jsx**: Orchestrates all components and manages word spawning/movement

### UI Components
- **GameHeader**: Simple title and divider
- **DifficultySelector**: Three difficulty buttons
- **StatsDisplay**: Four stat cards (Score, WPM, Accuracy, Combo)
- **GameArea**: Container for words, particles, and game over screen
- **FallingWord**: Renders individual falling words with matched letters
- **Particle**: Renders explosion particles
- **GameInput**: The typing input field
- **ComboNotification**: Fixed position combo indicator
- **GameOverScreen**: Game over overlay with stats
- **Instructions**: Bottom instructions text
- **GlobalStyles**: Font imports and base styles

### Custom Hooks
- **useGameLogic**: Manages all game state (score, WPM, accuracy, etc.)
- **useParticles**: Handles particle creation and animation

### Configuration
- **gameConfig.js**: Word lists and difficulty settings

## 🚀 How to Use

1. Import the main component:
```jsx
import TypingRainfall from './typing-rainfall-refactored/TypingRainfall';
```

2. Use it in your app:
```jsx
<TypingRainfall />
```

## ✨ Benefits of This Structure

- **Separation of Concerns**: Each component has a single responsibility
- **Reusability**: Components can be easily reused or modified
- **Maintainability**: Easy to find and fix bugs
- **Testability**: Individual components can be tested in isolation
- **Scalability**: Easy to add new features or components
- **Clean Code**: Logic separated from presentation

## 🎨 Customization

- Modify colors in individual components
- Adjust difficulty settings in `config/gameConfig.js`
- Add new word lists in `config/gameConfig.js`
- Customize particle effects in `hooks/useParticles.js`
