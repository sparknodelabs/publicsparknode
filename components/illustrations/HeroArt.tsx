"use client";

import { useId } from "react";
import { motion } from "framer-motion";

export function HeroArt({ className }: { className?: string }) {
  const id = useId();

  return (
    <div className={className}>
      <svg viewBox="0 0 320 320" className="h-full w-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={`hero-holo-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8481c" />
            <stop offset="33%" stopColor="#f2c511" />
            <stop offset="66%" stopColor="#178a3c" />
            <stop offset="100%" stopColor="#2c3199" />
          </linearGradient>
          <radialGradient id={`hero-glow-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "160px 160px" }}
        >
          <circle cx="160" cy="160" r="120" fill="none" stroke={`url(#hero-holo-${id})`} strokeWidth="2" strokeDasharray="6 10" opacity="0.6" />
        </motion.g>

        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "160px 160px" }}
        >
          <circle cx="160" cy="160" r="98" fill="none" stroke={`url(#hero-holo-${id})`} strokeWidth="1.5" opacity="0.35" />
        </motion.g>

        <motion.g
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "160px 160px" }}
        >
          <polygon
            points="160,70 235,113 235,199 160,242 85,199 85,113"
            fill={`url(#hero-holo-${id})`}
            opacity="0.9"
          />
          <polygon
            points="160,70 235,113 235,199 160,242 85,199 85,113"
            fill={`url(#hero-glow-${id})`}
            opacity="0.5"
          />
          <polygon
            points="160,70 235,113 235,199 160,242 85,199 85,113"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            opacity="0.7"
          />
          <path d="M136 160 L152 176 L188 132" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </svg>
    </div>
  );
}
