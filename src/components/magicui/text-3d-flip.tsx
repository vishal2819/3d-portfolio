import { cn } from "../../lib/cn";

export interface Text3DFlipProps {
  text: string;
  flipDirection?: "top" | "right" | "bottom" | "left";
  rotateSpeed?: "slow" | "medium" | "fast";
  className?: string;
  textClassName?: string;
  frontClassName?: string;
  backClassName?: string;
}

const ROTATION_MAP = {
  top: "rotateX(90deg)",
  right: "rotateY(90deg)",
  bottom: "rotateX(-90deg)",
  left: "rotateY(-90deg)",
} as const;

const FRONT_TRANSFORMS = {
  top: "translateZ(0.5lh)",
  right: "rotateY(-90deg) translateX(50%) rotateY(90deg)",
  bottom: "translateZ(0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
} as const;

const BACK_TRANSFORMS = {
  top: "rotateX(-90deg) translateZ(0.5lh)",
  right:
    "rotateY(90deg) translateX(50%) rotateY(-90deg) translateX(-50%) rotateY(-90deg) translateX(50%)",
  bottom: "rotateX(90deg) translateZ(0.5lh)",
  left:
    "rotateY(90deg) translateX(50%) rotateY(-90deg) translateX(50%) rotateY(-90deg) translateX(50%)",
} as const;

const SPAN_TRANSFORMS = {
  top: "translateZ(-0.5lh)",
  right: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
  bottom: "translateZ(-0.5lh)",
  left: "rotateY(90deg) translateX(50%) rotateY(-90deg)",
} as const;

const DURATION_MAP = {
  slow: "0.6s",
  medium: "0.4s",
  fast: "0.25s",
};

export function Text3DFlip({
  text,
  flipDirection = "right",
  rotateSpeed = "medium",
  className,
  textClassName = "text-paper",
  frontClassName,
  backClassName = "text-accent",
}: Text3DFlipProps) {
  const words = text.split(" ");

  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-baseline [perspective:800px]",
        className
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-flex [transform-style:preserve-3d] mr-[0.25em]">
          {Array.from(word).map((char, ci) => (
            <span
              key={ci}
              className="inline-block [transform-style:preserve-3d]"
              style={{ transform: SPAN_TRANSFORMS[flipDirection] }}
            >
              {/* Front face */}
              <span
                className={cn("block [backface-visibility:hidden]", textClassName, frontClassName)}
                style={{ transform: FRONT_TRANSFORMS[flipDirection] }}
              >
                {char}
              </span>
              {/* Back face — hidden by default, revealed on hover */}
              <span
                className={cn(
                  "absolute top-0 left-0 block [backface-visibility:hidden]",
                  backClassName
                )}
                style={{
                  transform: BACK_TRANSFORMS[flipDirection],
                  transition: `transform ${DURATION_MAP[rotateSpeed]} cubic-bezier(0.4, 0, 0.2, 1)`,
                }}
                data-back="true"
              >
                {char}
              </span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
