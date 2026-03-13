"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const FRAME_COUNT = 120; // 000 to 119

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();

  // Create an array to hold preloaded images
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Map scroll progress (0-1) to frame index (0 - 119)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // 1. Preload all images
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/sequence/frame_${frameNum}_delay-0.066s.png`;
      imagesRef.current.push(img);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const renderFrame = () => {
      // We get the current fractional value from motion and round it to an integer
      const currentFrame = Math.round(frameIndex.get());

      if (imagesRef.current[currentFrame]) {
        const img = imagesRef.current[currentFrame];
        // Make sure the image is loaded before drawing
        if (img.complete) {
          // object-fit cover logic for Canvas
          const hRatio = canvas.width / img.width;
          const vRatio = canvas.height / img.height;
          const ratio = Math.max(hRatio, vRatio);
          const centerShift_x = (canvas.width - img.width * ratio) / 2;
          const centerShift_y = (canvas.height - img.height * ratio) / 2;

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
          );
        }
      }
    };

    // Draw the initial frame
    const initialImg = new Image();
    initialImg.src = `/sequence/frame_000_delay-0.066s.png`;
    initialImg.onload = () => {
      // handle resize properly for HDPI
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      renderFrame();
    }

    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", () => {
      animationFrameId = requestAnimationFrame(renderFrame);
    });

    // Handle Resize
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [frameIndex]);

  return (
    <div className="relative h-[500vh]">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
