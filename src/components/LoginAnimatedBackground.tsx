export const LoginAnimatedBackground = () => {
  // Ice cream themed colors
  const iceCreamFlavors = [
    { emoji: '🍦', color: 'from-pink-300/40 to-pink-500/20' },
    { emoji: '🍨', color: 'from-cyan-300/40 to-cyan-500/20' },
    { emoji: '🧁', color: 'from-purple-300/40 to-purple-500/20' },
    { emoji: '🍓', color: 'from-red-300/40 to-red-500/20' },
    { emoji: '🍫', color: 'from-amber-300/40 to-amber-600/20' },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Premium Ice Cream Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50/80 via-background to-cyan-50/80 dark:from-pink-950/20 dark:via-background dark:to-cyan-950/20" />
      
      {/* 3D Perspective Container */}
      <div className="absolute inset-0" style={{ perspective: '1200px' }}>
        
        {/* 3D Rotating Ice Cream Cone Rings */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 animate-rotate3d" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 rounded-full border-4 border-dashed border-pink-400/30 dark:border-pink-400/40" style={{ transform: 'rotateX(60deg) rotateY(0deg)' }} />
          <div className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-400/30 dark:border-cyan-400/40" style={{ transform: 'rotateX(60deg) rotateY(60deg)' }} />
          <div className="absolute inset-0 rounded-full border-4 border-dashed border-purple-400/30 dark:border-purple-400/40" style={{ transform: 'rotateX(60deg) rotateY(120deg)' }} />
        </div>

        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 animate-rotate3d-reverse" style={{ transformStyle: 'preserve-3d', animationDelay: '1s' }}>
          <div className="absolute inset-0 rounded-full border-4 border-dotted border-cyan-400/30 dark:border-cyan-400/40" style={{ transform: 'rotateX(45deg) rotateY(0deg)' }} />
          <div className="absolute inset-0 rounded-full border-4 border-dotted border-pink-400/30 dark:border-pink-400/40" style={{ transform: 'rotateX(45deg) rotateY(90deg)' }} />
        </div>

        {/* 3D Floating Ice Cream Scoops (Spheres) */}
        {iceCreamFlavors.map((flavor, i) => (
          <div
            key={`scoop-${i}`}
            className="absolute animate-float3d"
            style={{
              left: `${15 + (i * 18) % 70}%`,
              top: `${20 + (i * 20) % 60}%`,
              transformStyle: 'preserve-3d',
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${18 + (i % 3) * 4}s`,
            }}
          >
            <div
              className={`w-20 h-20 rounded-full bg-gradient-to-br ${flavor.color} backdrop-blur-sm shadow-2xl relative`}
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${i * 30}deg) rotateY(${i * 45}deg)`,
                boxShadow: '0 10px 40px rgba(0,0,0,0.1), inset 0 -5px 20px rgba(255,255,255,0.3)',
              }}
            >
              {/* Scoop highlight */}
              <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-white/40 blur-sm" />
              {/* Emoji on scoop */}
              <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-80">
                {flavor.emoji}
              </div>
            </div>
          </div>
        ))}

        {/* 3D Waffle Cone Pattern Lines */}
        <div className="absolute top-0 left-0 w-full h-full opacity-15 dark:opacity-25">
          <div className="absolute top-1/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent animate-slide3d" />
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-slide3d" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-3/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent animate-slide3d" style={{ animationDelay: '3s' }} />
          <div className="absolute top-0 left-1/4 h-full w-1 bg-gradient-to-b from-transparent via-amber-600 to-transparent animate-slide3d-vertical" />
          <div className="absolute top-0 left-3/4 h-full w-1 bg-gradient-to-b from-transparent via-amber-500 to-transparent animate-slide3d-vertical" style={{ animationDelay: '1.5s' }} />
        </div>
      </div>

      {/* Sprinkles - Colorful Depth Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }, (_, i) => {
          const colors = ['#ff8fb1', '#00d4ff', '#a78bfa', '#fbbf24', '#f87171', '#34d399'];
          const color = colors[i % colors.length];
          return (
            <div
              key={`sprinkle-${i}`}
              className="absolute animate-depth-float"
              style={{
                left: `${(i * 3.5) % 100}%`,
                top: `${(i * 7) % 100}%`,
                width: `${2 + (i % 3)}px`,
                height: `${8 + (i % 4) * 2}px`,
                background: color,
                borderRadius: '2px',
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${8 + (i % 5) * 2}s`,
                opacity: 0.7,
                boxShadow: `0 0 8px ${color}`,
                transform: `translateZ(${i * 8}px) rotate(${i * 45}deg)`,
              }}
            />
          );
        })}
      </div>

      {/* Creamy Gradient Orbs with 3D Shadow */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-pink-300/30 via-pink-200/20 to-transparent rounded-full blur-3xl animate-blob-3d" />
        <div className="absolute bottom-20 right-20 w-[450px] h-[450px] bg-gradient-to-br from-cyan-300/30 via-cyan-200/20 to-transparent rounded-full blur-3xl animate-blob-3d animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-purple-300/25 via-purple-200/15 to-transparent rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Waffle Cone Grid Pattern with Perspective */}
      <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.12]" style={{ perspective: '800px' }}>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 20px, hsl(var(--primary)) 20px, hsl(var(--primary)) 21px),
              repeating-linear-gradient(-45deg, transparent, transparent 20px, hsl(var(--accent)) 20px, hsl(var(--accent)) 21px)
            `,
            transform: 'rotateX(60deg) scale(2)',
            transformOrigin: 'center center',
          }}
        />
      </div>

      {/* Soft Cream Swirls - Light Rays */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/5 w-2 h-full bg-gradient-to-b from-pink-400/60 via-pink-300/30 to-transparent animate-light-ray blur-sm" />
        <div className="absolute top-0 right-1/4 w-2 h-full bg-gradient-to-b from-cyan-400/60 via-cyan-300/30 to-transparent animate-light-ray blur-sm" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-0 left-1/2 w-2 h-full bg-gradient-to-b from-purple-400/60 via-purple-300/30 to-transparent animate-light-ray blur-sm" style={{ animationDelay: '3s' }} />
      </div>

      {/* Floating Stars/Sparkles for Premium Feel */}
      {Array.from({ length: 15 }, (_, i) => (
        <div
          key={`star-${i}`}
          className="absolute animate-sparkle"
          style={{
            left: `${(i * 6.5) % 100}%`,
            top: `${(i * 9) % 100}%`,
            width: '4px',
            height: '4px',
            background: 'radial-gradient(circle, #fff 0%, hsl(var(--primary)) 100%)',
            borderRadius: '50%',
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${2 + (i % 3) * 0.5}s`,
            boxShadow: '0 0 15px hsl(var(--primary))',
          }}
        />
      ))}
    </div>
  );
};
