import React from 'react';

interface WaveformProps {
  level: number; // 0 to 100 approx
}

export const Waveform: React.FC<WaveformProps> = ({ level }) => {
  // Normalize level for animation
  const normalizedLevel = Math.min(level / 50, 1.5); // Sensitivity adjust
  
  return (
    <div className="flex items-center justify-center gap-1.5 h-16">
      {[...Array(5)].map((_, i) => {
        // Create a wave effect where center bars react more
        const centerOffset = Math.abs(2 - i);
        const heightMultiplier = Math.max(0.3, 1 - (centerOffset * 0.2)); 
        const activeHeight = 20 + (normalizedLevel * 60 * heightMultiplier);
        
        return (
          <div
            key={i}
            className="w-2 bg-gradient-to-t from-brand-600 to-indigo-500 rounded-full transition-all duration-75 ease-out"
            style={{
              height: `${Math.max(8, activeHeight)}px`,
              opacity: 0.5 + (normalizedLevel * 0.5)
            }}
          />
        );
      })}
    </div>
  );
};