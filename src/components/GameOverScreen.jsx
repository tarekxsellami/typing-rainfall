export default function GameOverScreen({ score, wpm, accuracy, resetGame }) {
  return (
    <div className="absolute inset-0 bg-[#000000] bg-opacity-80 flex items-center justify-center">
      <div className="text-center text-white">
        <div className="text-4xl font-bold text-orange-400 mb-4">Game Over</div>
        <div className="mb-6 space-y-2 text-gray-300">
          <div>Final Score: {score}</div>
          <div>WPM: {wpm} | Accuracy: {accuracy}%</div>
        </div>
        <button
          onClick={resetGame}
          className="bg-orange-500 text-white px-8 py-2 rounded font-bold hover:bg-orange-600"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
