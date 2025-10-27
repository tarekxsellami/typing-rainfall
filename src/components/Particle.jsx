export default function Particle({ particle }) {
  return (
    <div
      className="absolute rounded-full"
      style={{
        left: `${particle.x}px`,
        top: `${particle.y}px`,
        width: `${particle.size}px`,
        height: `${particle.size}px`,
        backgroundColor: particle.color,
        opacity: particle.life / particle.maxLife,
        transform: `scale(${particle.life / particle.maxLife})`
      }}
    />
  );
}
