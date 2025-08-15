import { useEffect, useRef, useCallback } from "react";

export function useCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement>,
  brushPreviewRef: React.RefObject<HTMLDivElement>,
  color: string,
  brushSize: number,
  selectedShape: string | null
) {
  const isDrawingRef = useRef(false);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [canvasRef]);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  const getCoordinates = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  }, [canvasRef]);

  const drawShape = useCallback((x: number, y: number, shape: string) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    switch (shape) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(x, y, brushSize, 0, 2 * Math.PI);
        ctx.fill();
        break;
      case 'rectangle':
        ctx.fillRect(x - brushSize/2, y - brushSize/2, brushSize, brushSize);
        break;
      case 'star':
        drawStar(ctx, x, y, brushSize);
        break;
      case 'wave':
        drawWave(ctx, x, y, brushSize);
        break;
    }
  }, [canvasRef, color, brushSize]);

  const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    const spikes = 5;
    const outerRadius = size;
    const innerRadius = size * 0.5;
    
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i * Math.PI) / spikes;
      const pointX = x + Math.cos(angle) * radius;
      const pointY = y + Math.sin(angle) * radius;
      
      if (i === 0) {
        ctx.moveTo(pointX, pointY);
      } else {
        ctx.lineTo(pointX, pointY);
      }
    }
    ctx.closePath();
    ctx.fill();
  };

  const drawWave = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    ctx.beginPath();
    ctx.lineWidth = size / 4;
    for (let i = 0; i < size * 2; i += 5) {
      const waveY = y + Math.sin(i * 0.1) * (size / 4);
      if (i === 0) {
        ctx.moveTo(x - size + i, waveY);
      } else {
        ctx.lineTo(x - size + i, waveY);
      }
    }
    ctx.stroke();
  };

  const startDrawing = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    if (selectedShape) {
      drawShape(coords.x, coords.y, selectedShape);
    } else {
      isDrawingRef.current = true;
      ctx.beginPath();
      ctx.moveTo(coords.x, coords.y);
    }
  }, [getCoordinates, canvasRef, selectedShape, drawShape]);

  const draw = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawingRef.current) return;

    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.lineWidth = brushSize;
    ctx.strokeStyle = color;
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
  }, [getCoordinates, canvasRef, color, brushSize]);

  const stopDrawing = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    isDrawingRef.current = false;
    ctx.beginPath();
  }, [canvasRef]);

  const updateBrushPreview = useCallback((e: React.MouseEvent) => {
    const brushPreview = brushPreviewRef.current;
    if (!brushPreview) return;

    brushPreview.style.left = (e.clientX - brushSize/2) + 'px';
    brushPreview.style.top = (e.clientY - brushSize/2) + 'px';
    brushPreview.style.width = brushSize + 'px';
    brushPreview.style.height = brushSize + 'px';
  }, [brushPreviewRef, brushSize]);

  const showBrushPreview = useCallback(() => {
    const brushPreview = brushPreviewRef.current;
    if (brushPreview) {
      brushPreview.classList.remove('hidden');
    }
  }, [brushPreviewRef]);

  const hideBrushPreview = useCallback(() => {
    const brushPreview = brushPreviewRef.current;
    if (brushPreview) {
      brushPreview.classList.add('hidden');
    }
  }, [brushPreviewRef]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [canvasRef]);

  return {
    startDrawing,
    draw,
    stopDrawing,
    updateBrushPreview,
    showBrushPreview,
    hideBrushPreview,
    clearCanvas,
    drawShape
  };
}
