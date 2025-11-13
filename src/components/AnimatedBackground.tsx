export const AnimatedBackground = () => {
  // Static elements for better performance
  const emojis = ['🍦', '🍨', '🧁', '🍰', '🎂', '🍓', '🍫', '🌟', '✨', '💫'];
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Subtle Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50/30 via-transparent to-cyan-50/30 dark:from-primary/5 dark:via-transparent dark:to-accent/5" />
      
      {/* Animated Mesh Gradient Blobs */}
      <div className="absolute inset-0 opacity-70 dark:opacity-40">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-300/50 dark:bg-primary/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-300/50 dark:bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-purple-300/40 dark:bg-primary/15 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Floating Ice Cream Elements */}
      {Array.from({ length: 12 }, (_, i) => {
        const emoji = emojis[i % emojis.length];
        const left = (i * 8 + 5) % 95;
        const delay = i * 2;
        const duration = 15 + (i % 4) * 3;
        const size = 35 + (i % 3) * 20;
        
        return (
          <div
            key={i}
            className="absolute animate-float will-change-transform"
            style={{
              left: `${left}%`,
              bottom: '-100px',
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              fontSize: `${size}px`,
              opacity: 0.6,
              textShadow: '0 0 25px rgba(255, 143, 177, 0.9)',
              filter: 'drop-shadow(0 0 10px rgba(255, 143, 177, 0.5))',
            }}
          >
            {emoji}
          </div>
        );
      })}

      {/* Sparkle Stars */}
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={`sparkle-${i}`}
          className="absolute w-3 h-3 rounded-full animate-sparkle"
          style={{
            left: `${(i * 3.5) % 100}%`,
            top: `${(i * 6) % 100}%`,
            animationDelay: `${(i * 0.2) % 3}s`,
            animationDuration: `${1.5 + (i % 3) * 0.5}s`,
            background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)',
            boxShadow: '0 0 20px hsl(var(--primary))',
          }}
        />
      ))}
    </div>
  );
};
