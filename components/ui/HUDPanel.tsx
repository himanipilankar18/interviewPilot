"use client";

import { ReactNode } from "react";

interface HUDPanelProps {
  children: ReactNode;
  title?: string;
  className?: string;
  glow?: boolean;
}

export function HUDPanel({ children, title, className = "", glow = false }: HUDPanelProps) {
  return (
    <div 
      className={`
        hud-panel rounded-lg p-6 relative
        ${glow ? 'glow-cyan' : ''}
        ${className}
      `}
    >
      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-500"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>
      
      {title && (
        <div className="mb-4 pb-2 border-b border-cyan-500/30">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest">
            {title}
          </h3>
        </div>
      )}
      
      <div className="scanlines">
        {children}
      </div>
    </div>
  );
}
