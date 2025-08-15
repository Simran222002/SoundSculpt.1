import { useState } from "react";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

interface InspirationPrompt {
  id: string;
  title: string;
  emoji: string;
  description: string;
  colors: string[];
  shapes: string[];
}

interface InspirationPanelProps {
  onSelectPrompt: (prompt: InspirationPrompt) => void;
}

const inspirationPrompts: InspirationPrompt[] = [
  {
    id: 'sunset',
    title: 'Dream Sunset',
    emoji: '🌅',
    description: 'Paint warm colors flowing like a perfect sunset',
    colors: ['#ff6b6b', '#ffa726', '#ffeb3b', '#ff9800'],
    shapes: ['circle', 'wave']
  },
  {
    id: 'garden',
    title: 'Garden of Peace',
    emoji: '🌸',
    description: 'Create gentle flowers and flowing petals',
    colors: ['#e91e63', '#4caf50', '#8bc34a', '#ffeb3b'],
    shapes: ['circle', 'star', 'wave']
  },
  {
    id: 'ocean',
    title: 'Ocean of Calm',
    emoji: '🌊',
    description: 'Draw soft waves and peaceful blues',
    colors: ['#2196f3', '#03a9f4', '#00bcd4', '#4fc3f7'],
    shapes: ['wave', 'circle']
  },
  {
    id: 'forest',
    title: 'Magical Forest',
    emoji: '🌲',
    description: 'Paint tall trees and mysterious greens',
    colors: ['#4caf50', '#8bc34a', '#2e7d32', '#66bb6a'],
    shapes: ['rectangle', 'star', 'circle']
  },
  {
    id: 'stars',
    title: 'Starry Night',
    emoji: '⭐',
    description: 'Create a field of twinkling stars',
    colors: ['#3f51b5', '#9c27b0', '#673ab7', '#ffeb3b'],
    shapes: ['star', 'circle']
  }
];

export default function InspirationPanel({ onSelectPrompt }: InspirationPanelProps) {
  const [currentPrompt, setCurrentPrompt] = useState(0);
  
  const nextPrompt = () => {
    setCurrentPrompt((prev) => (prev + 1) % inspirationPrompts.length);
  };
  
  const prevPrompt = () => {
    setCurrentPrompt((prev) => (prev - 1 + inspirationPrompts.length) % inspirationPrompts.length);
  };
  
  const prompt = inspirationPrompts[currentPrompt];
  
  return (
    <div className="absolute top-24 left-6 z-50 w-80 max-w-[calc(100vw-3rem)]">
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Get Inspired
          </h3>
          <div className="flex items-center gap-2">
            <button 
              onClick={prevPrompt}
              className="p-1 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs text-white text-opacity-60">
              {currentPrompt + 1}/{inspirationPrompts.length}
            </span>
            <button 
              onClick={nextPrompt}
              className="p-1 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div 
          className="bg-gradient-to-br rounded-xl p-6 mb-4 cursor-pointer transform transition-all duration-200 hover:scale-105"
          style={{ 
            background: `linear-gradient(135deg, ${prompt.colors[0]}, ${prompt.colors[1]}, ${prompt.colors[2]})` 
          }}
          onClick={() => onSelectPrompt(prompt)}
        >
          <div className="text-center">
            <div className="text-4xl mb-2">{prompt.emoji}</div>
            <h4 className="text-xl font-bold text-white mb-2">{prompt.title}</h4>
            <p className="text-sm text-white text-opacity-90">{prompt.description}</p>
          </div>
        </div>
        
        <button 
          onClick={() => onSelectPrompt(prompt)}
          className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-xl px-4 py-3 text-white font-medium transition-all duration-200"
        >
          Use This Inspiration
        </button>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {prompt.colors.map((color, index) => (
            <div 
              key={index}
              className="w-6 h-6 rounded-full border-2 border-white border-opacity-30"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}