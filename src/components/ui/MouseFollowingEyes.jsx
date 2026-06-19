import React, { useState, useRef, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import './MouseFollowingEyes.css';

export const MouseFollowingEyes = () => {
  const mousePosRef = useRef({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const eye1Ref = useRef(null);
  const eye2Ref = useRef(null);

  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener("mousemove", handleGlobalMouseMove);
    return () => window.removeEventListener("mousemove", handleGlobalMouseMove);
  }, []);

  // Make the entire container smoothly follow the mouse with a slight lag
  const springConfig = { damping: 20, stiffness: 100 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    let animationFrameId;
    const animateRoam = () => {
      const time = Date.now() / 800; // Animation speed
      // Continuous organic roaming (Lissajous curve)
      const orbitX = Math.cos(time) * 20; 
      const orbitY = Math.sin(time * 1.3) * 15; 
      
      // Center around the cursor + an offset
      mouseX.set(mousePosRef.current.x + 15 + orbitX);
      mouseY.set(mousePosRef.current.y + 15 + orbitY);
      
      animationFrameId = requestAnimationFrame(animateRoam);
    };
    animateRoam();
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="sticky-eyes-container"
      style={{ x: mouseX, y: mouseY }}
    >
      <div className="eyes-wrapper">
        <Eye
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          selfRef={eye1Ref}
          otherRef={eye2Ref}
        />
        <Eye
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          selfRef={eye2Ref}
          otherRef={eye1Ref}
        />
      </div>
    </motion.div>
  );
};

const Eye = ({ mouseX, mouseY, selfRef, otherRef }) => {
  const pupilRef = useRef(null);
  const [center, setCenter] = useState({ x: 0, y: 0 });

  const updateCenter = () => {
    if (!selfRef.current) return;
    const rect = selfRef.current.getBoundingClientRect();
    setCenter({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  useEffect(() => {
    // Continuously update center since the eyes container is drifting
    let animationFrameId;
    const loop = () => {
      updateCenter();
      animationFrameId = requestAnimationFrame(loop);
    };
    loop();
    
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  useEffect(() => {
    const isInside = (ref) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return false;
      return (
        mouseX >= rect.left &&
        mouseX <= rect.right &&
        mouseY >= rect.top &&
        mouseY <= rect.bottom
      );
    };

    if (isInside(selfRef) || isInside(otherRef)) return;

    const dx = mouseX - center.x;
    const dy = mouseY - center.y;
    const angle = Math.atan2(dy, dx);

    const maxMove = 6; // Max pupil offset for smaller eyes
    const pupilX = Math.cos(angle) * maxMove;
    const pupilY = Math.sin(angle) * maxMove;

    if (pupilRef.current) {
      pupilRef.current.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
    }
  }, [mouseX, mouseY, center, selfRef, otherRef]);

  return (
    <div ref={selfRef} className="eye-outer">
      <div ref={pupilRef} className="eye-pupil">
        <div className="eye-catchlight"></div>
      </div>
    </div>
  );
};
