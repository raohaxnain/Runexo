"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

const transition = {
  bounce: 0.2,
  delay: 0,
  duration: 0.4,
  type: "spring",
};

const defaultRadius = 12;

function radiusForCorner(value, index) {
  if (typeof value === "number") return `${Math.max(0, value)}px`;
  if (typeof value === "string") {
    const parts = value.split(" ");
    return parts[index] || parts[index - 2] || parts[0];
  }
  return `${defaultRadius}px`;
}

export default function GlowBackground({
  width = 1076,
  height = 605,
  radius = "12px",
  className = "",
  style = {},
}) {
  const baseStyle = {
    width,
    height,
    position: "relative",
    borderRadius: radius,
    ...style,
  };

  const commonLayerStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    mixBlendMode: "screen",
  };

  return (
    <motion.div
      className={clsx("glow-container", className)}
      style={baseStyle}
      transition={transition}
      initial={false}
      animate={{ opacity: 1 }}
    >
      <div className="w-[1240px] bg-[url(/images/hero-img-dots.png)] mask-alpha absolute md:h-[480px] h-full opacity-15 -translate-y-32 -translate-x-6 -z-[1] bg-dot-style-2"></div>

      <motion.div
        className="glow-layer glow-layer-1"
        style={{
          ...commonLayerStyle,
          filter: "blur(64px)",
          background:
            "conic-gradient(from 0deg at 50% 50%, rgb(133,184,255) 36deg, rgb(148,221,255) 54deg, transparent 90deg, transparent 270deg, rgb(147,189,253) 307deg, white 324deg, rgb(133,184,255) 360deg)",
          borderRadius: radiusForCorner(radius, 0),
          opacity: 0.5,
        }}
      />

      <motion.div
        className="glow-layer glow-layer-2"
        style={{
          ...commonLayerStyle,
          filter: "blur(32px)",
          background:
            "conic-gradient(from 0deg at 50% 50%, rgb(133,184,255) 36deg, rgb(148,221,255) 54deg, transparent 90deg, transparent 270deg, rgb(58,119,247) 307deg, white 324deg, rgb(133,184,255) 360deg)",
          borderRadius: radiusForCorner(radius, 1),
          opacity: 0.75,
        }}
      />

      <motion.div
        className="glow-layer glow-layer-3"
        style={{
          ...commonLayerStyle,
          filter: "blur(8px)",
          background:
            "conic-gradient(from 0deg at 50% 50%, rgb(133,184,255) 36deg, rgb(238,247,255) 54deg, transparent 90deg, transparent 270deg, rgb(50,95,236) 307deg, white 324deg, rgb(133,184,255) 360deg)",
          borderRadius: radiusForCorner(radius, 2),
        }}
      />

      <motion.div
        className="glow-layer glow-layer-4"
        style={{
          ...commonLayerStyle,
          filter: "blur(2px)",
          background:
            "conic-gradient(from 0deg at 50% 50%, white 36deg, white 54deg, transparent 90deg, transparent 270deg, white 324deg, white 360deg)",
          borderRadius: radiusForCorner(radius, 3),
        }}
      />
    </motion.div>
  );
}
