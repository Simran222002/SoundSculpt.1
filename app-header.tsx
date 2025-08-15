import { useLocation } from "wouter";
import { ArrowLeft, Play, Square } from "lucide-react";

interface AppHeaderProps {
  onFinishPainting: () => void;
}

export default function AppHeader({ onFinishPainting }: AppHeaderProps) {
  const [, setLocation] = useLocation();

  const goBack = () => {
    setLocation("/");
  };

  const clearCanvas = () => {
    // Emit custom event to clear canvas
    window.dispatchEvent(new CustomEvent('clearCanvas'));
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={goBack}
            className="glass rounded-xl p-3 hover:bg-white hover:bg-opacity-20 transition-all duration-200"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="text-2xl font-bold">The Sound of My Day</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={clearCanvas}
            className="glass rounded-xl px-6 py-3 hover:bg-white hover:bg-opacity-20 transition-all duration-200"
          >
            Clear
          </button>
          
          <button 
            onClick={onFinishPainting}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl px-8 py-3 hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-semibold text-white shadow-lg"
          >
            Finish & Create Music
          </button>
        </div>
      </div>
    </header>
  );
}
