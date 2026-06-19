import React, { useRef, useEffect, useState } from "react";

export function VoidAnimation({
  voidBallsAmount = 0,
  voidBallsColor = "#F59E0B", // Accent Gold
  plasmaBallsColor = "#F59E0B",
  plasmaBallsStroke = "#F59E0B",
  gooeyCircleSize = 30,
  blendMode = "normal", // difference might be too harsh on white background
  className = "",
}) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [voidBalls, setVoidBalls] = useState([]);
  const [plasmaBalls, setPlasmaBalls] = useState([]);
  const lastUserGesture = useRef(0);
  const animationFrame = useRef(null);

  // Track container size
  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateSize = () => {
      setDimensions({
        width: containerRef.current.offsetWidth,
        height: containerRef.current.offsetHeight
      });
    };
    
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const { width, height } = dimensions;

  // Initialize void balls
  useEffect(() => {
    if (width === 0 || height === 0 || voidBallsAmount === 0) return;
    
    const voidBallsMaxRadius = Math.sqrt((width * height) / Math.PI) / 3;
    const balls = Array.from({ length: voidBallsAmount }, () => ({
      r: Math.max(Math.min(voidBallsMaxRadius * Math.random() * 2, voidBallsMaxRadius), voidBallsMaxRadius / 1.5),
      cx: Math.random() * width,
      cy: Math.random() * height,
      fill: "url(#void-ball-inner)",
      stroke: voidBallsColor,
      strokeWidth: 10,
      strokeDashArray: voidBallsMaxRadius / 10,
    }));
    setVoidBalls(balls);
  }, [width, height, voidBallsAmount, voidBallsColor]);

  // Add plasma ball
  const addPlasmaBall = (x, y) => {
    const id = Math.random().toString(36).substr(2, 9);
    const spreadFactor = 12;
    const targetX = x + (Math.random() - 0.5) * gooeyCircleSize * spreadFactor;
    const targetY = y + (Math.random() - 0.5) * gooeyCircleSize * spreadFactor;

    const newBall = {
      id,
      x,
      y,
      targetX,
      targetY,
      scale: 1,
      opacity: 1,
    };

    setPlasmaBalls((prev) => [...prev, newBall]);

    const startTime = Date.now();
    const duration = 2000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (progress >= 1) {
        setPlasmaBalls((prev) => prev.filter((ball) => ball.id !== id));
        return;
      }

      setPlasmaBalls((prev) =>
        prev.map((ball) =>
          ball.id === id
            ? {
                ...ball,
                x: ball.x + (targetX - ball.x) * progress * 0.1, // Smooth easing
                y: ball.y + (targetY - ball.y) * progress * 0.1,
                scale: 1 - progress,
                opacity: 1 - progress,
              }
            : ball
        )
      );

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  // Handle mouse/touch events
  const handleInteraction = (event) => {
    let clientX, clientY;

    if (event.touches) {
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }

    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      addPlasmaBall(x, y);

      voidBalls.forEach((voidBall) => {
        addPlasmaBall(voidBall.cx, voidBall.cy);
      });
    }

    lastUserGesture.current = Date.now();
  };

  // Auto-render animation
  useEffect(() => {
    if (width === 0 || height === 0) return;

    const autoRender = () => {
      if (Date.now() - lastUserGesture.current > 500) {
        const time = Date.now() * 0.0001;
        const noiseX = (Math.sin(time * 2) + 1) / 2;
        const noiseY = (Math.cos(time * 3) + 1) / 2;
        const x = noiseX * width;
        const y = noiseY * height;

        addPlasmaBall(x, y);

        voidBalls.forEach((voidBall) => {
          addPlasmaBall(voidBall.cx, voidBall.cy);
        });
      }

      animationFrame.current = requestAnimationFrame(autoRender);
    };

    animationFrame.current = requestAnimationFrame(autoRender);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [width, height, voidBalls]);

  if (width === 0) {
    return <div ref={containerRef} style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }} className={className} />;
  }

  return (
    <div ref={containerRef} className={`overflow-hidden absolute inset-0 ${className}`} style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
      <style>
        {`
          @keyframes strokeDashoffset {
            from { stroke-dashoffset: 0px }
            to { stroke-dashoffset: 10000px }
          }
          @keyframes strokeWidth {
            from { stroke-width: 10px }
            to { stroke-width: 25px }
          }
          .void-animation-svg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: auto; /* Allow interaction */
            z-index: 0;
          }
        `}
      </style>
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="void-animation-svg"
        style={{ filter: "url(#gooey-filter)", cursor: "crosshair" }}
        onMouseMove={handleInteraction}
        onClick={handleInteraction}
        onTouchMove={handleInteraction}
      >
        <defs>
          <radialGradient id="void-ball-inner">
            <stop offset="50%" stopColor="transparent" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>

          <filter id="gooey-filter">
            <feGaussianBlur in="SourceGraphic" colorInterpolationFilters="sRGB" stdDeviation="15" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 50 -16"
              result="gooey"
            />
            <feTurbulence baseFrequency="0.03" numOctaves="1" />
            <feDisplacementMap in="blur" scale="30" xChannelSelector="B" yChannelSelector="G" />
            <feBlend in="gooey" mode={blendMode} />
          </filter>
        </defs>

        {/* Void Balls */}
        {voidBalls.map((ball, index) => (
          <circle
            key={index}
            r={ball.r}
            cx={ball.cx}
            cy={ball.cy}
            fill={ball.fill}
            stroke={ball.stroke}
            strokeWidth={ball.strokeWidth}
            strokeDasharray={ball.strokeDashArray}
            strokeLinecap="round"
            style={{
              animation: "strokeDashoffset 100s linear infinite, strokeWidth 1s linear infinite alternate",
            }}
          />
        ))}

        {/* Plasma Balls */}
        {plasmaBalls.map((ball) => (
          <circle
            key={ball.id}
            r={gooeyCircleSize}
            cx={ball.x}
            cy={ball.y}
            fill={plasmaBallsColor}
            stroke={plasmaBallsStroke}
            strokeWidth={gooeyCircleSize / 3}
            opacity={ball.opacity}
            transform={`scale(${ball.scale})`}
            style={{ transformOrigin: `${ball.x}px ${ball.y}px` }}
          />
        ))}
      </svg>
    </div>
  );
}
