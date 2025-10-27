export default function ComboNotification({ combo }) {
  if (combo < 3) return null;

  return (
    <>
      <div 
        className="fixed top-8 right-8 z-50 bg-orange-500/95 backdrop-blur-sm border border-orange-500/50 rounded px-4 py-2 animate-comboPulse"
        style={{ top: '20px', right: '20px' }}
      >
        <span className="font-bold text-white text-xs">{combo}x COMBO!</span>
      </div>
      
      <style jsx>{`
        @keyframes comboPulse {
          0% {
            transform: translateX(120px) scale(0.8);
            opacity: 0;
          }
          20% {
            transform: translateX(0) scale(1.05);
            opacity: 1;
          }
          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }
        
        .animate-comboPulse {
          animation: comboPulse 0.5s ease-out forwards;
        }
      `}</style>
    </>
  );
}
