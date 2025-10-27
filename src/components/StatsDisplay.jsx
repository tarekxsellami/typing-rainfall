export default function StatsDisplay({ score, wpm, accuracy, combo }) {
  const stats = [
    { value: score, label: 'Score', color: 'text-orange-400' },
    { value: wpm, label: 'WPM', color: 'text-orange-400' },
    { value: `${accuracy}%`, label: 'Accuracy', color: 'text-orange-400' },
    { value: `${combo > 0 ? combo : 0}x`, label: 'Combo', color: 'text-orange-400' }
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-[#2a2a2a] rounded p-3 text-center border border-[#333333]">
          <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
          <div className="text-xs text-gray-400">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
