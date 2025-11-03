import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: "small" | "medium" | "large";
}

export default function Logo({ 
  className = "", 
  showSubtitle = true,
  size = "medium" 
}: LogoProps) {
  // Tamaños responsivos para la imagen según el prop size
  const sizeClasses = {
    small: "w-24 md:w-32",
    medium: "w-36 md:w-44 lg:w-52",
    large: "w-64 md:w-80 lg:w-96"
  };

  const logoImagePath = "/logo.png";

  return (
    <div className={`flex flex-col ${className}`}>
      <div className={`relative ${sizeClasses[size]} h-auto bg-transparent`}>
        <Image
          src={logoImagePath}
          alt="Fractal Arquitectura Logo"
          width={400}
          height={200}
          className="object-contain w-full h-auto"
          priority
          style={{ backgroundColor: 'transparent' }}
        />
      </div>
    </div>
  );
}
