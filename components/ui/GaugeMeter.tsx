"use client";

import { useEffect, useState } from "react";

interface GaugeMeterProps {
  value: number; // 0-100
  label: string;
  color?: "cyan" | "green" | "amber" | "red";
  size?: "sm" | "md" | "lg";
}

export function GaugeMeter({ 
  value, 
  label, 
  color = "cyan",
  size = "md" 
}: GaugeMeterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const sizes = {
    sm: { width: 80, strokeWidth: 6, fontSize: "text-lg" },
    md: { width: 120, strokeWidth: 8, fontSize: "text-2xl" },
    lg: { width: 160, strokeWidth: 10, fontSize: "text-4xl" }
  };

  const colors = {
    cyan: "#06b6d4",
    green: "#10b981",
    amber: "#f59e0b",
    red: "#ef4444"
  };

  const config = sizes[size];
  const radius = (config.width - config.strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayValue / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: config.width, height: config.width }}>
        {/* Background Circle */}
        <svg className="transform -rotate-90" width={config.width} height={config.width}>
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke="rgba(6, 182, 212, 0.1)"
            strokeWidth={config.strokeWidth}
            fill="none"
          />
          {/* Progress Circle */}
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke={colors[color]}
            strokeWidth={config.strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 1s ease-in-out",
              filter: `drop-shadow(0 0 8px ${colors[color]})`
            }}
          />
        </svg>
        
        {/* Value Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${config.fontSize} font-bold text-glow`} style={{ color: colors[color] }}>
            {Math.round(displayValue)}
          </span>
          <span className="text-xs text-gray-400 uppercase">%</span>
        </div>
      </div>
      
      {/* Label */}
      <p className="mt-2 text-xs uppercase tracking-wider text-gray-400">
        {label}
      </p>
    </div>
  );
}
