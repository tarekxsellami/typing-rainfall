export default function GameInput({ inputRef, currentInput, handleInputChange, gameOver }) {
  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="text"
        value={currentInput}
        onChange={handleInputChange}
        disabled={gameOver}
        className="w-full bg-[#2a2a2a] text-white text-xl px-4 py-3 rounded border border-[#333333] focus:border-orange-500 focus:outline-none font-mono text-center"
        placeholder="Type here..."
        autoFocus
      />
    </div>
  );
}
