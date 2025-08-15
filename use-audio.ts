import { useCallback, useRef } from "react";
import { AudioEngine } from "@/lib/audio-engine";
import { Emotion } from "@/pages/painting";

export function useAudio() {
  const audioEngineRef = useRef<AudioEngine | null>(null);

  const getAudioEngine = useCallback(() => {
    if (!audioEngineRef.current) {
      audioEngineRef.current = new AudioEngine();
    }
    return audioEngineRef.current;
  }, []);

  const playEmotionSound = useCallback((
    emotion: Emotion, 
    x: number, 
    y: number, 
    canvasWidth: number, 
    canvasHeight: number
  ) => {
    const audioEngine = getAudioEngine();
    audioEngine.playEmotionSound(emotion, x, y, canvasWidth, canvasHeight);
  }, [getAudioEngine]);

  const updateAudioForEmotion = useCallback((emotion: Emotion) => {
    const audioEngine = getAudioEngine();
    audioEngine.updateForEmotion(emotion);
  }, [getAudioEngine]);

  return {
    playEmotionSound,
    updateAudioForEmotion
  };
}
