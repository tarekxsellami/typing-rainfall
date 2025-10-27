export default function FallingWord({ word }) {
  return (
    <div
      className="absolute"
      style={{
        left: `${word.x}px`,
        top: `${word.y}px`,
        filter: `drop-shadow(0 0 ${word.glow * 8}px #f97316)`
      }}
    >
      <div className="text-xl font-bold select-none">
        <span className="text-orange-400">{word.matched}</span>
        <span className="text-white">{word.text.substring(word.matched.length)}</span>
      </div>
    </div>
  );
}
