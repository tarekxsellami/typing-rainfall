import FallingWord from './FallingWord';
import Particle from './Particle';
import GameOverScreen from './GameOverScreen';

export default function GameArea({ gameAreaRef, words, particles, gameOver, score, wpm, accuracy, resetGame }) {
  return (
    <div
      ref={gameAreaRef}
      className="relative bg-[#0f0f0f] rounded border-2 border-[#333333] overflow-hidden mb-6"
      style={{ height: '500px' }}
    >
      {/* Falling Words */}
      {words.map(word => (
        <FallingWord key={word.id} word={word} />
      ))}

      {/* Particles */}
      {particles.map(particle => (
        <Particle key={particle.id} particle={particle} />
      ))}

      {/* Game Over Screen */}
      {gameOver && (
        <GameOverScreen 
          score={score}
          wpm={wpm}
          accuracy={accuracy}
          resetGame={resetGame}
        />
      )}
    </div>
  );
}
