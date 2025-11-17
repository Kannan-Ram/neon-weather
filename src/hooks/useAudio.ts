import { useState, useEffect, useCallback, useRef } from 'react';

export interface UseAudioReturn {
  isPlaying: boolean;
  isMuted: boolean;
  currentLoop: string | null;
  play: (loopName: string) => void;
  stop: () => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
}

/**
 * Custom hook for managing ambient audio with Web Audio API
 * Handles audio loops with crossfade transitions
 */
export const useAudio = (): UseAudioReturn => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentLoop, setCurrentLoop] = useState<string | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const currentGainRef = useRef<GainNode | null>(null);
  const audioBuffersRef = useRef<Map<string, AudioBuffer>>(new Map());

  // Initialize audio context
  useEffect(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    }

    return () => {
      if (currentSourceRef.current) {
        currentSourceRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Load audio buffer
  const loadAudioBuffer = useCallback(
    async (loopName: string): Promise<AudioBuffer | null> => {
      if (!audioContextRef.current) return null;

      // Check if already loaded
      if (audioBuffersRef.current.has(loopName)) {
        return audioBuffersRef.current.get(loopName)!;
      }

      try {
        const response = await fetch(`/audio/loops/${loopName}.ogg`);
        if (!response.ok) {
          console.warn(`Audio file not found: ${loopName}.ogg`);
          return null;
        }

        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContextRef.current.decodeAudioData(
          arrayBuffer
        );

        audioBuffersRef.current.set(loopName, audioBuffer);
        return audioBuffer;
      } catch (error) {
        console.error(`Failed to load audio: ${loopName}`, error);
        return null;
      }
    },
    []
  );

  // Play audio loop with crossfade
  const play = useCallback(
    async (loopName: string) => {
      if (!audioContextRef.current) return;

      // Don't restart if already playing the same loop
      if (currentLoop === loopName && isPlaying) return;

      const audioBuffer = await loadAudioBuffer(loopName);
      if (!audioBuffer) return;

      const context = audioContextRef.current;

      // Create new source and gain nodes
      const source = context.createBufferSource();
      const gainNode = context.createGain();

      source.buffer = audioBuffer;
      source.loop = true;
      source.connect(gainNode);
      gainNode.connect(context.destination);

      // Start with zero volume for fade in
      gainNode.gain.setValueAtTime(0, context.currentTime);

      // Fade out previous audio if exists
      if (currentSourceRef.current && currentGainRef.current) {
        const oldGain = currentGainRef.current;
        const oldSource = currentSourceRef.current;

        oldGain.gain.exponentialRampToValueAtTime(
          0.01,
          context.currentTime + 2
        );

        // Stop old source after fade out
        setTimeout(() => {
          try {
            oldSource.stop();
          } catch (e) {
            // Already stopped
          }
        }, 2000);
      }

      // Start new source
      source.start(0);

      // Fade in new audio
      const targetVolume = isMuted ? 0 : 0.5;
      gainNode.gain.exponentialRampToValueAtTime(
        targetVolume || 0.01,
        context.currentTime + 2
      );

      currentSourceRef.current = source;
      currentGainRef.current = gainNode;
      setCurrentLoop(loopName);
      setIsPlaying(true);
    },
    [currentLoop, isPlaying, isMuted, loadAudioBuffer]
  );

  // Stop audio
  const stop = useCallback(() => {
    if (!audioContextRef.current || !currentSourceRef.current) return;

    const context = audioContextRef.current;
    const gainNode = currentGainRef.current;

    if (gainNode) {
      // Fade out
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 1);

      setTimeout(() => {
        try {
          currentSourceRef.current?.stop();
        } catch (e) {
          // Already stopped
        }
        setIsPlaying(false);
        setCurrentLoop(null);
      }, 1000);
    }
  }, []);

  // Toggle mute
  const toggleMute = useCallback(() => {
    if (!currentGainRef.current || !audioContextRef.current) return;

    const context = audioContextRef.current;
    const gainNode = currentGainRef.current;
    const newMutedState = !isMuted;

    if (newMutedState) {
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);
    } else {
      gainNode.gain.exponentialRampToValueAtTime(0.5, context.currentTime + 0.5);
    }

    setIsMuted(newMutedState);
  }, [isMuted]);

  // Set volume
  const setVolume = useCallback((volume: number) => {
    if (!currentGainRef.current || !audioContextRef.current) return;

    const context = audioContextRef.current;
    const gainNode = currentGainRef.current;
    const clampedVolume = Math.max(0.01, Math.min(1, volume));

    gainNode.gain.exponentialRampToValueAtTime(
      clampedVolume,
      context.currentTime + 0.2
    );
  }, []);

  return {
    isPlaying,
    isMuted,
    currentLoop,
    play,
    stop,
    toggleMute,
    setVolume,
  };
};
