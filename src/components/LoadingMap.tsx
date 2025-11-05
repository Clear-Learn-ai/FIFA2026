'use client';

export default function LoadingMap() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-fifa-secondary via-toronto-blue to-fifa-primary">
      <div className="text-center">
        {/* Animated Soccer Ball */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 bg-white rounded-full animate-bounce"></div>
          <div className="absolute inset-4 bg-fifa-secondary rounded-full flex items-center justify-center">
            <span className="text-4xl">⚽</span>
          </div>
        </div>

        {/* Loading Text */}
        <h2 className="text-3xl font-display font-bold text-white mb-2 glow-text">
          Loading Toronto...
        </h2>
        <p className="text-toronto-yellow font-medium">
          Preparing your FIFA 2026 experience
        </p>

        {/* Progress Bar */}
        <div className="mt-6 w-64 h-2 bg-white/20 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-fifa-primary via-toronto-orange to-fifa-accent animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
