"use client";

import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export default function Logo({ className = "", size = "md", animated = true }: LogoProps) {
  const sizes = {
    sm: { container: "w-8 h-8", text: "text-xs" },
    md: { container: "w-10 h-10", text: "text-sm" },
    lg: { container: "w-12 h-12", text: "text-base" }
  };

  const Component = animated ? motion.div : "div";
  const animationProps = animated ? {
    whileHover: { rotate: 360, scale: 1.1 },
    transition: { duration: 0.5 }
  } : {};

  return (
    <Component
      className={`${sizes[size].container} relative ${className}`}
      {...animationProps}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background gradient */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle cx="20" cy="20" r="18" fill="url(#bgGradient)" stroke="url(#logoGradient)" strokeWidth="1.5" />
        
        {/* Letters PK */}
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="url(#logoGradient)"
          fontSize="14"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          PK
        </text>

        {/* Decorative dots */}
        <circle cx="8" cy="20" r="1.5" fill="url(#logoGradient)" opacity="0.6" />
        <circle cx="32" cy="20" r="1.5" fill="url(#logoGradient)" opacity="0.6" />
      </svg>
    </Component>
  );
}

export function LogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Logo size="md" />
      <div className="flex flex-col">
        <span className="font-bold text-lg font-poppins bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent leading-none">
          Pooja Koppula
        </span>
        <span className="text-xs text-gray-600 dark:text-gray-400">Data Analyst</span>
      </div>
    </div>
  );
}