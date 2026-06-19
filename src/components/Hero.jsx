import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart } from 'lucide-react';
import { AnimatedButton } from './ui/AnimatedButton';
import InkReveal from './ui/InkReveal';
import './Hero.css';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yDotsBlue = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yDotsGreen = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yDotsOrange = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Premium text reveal animation variants
  const textContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const textItem = {
    hidden: { opacity: 0, y: 50, rotateX: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section id="home" className="hero" ref={containerRef}>
      {/* Background Void Animation Decoration */}
      <div className="hero-decorations">
        {/* Background decorations removed */}
      </div>
      
      <div className="container hero-container">
        <motion.div style={{ opacity: opacityText }} className="hero-content">
          <motion.div 
            variants={textContainer}
            initial="hidden"
            animate="visible"
          >
            <h1 className="hero-title">
              <motion.span variants={textItem} style={{ display: 'block' }}>Justice</motion.span>
              <motion.span variants={textItem} style={{ display: 'block' }}>begins where</motion.span>
              <motion.span variants={textItem} style={{ display: 'block' }}>inequality</motion.span>
              <motion.span variants={textItem} style={{ display: 'block' }}>ends</motion.span>
            </h1>
            <motion.p variants={textItem} className="hero-subtitle">
              We're building a world where everyone has the power to shape their lives.
            </motion.p>
            
            <motion.div variants={textItem} className="hero-actions">
              <AnimatedButton href="#donate" className="mt-4">
                DONATE
              </AnimatedButton>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-image-container"
          style={{ y: yImage, scale: scaleImage }}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <div className="hero-image-mask relative">
            <img src="/images/hero.png" alt="Smiling children" className="hero-img" />
            <InkReveal maskColor={[249, 250, 251]} brushSize={80} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
