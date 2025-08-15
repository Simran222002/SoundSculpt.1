import { Emotion } from "@/pages/painting";

interface AudioVisualizerProps {
  currentEmotion: Emotion;
  isPlaying: boolean;
}

const tempoMap = {
  happy: '140 BPM',
  calm: '80 BPM', 
  energetic: '120 BPM',
  focused: '100 BPM',
  creative: '110 BPM',
  peaceful: '70 BPM'
};

export default function AudioVisualizer({ currentEmotion, isPlaying }: AudioVisualizerProps) {
  const currentTempo = tempoMap[currentEmotion];
  
  return (
    <div className="absolute top-24 right-6 z-50">
      <div className="glass rounded-2xl p-4 w-64">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Sound Layers</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
            <span className="text-xs text-white text-opacity-70">
              {isPlaying ? 'Live' : 'Idle'}
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white text-opacity-80">Emotion</span>
            <span className="text-xs font-medium">
              {currentEmotion.charAt(0).toUpperCase() + currentEmotion.slice(1)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-white text-opacity-80">Tempo</span>
            <span className="text-xs font-medium">{currentTempo}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-white text-opacity-80">Volume</span>
            <div className="flex space-x-1">
              <div className="w-1 h-3 bg-green-400 rounded-full"></div>
              <div className="w-1 h-3 bg-green-400 rounded-full"></div>
              <div className="w-1 h-3 bg-green-400 rounded-full"></div>
              <div className="w-1 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-1 h-3 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
