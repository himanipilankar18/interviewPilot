"use client";

interface RadarChartProps {
  data: {
    label: string;
    value: number; // 0-100
  }[];
  size?: number;
}

export function RadarChart({ data, size = 200 }: RadarChartProps) {
  const center = size / 2;
  const radius = size / 2 - 30;
  const angleStep = (2 * Math.PI) / data.length;

  // Calculate points for the data polygon
  const dataPoints = data.map((item, index) => {
    const angle = angleStep * index - Math.PI / 2;
    const distance = (item.value / 100) * radius;
    return {
      x: center + distance * Math.cos(angle),
      y: center + distance * Math.sin(angle),
      label: item.label,
      value: item.value
    };
  });

  const dataPolygon = dataPoints.map(p => `${p.x},${p.y}`).join(' ');

  // Grid circles
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  return (
    <svg width={size} height={size} className="relative">
      {/* Grid Circles */}
      {gridLevels.map((level, i) => (
        <circle
          key={i}
          cx={center}
          cy={center}
          r={radius * level}
          fill="none"
          stroke="rgba(6, 182, 212, 0.2)"
          strokeWidth="1"
        />
      ))}

      {/* Axis Lines */}
      {data.map((_, index) => {
        const angle = angleStep * index - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        return (
          <line
            key={index}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            stroke="rgba(6, 182, 212, 0.3)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data Polygon */}
      <polygon
        points={dataPolygon}
        fill="rgba(6, 182, 212, 0.2)"
        stroke="#06b6d4"
        strokeWidth="2"
        style={{
          filter: "drop-shadow(0 0 8px rgba(6, 182, 212, 0.8))"
        }}
      />

      {/* Data Points */}
      {dataPoints.map((point, index) => (
        <g key={index}>
          <circle
            cx={point.x}
            cy={point.y}
            r="4"
            fill="#06b6d4"
            className="glow-cyan"
          />
        </g>
      ))}

      {/* Labels */}
      {data.map((item, index) => {
        const angle = angleStep * index - Math.PI / 2;
        const labelRadius = radius + 20;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        
        return (
          <text
            key={index}
            x={x}
            y={y}
            textAnchor="middle"
            className="text-[10px] fill-cyan-400 font-medium uppercase"
            style={{ dominantBaseline: 'middle' }}
          >
            {item.label}
          </text>
        );
      })}
    </svg>
  );
}
