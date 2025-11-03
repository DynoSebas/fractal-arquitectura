"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Lazy load Lottie para mejor rendimiento
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface LottieAnimationProps {
  src: string; // Ruta relativa desde /public/lotties/ (ej: "animation.json")
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function LottieAnimation({
  src,
  className = "",
  loop = true,
  autoplay = true,
}: LottieAnimationProps) {
  const [animationData, setAnimationData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar el archivo JSON desde /lotties/
    const loadAnimation = async () => {
      try {
        const response = await fetch(`/lotties/${src}`);
        if (response.ok) {
          const data = await response.json();
          setAnimationData(data);
        } else {
          console.warn(`No se pudo cargar la animación: /lotties/${src}`);
        }
      } catch (error) {
        console.error("Error al cargar animación Lottie:", error);
      } finally {
        setLoading(false);
      }
    };

    loadAnimation();
  }, [src]);

  if (loading || !animationData) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-transparent ${className}`}>
        <div className="w-16 h-16 border-4 border-[var(--color-secondary)]/20 border-t-[var(--color-secondary)] rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full ${className}`}>
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        className="w-full h-full"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
