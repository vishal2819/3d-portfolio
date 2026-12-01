"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../lib/cn";

export interface FlickeringGridProps extends React.SVGProps<SVGSVGElement> {
  squareSize?: number;
  gridGap?: number;
  flickerChance?: number;
  color?: string;
  width?: number;
  height?: number;
  className?: string;
  maxOpacity?: number;
}

export const FlickeringGrid = ({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color = "rgba(168, 255, 46, 0.15)",
  width,
  height,
  className,
  maxOpacity = 0.3,
  ...props
}: FlickeringGridProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const id = useId();

  useEffect(() => {
    const updateDimensions = () => {
      if (svgRef.current?.parentElement) {
        const { width, height } = svgRef.current.parentElement.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { width: w, height: h } = dimensions;
  const cols = Math.floor(w / (squareSize + gridGap));
  const rows = Math.floor(h / (squareSize + gridGap));

  const squares = Array.from({ length: Math.min(cols * rows, 200) }, (_, i) => ({
    id: i,
    x: (i % cols) * (squareSize + gridGap),
    y: Math.floor(i / cols) * (squareSize + gridGap),
    delay: Math.random() * 5,
    duration: 2 + Math.random() * 3,
  }));

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className={cn("absolute inset-0 h-full w-full", className)}
      {...props}
    >
      <defs>
        <radialGradient id={`${id}-grad`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity={maxOpacity} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-grad)`} />
      {squares.map((sq) => (
        <rect
          key={sq.id}
          x={sq.x}
          y={sq.y}
          width={squareSize}
          height={squareSize}
          fill={color}
          opacity={0}
        >
          <animate
            attributeName="opacity"
            values={`0;${maxOpacity};0`}
            dur={`${sq.duration}s`}
            begin={`${sq.delay}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
    </svg>
  );
};
