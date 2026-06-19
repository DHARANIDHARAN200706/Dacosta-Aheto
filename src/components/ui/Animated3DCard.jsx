import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import './Animated3DCard.css';

export const Animated3DCard = ({
  children,
  className = "",
  disabled = false,
  isImageContainer = false
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = useCallback((e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({
      x: (x / rect.width - 0.5) * 25,
      y: (y / rect.height - 0.5) * -25,
    });
  }, [disabled]);

  const handleEnter = useCallback(() => {
    if (disabled) return;
    setHovered(true);
  }, [disabled]);

  const handleLeave = useCallback(() => {
    if (disabled) return;
    setHovered(false);
    setMousePos({ x: 0, y: 0 });
  }, [disabled]);

  return (
    <motion.div
      className={`animated-3d-card ${className} ${isImageContainer ? 'img-card' : ''}`}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: disabled ? 0 : mousePos.y,
        rotateY: disabled ? 0 : mousePos.x,
        z: disabled ? 0 : hovered ? 30 : 0,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 35, mass: 0.8 }}
      style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
    >
      <motion.div
        className={isImageContainer ? "card-image-layer" : "card-content-layer"}
        style={{ transform: "translateZ(20px)" }}
      >
        {children}
      </motion.div>

      {/* Glare/Lighting effect */}
      <motion.div
        className="card-glare"
        animate={{
          background: hovered
            ? `linear-gradient(${mousePos.x + 135}deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)`
            : "transparent",
        }}
        transition={{ duration: 0.3 }}
        style={{ transform: "translateZ(25px)" }}
      />
    </motion.div>
  );
};
