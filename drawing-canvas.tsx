import { useEffect, useRef } from "react";
import { useCanvas } from "@/hooks/use-canvas";

interface DrawingCanvasProps {
  color: string;
  brushSize: number;
  selectedShape: string | null;
}

export default function DrawingCanvas({ color, brushSize, selectedShape }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const brushPreviewRef = useRef<HTMLDivElement>(null);
  
  const { 
    startDrawing, 
    draw, 
    stopDrawing, 
    updateBrushPreview, 
    showBrushPreview, 
    hideBrushPreview,
    clearCanvas,
    drawShape 
  } = useCanvas(canvasRef, brushPreviewRef, color, brushSize, selectedShape);

  useEffect(() => {
    const handleClearCanvas = () => {
      clearCanvas();
    };

    window.addEventListener('clearCanvas', handleClearCanvas);
    return () => window.removeEventListener('clearCanvas', handleClearCanvas);
  }, [clearCanvas]);

  return (
    <div className="canvas-container absolute inset-0 pt-20">
      <canvas
        ref={canvasRef}
        className="w-full h-full bg-slate-800 bg-opacity-50"
        onMouseDown={startDrawing}
        onMouseMove={(e) => {
          draw(e);
          updateBrushPreview(e);
        }}
        onMouseUp={stopDrawing}
        onMouseOut={stopDrawing}
        onMouseEnter={showBrushPreview}
        onMouseLeave={hideBrushPreview}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      <div 
        ref={brushPreviewRef}
        className="brush-preview hidden"
      />
    </div>
  );
}
