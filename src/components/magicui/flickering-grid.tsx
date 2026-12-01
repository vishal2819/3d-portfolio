import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../lib/cn";

/**
 * FlickeringGrid — SVG dot grid with staggered pulse animation
 * Ported from magicui.design
 */
export function FlickeringGrid({
  squareSize = 4,
  gridGap = 6,
  color = "rgba(168, 255, 46, 0.15)",
  maxOpacity = 0.3,
  className = "",
}) {
  const svgRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    const update = () => {
      if (svgRef.current?.parentElement) {
        const { width, height } = svgRef.current.parentElement.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { width: w, height: h } = dimensions;
  const cols = w > 0 ? Math.floor(w / (squareSize + gridGap)) : 0;
  const rows = h > 0 ? Math.floor(h / (squareSize + gridGap)) : 0;
  const count = Math.min(cols * rows, 300);

  const squares = Array.from({ length: count }, (_, i) => ({
    x: (i % cols) * (squareSize + gridGap),
    y: Math.floor(i / cols) * (squareSize + gridGap),
    delay: Math.random() * 4,
    dur: 2 + Math.random() * 3,
  }));

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className={cn("absolute inset-0 w-full h-full", className)}
    >
      <defs>
        <radialGradient id={`fg-${id}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={color} stopOpacity={maxOpacity} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#fg-${id})`} />
      {squares.map((sq, i) => (
        <rect
          key={i}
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
            dur={`${sq.dur}s`}
            begin={`${sq.delay}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
    </svg>
  );
}
