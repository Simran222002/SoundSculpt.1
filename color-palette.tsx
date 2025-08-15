import { Emotion } from "@/pages/painting";

interface ColorPaletteProps {
  currentColor: string;
  currentEmotion: Emotion;
  brushSize: number;
  onColorChange: (color: string, emotion: Emotion) => void;
  onBrushSizeChange: (size: number) => void;
}

const emotionColors = [
  { color: '#fbbf24', emotion: 'happy', emoji: '🌅', label: 'Hopeful' },
  { color: '#3b82f6', emotion: 'calm', emoji: '🌊', label: 'Calm' },
  { color: '#10b981', emotion: 'focused', emoji: '🌸', label: 'Joyful' },
  { color: '#e91e63', emotion: 'energetic', emoji: '💖', label: 'Loving' },
  { color: '#8b5cf6', emotion: 'creative', emoji: '✨', label: 'Magical' },
  { color: '#14b8a6', emotion: 'peaceful', emoji: '🕊️', label: 'Peaceful' },
] as const;

export default function ColorPalette({ 
  currentColor, 
  currentEmotion, 
  brushSize, 
  onColorChange, 
  onBrushSizeChange 
}: ColorPaletteProps) {
  
  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass rounded-3xl p-6 space-y-4">
        {/* Emotion Colors */}
        <div className="flex justify-center space-x-3">
          {emotionColors.map(({ color, emotion, emoji, label }) => (
            <button
              key={emotion}
              onClick={() => onColorChange(color, emotion as Emotion)}
              className={`w-20 h-20 rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-110 active:scale-95 flex flex-col items-center justify-center relative ${
                currentEmotion === emotion ? 'ring-4 ring-white ring-opacity-70 scale-105' : ''
              }`}
              style={{ backgroundColor: color }}
            >
              <span className="text-lg mb-1">
                {emoji}
              </span>
              <span className="text-xs font-semibold" style={{ 
                color: ['#fbbf24'].includes(color) ? '#374151' : '#ffffff' 
              }}>
                {label}
              </span>
              {currentEmotion === emotion && (
                <div className="absolute inset-0 bg-white bg-opacity-20 rounded-2xl pointer-events-none" />
              )}
            </button>
          ))}
        </div>
        
        {/* Brush Size */}
        <div className="flex items-center justify-center space-x-4">
          <span className="text-sm font-medium text-white text-opacity-80">Brush Size:</span>
          <input 
            type="range" 
            min="5" 
            max="50" 
            value={brushSize} 
            onChange={(e) => onBrushSizeChange(Number(e.target.value))}
            className="w-32 h-2 bg-white bg-opacity-20 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-sm font-medium text-white w-8">{brushSize}</span>
        </div>
      </div>
    </div>
  );
}
