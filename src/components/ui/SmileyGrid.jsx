import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';

export const SmileyGrid = ({ size = 150 }) => {
  const [circleCount, setCircleCount] = useState([]);

  useEffect(() => {
    const updateGrid = () => {
      // Calculate how many circles fit in the container
      // Using a max-width approach for the section instead of full window
      const width = Math.min(window.innerWidth, 1200); 
      const height = 600; // Fixed height for the section grid
      const cols = Math.max(2, Math.floor(width / size));
      const rows = Math.max(2, Math.floor(height / size));
      const totalCircles = cols * rows;
      setCircleCount(Array.from({ length: totalCircles }, (_, index) => index));
    };

    updateGrid();
    window.addEventListener("resize", updateGrid);
    return () => window.removeEventListener("resize", updateGrid);
  }, [size]);

  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      background: "radial-gradient(circle at 65% 15%, #ffffff 1px, #ffbc00 3%, #F59E0B 60%, #ffbc00 100%)",
      duration: 0.25,
      ease: "expo.out"
    });

    const sadSvg = e.currentTarget.querySelector(".face-sad");
    const happySvg = e.currentTarget.querySelector(".face-happy");

    if (sadSvg && happySvg) {
      gsap.to(sadSvg, { opacity: 0, duration: 0.25 });
      gsap.to(happySvg, { opacity: 1, duration: 0.25 });
    }
  };

  const handleMouseMove = (e, circle) => {
    const rect = circle.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const mouseXRel = mouseX - centerX;
    const mouseYRel = mouseY - centerY;
    const xAngle = (mouseXRel / window.innerWidth) * 400;
    const yAngle = (-mouseYRel / window.innerHeight) * 400;

    gsap.to(circle, {
      x: xAngle,
      y: -yAngle,
      z: 10,
      rotateX: xAngle,
      rotateY: yAngle,
      duration: 0.3,
      ease: "power3.out"
    });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      background: "radial-gradient(circle at 65% 15%, #e6e6e6 1px, #dadada 3%, #e4e4e4 60%, #dadada 100%)",
      boxShadow: "inset -25px -15px 40px rgba(0,0,0,.3), -15px 15px 30px #cecece, 15px -15px 30px #ffffff",
      duration: 1,
      ease: "sine.inOut"
    });

    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      z: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 2,
      ease: "elastic.out(1, 0.15)"
    });

    const sadSvg = e.currentTarget.querySelector(".face-sad");
    const happySvg = e.currentTarget.querySelector(".face-happy");

    if (sadSvg && happySvg) {
      gsap.to(sadSvg, { opacity: 1, duration: 0.5 });
      gsap.to(happySvg, { opacity: 0, duration: 0.5 });
    }
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "600px",
        display: "grid",
        justifyContent: "center",
        alignContent: "center",
        gridTemplateColumns: `repeat(auto-fit, minmax(${size}px, 1fr))`,
        gap: "1rem",
        padding: "2rem"
      }}
    >
      {circleCount.map((_, index) => (
        <div
          key={index}
          className="smiley-circle"
          onPointerEnter={handleMouseEnter}
          onPointerLeave={(e) => handleMouseLeave(e)}
          onPointerMove={(e) => handleMouseMove(e, e.currentTarget)}
          style={{
            width: size,
            height: size,
            position: "relative",
            borderRadius: "50%",
            background: "radial-gradient(circle at 65% 15%, white 1px, #dadadae0 3%, #e4e4e4de 60%, #dadadae0 100%)",
            boxShadow: "inset -25px -15px 40px rgba(0,0,0,.3), -15px 15px 30px #cecece, 15px -15px 30px #ffffff",
            margin: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transform: "translate3d(0, 0, 0)",
            overflow: "hidden",
            cursor: "none" // The custom cursor will handle this
          }}
        >
          <svg
            version="1.1"
            width="40%"
            height="40%"
            viewBox="0 0 50 50"
            style={{
              pointerEvents: "none",
              transformOrigin: "center",
              transform: "translate3d(0, 0, 0)"
            }}
          >
            {/* Eyes */}
            <path d="M15,20 A3,3 0 1,1 15,19.9 Z M35,20 A3,3 0 1,1 35,19.9 Z" fill="#000" />
            
            {/* Sad Mouth */}
            <path
              className="face-sad"
              d="M15,35 Q25,25 35,35"
              fill="none"
              stroke="#000"
              strokeWidth="4"
              strokeLinecap="round"
            />
            
            {/* Happy Mouth */}
            <path
              className="face-happy"
              d="M15,30 Q25,45 35,30"
              fill="none"
              stroke="#000"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ opacity: 0 }}
            />
          </svg>
        </div>
      ))}
    </div>
  );
};
