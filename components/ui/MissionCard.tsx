"use client";

interface MissionCardProps {
  title: string;
  description: string;
  icon: string;
  score?: number;
  status: "ready" | "active" | "completed" | "locked";
  onClick?: () => void;
}

export function MissionCard({ 
  title, 
  description, 
  icon, 
  score, 
  status,
  onClick 
}: MissionCardProps) {
  const statusConfig = {
    ready: {
      border: "border-cyan-500",
      bg: "bg-cyan-500/10",
      text: "text-cyan-400",
      label: "Ready to Launch"
    },
    active: {
      border: "border-green-500",
      bg: "bg-green-500/10",
      text: "text-green-400",
      label: "Mission Active"
    },
    completed: {
      border: "border-purple-500",
      bg: "bg-purple-500/10",
      text: "text-purple-400",
      label: "Completed"
    },
    locked: {
      border: "border-gray-600",
      bg: "bg-gray-500/10",
      text: "text-gray-500",
      label: "Locked"
    }
  };

  const config = statusConfig[status];

  return (
    <button
      onClick={onClick}
      disabled={status === "locked"}
      className={`
        hud-panel w-full text-left transition-all hover:scale-105
        ${config.border} border-2 ${config.bg}
        ${status === "locked" ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:glow-cyan'}
      `}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-16 h-16 ${config.bg} rounded-lg flex items-center justify-center border ${config.border}`}>
          <span className="text-4xl">{icon}</span>
        </div>
        <div className={`text-xs uppercase font-bold ${config.text} flex items-center space-x-2`}>
          <div className={`w-2 h-2 ${config.bg.replace('/10', '')} rounded-full animate-pulse`}></div>
          <span>{config.label}</span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-white uppercase mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-4">{description}</p>

      {score !== undefined && (
        <div className="flex items-center justify-between pt-4 border-t border-cyan-500/30">
          <span className="text-xs text-gray-400 uppercase">Mission Score</span>
          <span className={`text-2xl font-black ${config.text}`}>{score}</span>
        </div>
      )}
    </button>
  );
}
