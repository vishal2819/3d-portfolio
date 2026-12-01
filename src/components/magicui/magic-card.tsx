import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { cn } from "../../lib/cn";

interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  gradientSize?: number;
  /** Color of the spotlight fill inside the card */
  gradientColor?: string;
  /** Opacity of the spotlight fill (0–1) */
  gradientOpacity?: number;
  /** Gradient color at the border edge (start) */
  gradientFrom?: string;
  /** Gradient color at the border edge (end) */
  gradientTo?: string;
}

export function MagicCard({
  children,
  className,
  gradientSize = 200,
  gradientColor = "#1a1a2e",
  gradientOpacity = 0.8,
  gradientFrom = "#A8FF2E",
  gradientTo = "#38BDF8",
  ...props
}: MagicCardProps) {
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 12 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 12 });
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [mouseX, mouseY, gradientSize]);

  const borderGradient = useMemo(
    () =>
      `linear-gradient(${
        135 + Math.atan2(mouseY.get() - gradientSize / 2, mouseX.get() - gradientSize / 2) * (180 / Math.PI)
      }deg, ${gradientFrom}, ${gradientTo})`,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mounted, gradientFrom, gradientTo]
  );

  if (!mounted) return <div className={className} {...props}>{children}</div>;

  return (
    <div
      ref={ref}
      className={cn("group relative rounded-2xl", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {/* Animated border glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            linear-gradient(135deg, ${gradientFrom}40, ${gradientTo}40)
          `,
        }}
      />

      {/* Spotlight fill */}
      <motion.div
        className="pointer-events-none absolute inset-px rounded-xl bg-[#0D0D16]"
        style={{
          background: useMotionTemplate`
            radial-gradient(${gradientSize}px circle at ${springX}px ${springY}px,
              ${gradientColor},
              transparent 70%
            )
          `,
          opacity: gradientOpacity,
        }}
      />

      {/* Border ring that lights up on hover */}
      <div
        className="pointer-events-none absolute inset-px rounded-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0"
        style={{
          border: "1px solid transparent",
          backgroundImage: `linear-gradient(to right bottom, ${gradientFrom}80, ${gradientTo}80)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
