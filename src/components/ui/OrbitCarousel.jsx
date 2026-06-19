import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatedButton } from "./AnimatedButton";
import "./OrbitCarousel.css";

const team = [
  {
    id: 1,
    name: "Dacosta Aheto",
    role: "Founder & Visionary",
    email: "dacosta@htef.org",
    profile: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=300&q=80",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Director of Education",
    email: "sarah@htef.org",
    profile: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "STEAM Coordinator",
    email: "michael@htef.org",
    profile: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    role: "Community Outreach",
    email: "elena@htef.org",
    profile: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
  },
  {
    id: 5,
    name: "David Osei",
    role: "Operations Manager",
    email: "david@htef.org",
    profile: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    id: 6,
    name: "Grace Mensah",
    role: "Youth Mentor",
    email: "grace@htef.org",
    profile: "https://images.unsplash.com/photo-1531123897727-8f129e1b4497?w=300&q=80",
  },
  {
    id: 7,
    name: "James Wilson",
    role: "Partnerships Lead",
    email: "james@htef.org",
    profile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
  {
    id: 8,
    name: "Anita Appiah",
    role: "Volunteer Coordinator",
    email: "anita@htef.org",
    profile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80",
  },
];

const safeImage = (e) => {
  e.target.src = "https://placehold.co/100x100/E0E7FF/4338CA?text=Error";
};

const useResponsive = () => {
  const [screenSize, setScreenSize] = useState('lg');
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 480) setScreenSize('xs');
      else if (width < 640) setScreenSize('sm');
      else if (width < 768) setScreenSize('md');
      else setScreenSize('lg');
    };
    
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);
  
  return screenSize;
};

export default function OrbitCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const screenSize = useResponsive();

  const getResponsiveValues = () => {
    switch (screenSize) {
      case 'xs':
        return { containerRadius: 100, profileSize: 45, cardClass: 'oc-card-xs', avatarClass: 'oc-avatar-xs' };
      case 'sm':
        return { containerRadius: 120, profileSize: 55, cardClass: 'oc-card-sm', avatarClass: 'oc-avatar-sm' };
      case 'md':
        return { containerRadius: 150, profileSize: 65, cardClass: 'oc-card-md', avatarClass: 'oc-avatar-md' };
      default:
        return { containerRadius: 200, profileSize: 80, cardClass: 'oc-card-lg', avatarClass: 'oc-avatar-lg' };
    }
  };

  const { containerRadius, profileSize, cardClass, avatarClass } = getResponsiveValues();
  const containerSize = containerRadius * 2 + 100;

  const getRotation = useCallback((index) => (index - activeIndex) * (360 / team.length), [activeIndex]);

  const next = () => setActiveIndex((i) => (i + 1) % team.length);
  const prev = () => setActiveIndex((i) => (i - 1 + team.length) % team.length);

  const handleProfileClick = useCallback((index) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  }, [activeIndex]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') prev();
      else if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovering]);

  return (
    <div 
      className="oc-container"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="oc-orbit-wrapper" style={{ width: containerSize, height: containerSize }}>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={team[activeIndex].id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`oc-center-card ${cardClass}`}
          >
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              src={team[activeIndex].profile}
              alt={team[activeIndex].name}
              onError={safeImage}
              className={`oc-avatar ${avatarClass}`}
            />
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <h2 className="oc-name">{team[activeIndex].name}</h2>
              <div className="oc-role">
                <Briefcase size={12} className="oc-icon" /> 
                <span>{team[activeIndex].role}</span>
              </div>
              <div className="oc-email">
                <Mail size={12} className="oc-icon" /> 
                <span>{team[activeIndex].email}</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="oc-actions"
            >
              <button onClick={prev} className="oc-nav-btn"><ChevronLeft size={14} /></button>
              <AnimatedButton variant="accent" className="oc-connect-btn">Connect</AnimatedButton>
              <button onClick={next} className="oc-nav-btn"><ChevronRight size={14} /></button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {team.map((p, i) => {
          const rotation = getRotation(i);
          const isActive = i === activeIndex;
          
          return (
            <motion.div
              key={p.id}
              animate={{
                transform: `rotate(${rotation}deg) translateY(-${containerRadius}px)`,
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
                delay: isActive ? 0 : Math.abs(i - activeIndex) * 0.05
              }}
              className="oc-orbit-item"
              style={{
                width: profileSize,
                height: profileSize,
                top: `calc(50% - ${profileSize / 2}px)`,
                left: `calc(50% - ${profileSize / 2}px)`,
                zIndex: isActive ? 20 : 10,
              }}
            >
              <motion.div
                animate={{ rotate: -rotation }}
                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                style={{ width: '100%', height: '100%' }}
              >
                <motion.img
                  src={p.profile}
                  alt={p.name}
                  onError={safeImage}
                  onClick={() => handleProfileClick(i)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className={`oc-orbit-img ${isActive ? 'active' : ''}`}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="oc-progress">
        {team.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`oc-dot ${index === activeIndex ? 'active' : ''}`}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
}
