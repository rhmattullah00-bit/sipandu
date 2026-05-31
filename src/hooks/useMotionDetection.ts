import type { RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

interface UseMotionDetectionProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  onMotionDetected?: (frameDataUrl: string) => void;
  detectionIntervalMs?: number;
  sensitivity?: number; // 0 to 100, 100 being most sensitive
  activationThreshold?: number; // percentage of pixels that need to change
}

export function useMotionDetection({
  videoRef,
  onMotionDetected,
  detectionIntervalMs = 500,
  sensitivity = 85, 
  activationThreshold = 2, // 2% of pixels
}: UseMotionDetectionProps) {
  const [isDetecting, setIsDetecting] = useState(false);
  const previousFrameRef = useRef<ImageData | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      canvasRef.current = document.createElement('canvas');
      contextRef.current = canvasRef.current.getContext('2d', { willReadFrequently: true });
    }

    let intervalId: NodeJS.Timeout;

    if (isDetecting && videoRef.current) {
      intervalId = setInterval(() => {
        const video = videoRef.current;
        if (!video || video.readyState !== video.HAVE_ENOUGH_DATA) return;

        const canvas = canvasRef.current;
        const ctx = contextRef.current;
        if (!canvas || !ctx) return;

        // Downscale for performance
        const width = 160; 
        const height = 120;
        
        if (canvas.width !== width) {
          canvas.width = width;
          canvas.height = height;
        }

        ctx.drawImage(video, 0, 0, width, height);
        const currentFrame = ctx.getImageData(0, 0, width, height);
        
        if (previousFrameRef.current) {
          const diff = compareFrames(previousFrameRef.current, currentFrame, sensitivity);
          const percentChanged = (diff / (width * height)) * 100;

          if (percentChanged > activationThreshold) {
            // Motion detected! Take a high-res snapshot
            const hiResCanvas = document.createElement('canvas');
            hiResCanvas.width = video.videoWidth;
            hiResCanvas.height = video.videoHeight;
            const hiResCtx = hiResCanvas.getContext('2d');
            if (hiResCtx) {
              hiResCtx.drawImage(video, 0, 0, hiResCanvas.width, hiResCanvas.height);
              onMotionDetected?.(hiResCanvas.toDataURL('image/jpeg', 0.8));
            }
          }
        }

        previousFrameRef.current = currentFrame;
      }, detectionIntervalMs);
    }

    return () => clearInterval(intervalId);
  }, [isDetecting, videoRef, detectionIntervalMs, sensitivity, activationThreshold, onMotionDetected]);

  return { isDetecting, setIsDetecting };
}

function compareFrames(frame1: ImageData, frame2: ImageData, sensitivity: number): number {
  let diffPixels = 0;
  const tolerance = 255 - (sensitivity * 2.55); // Convert 0-100 to 255-0

  const data1 = frame1.data;
  const data2 = frame2.data;

  // Compare every 4th pixel for speed (RGBA)
  for (let i = 0; i < data1.length; i += 16) {
    const rDiff = Math.abs(data1[i] - data2[i]);
    const gDiff = Math.abs(data1[i + 1] - data2[i + 1]);
    const bDiff = Math.abs(data1[i + 2] - data2[i + 2]);

    // Simple luminance difference
    const diff = (rDiff + gDiff + bDiff) / 3;

    if (diff > tolerance) {
      diffPixels++;
    }
  }

  // Multiply by 4 because we skipped pixels
  return diffPixels * 4;
}
