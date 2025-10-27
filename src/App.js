import { useEffect, useRef } from 'react';
import ComboNotification from './components/ComboNotification';
import DifficultySelector from './components/DifficultySelector';
import GameArea from './components/GameArea';
import GameHeader from './components/GameHeader';
import GameInput from './components/GameInput';
import GlobalStyles from './components/GlobalStyles';
import Instructions from './components/Instructions';
import StatsDisplay from './components/StatsDisplay';
import { difficultySettings, wordLists } from './config/gameConfig';
import { useGameLogic } from './hooks/useGameLogic';
import { useParticles } from './hooks/useParticles';

export default function App() {
  const gameAreaRef = useRef(null);
  const inputRef = useRef(null);

  const {
    words,
    setWords,
    currentInput,
    score,
    wpm,
    accuracy,
    combo,
    setCombo,
    gameStarted,
    gameOver,
    setGameOver,
    difficulty,
    setDifficulty,
    wordIdCounter,
    startGame,
    resetGame,
    handleInputChange
  } = useGameLogic(gameAreaRef, inputRef);

  const { particles, createParticles } = useParticles(gameStarted, gameOver);

  // Spawn words
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const spawnWord = () => {
      const wordList = wordLists[difficulty];
      const randomWord = wordList[Math.floor(Math.random() * wordList.length)];
      const gameArea = gameAreaRef.current;
      
      if (gameArea) {
        const newWord = {
          id: wordIdCounter.current++,
          text: randomWord,
          x: Math.random() * (gameArea.clientWidth - 100),
          y: -50,
          matched: '',
          glow: 0
        };
        setWords(prev => [...prev, newWord]);
      }
    };

    const interval = setInterval(spawnWord, difficultySettings[difficulty].spawnRate);
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, difficulty, wordIdCounter, setWords]);

  // Move words down
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const moveWords = () => {
      setWords(prev => {
        const updated = prev.map(word => ({
          ...word,
          y: word.y + difficultySettings[difficulty].speed,
          glow: Math.min(word.glow + 0.02, 1)
        }));

        const reachedBottom = updated.some(word => word.y > 500);
        if (reachedBottom) {
          setGameOver(true);
          setCombo(0);
        }

        return updated.filter(word => word.y <= 500);
      });
    };

    const interval = setInterval(moveWords, 30);
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, difficulty, setWords, setGameOver, setCombo]);

  // Wrap handleInputChange to pass createParticles
  const wrappedHandleInputChange = (e) => {
    handleInputChange(e, createParticles);
  };

  return (
    <>
      <GlobalStyles />
      <div className="min-h-screen bg-[#0f0f0f] relative overflow-hidden">
        {/* Subtle Background Grid */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-[#333333]"
              style={{
                left: `${i * 3.33}%`,
                height: '100%',
                animation: `scan 15s linear infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-center p-6 min-h-screen">
          <div className="bg-[#1a1a1a] rounded-lg shadow-lg p-6 max-w-4xl w-full border border-[#333333] relative">
            
            <ComboNotification combo={combo} />
            <GameHeader />

            {!gameStarted ? (
              <div className="text-center space-y-6">
                <DifficultySelector 
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                />
                <button
                  onClick={startGame}
                  className="bg-orange-500 text-white px-12 py-3 rounded font-bold hover:bg-orange-600 transition-colors"
                >
                  Start Game
                </button>
              </div>
            ) : (
              <>
                <StatsDisplay 
                  score={score}
                  wpm={wpm}
                  accuracy={accuracy}
                  combo={combo}
                />

                <GameArea
                  gameAreaRef={gameAreaRef}
                  words={words}
                  particles={particles}
                  gameOver={gameOver}
                  score={score}
                  wpm={wpm}
                  accuracy={accuracy}
                  resetGame={resetGame}
                />

                <GameInput
                  inputRef={inputRef}
                  currentInput={currentInput}
                  handleInputChange={wrappedHandleInputChange}
                  gameOver={gameOver}
                />
              </>
            )}

            <Instructions />
          </div>
        </div>

        <style jsx>{`
          @keyframes scan {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
          }
        `}</style>
      </div>
    </>
  );
}
