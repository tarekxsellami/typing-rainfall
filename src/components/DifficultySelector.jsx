export default function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <>
      <h3 className="text-lg font-medium text-gray-300">Select Difficulty</h3>
      <div className="flex gap-4 justify-center">
        {['easy', 'medium', 'hard'].map((diff) => (
          <button
            key={diff}
            onClick={() => setDifficulty(diff)}
            className={`
              px-6 py-2 rounded font-medium transition-all
              ${difficulty === diff 
                ? 'bg-orange-500 text-white shadow-md'
                : 'bg-[#2a2a2a] text-gray-300 hover:bg-[#333333]'
              }
            `}
          >
            {diff.charAt(0).toUpperCase() + diff.slice(1)}
          </button>
        ))}
      </div>
    </>
  );
}
