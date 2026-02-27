"use client";

interface StatusIndicatorProps {
  status: "active" | "ready" | "warning" | "error" | "offline";
  label: string;
  pulse?: boolean;
}

export function StatusIndicator({ status, label, pulse = true }: StatusIndicatorProps) {
  const statusConfig = {
    active: { color: "bg-green-500", text: "text-green-400", glow: "shadow-green-500/50" },
    ready: { color: "bg-cyan-500", text: "text-cyan-400", glow: "shadow-cyan-500/50" },
    warning: { color: "bg-amber-500", text: "text-amber-400", glow: "shadow-amber-500/50" },
    error: { color: "bg-red-500", text: "text-red-400", glow: "shadow-red-500/50" },
    offline: { color: "bg-gray-500", text: "text-gray-400", glow: "shadow-gray-500/50" }
  };

  const config = statusConfig[status];

  return (
    <div className="flex items-center space-x-2">
      <div className="relative">
        <div 
          className={`
            w-3 h-3 rounded-full ${config.color}
            ${pulse ? 'animate-pulse' : ''}
            shadow-lg ${config.glow}
          `}
        />
        <div 
          className={`
            absolute inset-0 w-3 h-3 rounded-full ${config.color}
            ${pulse ? 'animate-ping' : ''}
            opacity-75
          `}
        />
      </div>
      <span className={`text-xs uppercase tracking-wider ${config.text} font-medium`}>
        {label}
      </span>
    </div>
  );
}
