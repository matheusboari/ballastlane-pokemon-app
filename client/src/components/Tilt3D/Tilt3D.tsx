import React from "react";
import { use3DTilt } from "../../hooks/use3DTilt";

interface Tilt3DProps {
  children: React.ReactNode;
  maxTilt?: number;
  scale?: number;
  speed?: number;
  perspective?: number;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Tilt3D: React.FC<Tilt3DProps> = ({
  children,
  maxTilt = 15,
  scale = 1.04,
  speed = 200,
  perspective = 500,
  disabled = false,
  className = "",
  style,
}) => {
  const tiltRef = use3DTilt({
    maxTilt: disabled ? 0 : maxTilt,
    scale: disabled ? 1 : scale,
    speed,
    perspective,
  });

  return (
    <div
      ref={tiltRef}
      className={`${
        disabled ? "cursor-default" : "cursor-pointer"
      } ${className}`}
      style={{
        transformOrigin: "center",
        transformStyle: "preserve-3d",
        transition: `transform ${speed}ms ease-out`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
