import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Target, Calendar } from "lucide-react";
import "./AnimatedCampaignCard.css";

const variantClasses = {
  pink: "variant-pink",
  yellow: "variant-yellow",
  blue: "variant-blue",
  purple: "variant-purple",
};

export const AnimatedCampaignCard = ({
  imageSrc,
  campaignName,
  campaignTitle,
  goal,
  tags,
  launchDate,
  variant = "purple",
  className = "",
  onClick,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left - width / 2);
    mouseY.set(e.clientY - top - height / 2);
  };

  const onMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rotateX = useTransform(mouseY, [-150, 150], [10, -10]);
  const rotateY = useTransform(mouseX, [-150, 150], [-10, 10]);

  const springConfig = { stiffness: 300, damping: 20, mass: 0.5 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  return (
    <motion.div
      layout
      onClick={onClick}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      className={`campaign-card transform-gpu ${variantClasses[variant]} ${className}`}
      tabIndex={0}
    >
      <div className="campaign-card-content">
        <div className="campaign-image-container">
           <img src={imageSrc} alt={campaignTitle} className="campaign-image" />
           <div className="campaign-badge">
             <Target size={14} />
             <span>{campaignName}</span>
           </div>
        </div>

        <div className="campaign-details">
          <h3 className="campaign-title">{campaignTitle}</h3>
          <p className="campaign-goal">{goal}</p>
        </div>

        <div className="campaign-tags">
          {tags.map((tag, index) => (
            <span key={index} className="campaign-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="campaign-footer">
          <Calendar size={14} />
          <span>{launchDate}</span>
        </div>
      </div>
    </motion.div>
  );
};
