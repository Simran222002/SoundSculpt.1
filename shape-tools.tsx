import { Square, Circle, Star, Waves } from "lucide-react";

interface ShapeToolsProps {
  onSelectShape: (shape: string | null) => void;
  selectedShape: string | null;
}

const shapes = [
  { id: 'rectangle', icon: Square, name: 'Rectangle' },
  { id: 'circle', icon: Circle, name: 'Circle' },
  { id: 'star', icon: Star, name: 'Star' },
  { id: 'wave', icon: Waves, name: 'Wave' },
];

export default function ShapeTools({ onSelectShape, selectedShape }: ShapeToolsProps) {
  return (
    <div className="absolute top-24 right-6 z-50">
      <div className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold text-white mb-3 text-center">Shape Tools</h3>
        <div className="space-y-2">
          {shapes.map(({ id, icon: Icon, name }) => (
            <button
              key={id}
              onClick={() => onSelectShape(id)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
                selectedShape === id 
                  ? 'bg-purple-500 text-white' 
                  : 'bg-white bg-opacity-10 hover:bg-opacity-20 text-white'
              }`}
              title={name}
            >
              <Icon className="w-5 h-5" />
            </button>
          ))}
          <button
            onClick={() => onSelectShape(null)}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 text-xs font-medium ${
              selectedShape === null 
                ? 'bg-purple-500 text-white' 
                : 'bg-white bg-opacity-10 hover:bg-opacity-20 text-white'
            }`}
            title="Freehand"
          >
            Free
          </button>
        </div>
      </div>
    </div>
  );
}