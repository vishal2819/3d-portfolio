import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

/**
 * MagicCard — spotlight glow + gradient border on hover
 * Ported from magicui.design
 */
export function MagicCard({
  children,
  className,
  gradientSize = 200,
  gradientColor = "#1a1a2e",
  gradientOpacity = 0.6,
  gradientFrom = "#A8FF2E",
  gradientTo = "#38BDF8",
}) {
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 12 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 12 });
  const [mounted, setMounted] = useState(false);
  const ref = useRef(null);

  useEffect(() => setMounted(true), []);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - r.left);
    mouseY.set(e.clientY - r.top);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [mouseX, mouseY, gradientSize]);

  if (!mounted) return <div className={className}>{children}</div>;

  return (
    <div
      ref={ref}
      className={cn("group relative rounded-2xl overflow-hidden", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Spotlight fill */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl"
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

      {/* Gradient border */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          padding: "1px",
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * GlareHover — light sweep on card hover
 */
export function GlareHover({ children, color = "#ffffff", opacity = 0.08, className = "" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  };

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden rounded-2xl", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${pos.x * 100}% ${pos.y * 100}%, ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}, transparent 60%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
