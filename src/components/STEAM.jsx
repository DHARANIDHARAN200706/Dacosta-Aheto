import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Animated3DCard } from './ui/Animated3DCard';
import { AnimatedButton } from './ui/AnimatedButton';
import './STEAM.css';

const images = [
  { id: 1, src: '/images/hero.png', alt: 'Student 1' },
  { id: 2, src: '/images/steam.png', alt: 'Student 2' },
  { id: 3, src: '/images/about.png', alt: 'Student 3' },
  { id: 4, src: '/images/sponsor.png', alt: 'Student 4' },
  { id: 5, src: '/images/hero.png', alt: 'Student 5' },
  { id: 6, src: '/images/steam.png', alt: 'Student 6' },
  { id: 7, src: '/images/about.png', alt: 'Student 7' },
];

const STEAM = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax speeds for the curved effect (outer moves faster)
  const yOuter = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const yMidOuter = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const yMid = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [0, 0]);

  return (
    <section id="steam" className="section-wrapper steam-parallax-section" ref={containerRef}>
      <div className="container">
        
        {/* Top Content matched to UI */}
        <div className="steam-header text-center">
          <h2 className="steam-main-title">
            <span className="font-serif italic font-normal">Empower Your Mind,</span><br />
            Supercharge Your Future
          </h2>
          <p className="steam-subtitle">
            All-in-one programs to learn, innovate, and create — faster and smarter.
          </p>
          <div className="mt-6 flex justify-center w-full">
            <AnimatedButton>
              Explore
            </AnimatedButton>
          </div>
        </div>

        {/* Curved Parallax Gallery */}
        <div className="curved-gallery-wrapper">
          <div className="curved-gallery">
            {/* Left Outer */}
            <motion.div className="gallery-col col-outer" style={{ y: yOuter }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[0].src} alt={images[0].alt} />
              </Animated3DCard>
            </motion.div>
            
            {/* Left Mid-Outer */}
            <motion.div className="gallery-col col-mid-outer" style={{ y: yMidOuter }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[1].src} alt={images[1].alt} />
              </Animated3DCard>
            </motion.div>
            
            {/* Left Mid */}
            <motion.div className="gallery-col col-mid" style={{ y: yMid }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[2].src} alt={images[2].alt} />
              </Animated3DCard>
            </motion.div>
            
            {/* Center */}
            <motion.div className="gallery-col col-center" style={{ y: yCenter }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[3].src} alt={images[3].alt} />
              </Animated3DCard>
            </motion.div>
            
            {/* Right Mid */}
            <motion.div className="gallery-col col-mid" style={{ y: yMid }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[4].src} alt={images[4].alt} />
              </Animated3DCard>
            </motion.div>
            
            {/* Right Mid-Outer */}
            <motion.div className="gallery-col col-mid-outer" style={{ y: yMidOuter }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[5].src} alt={images[5].alt} />
              </Animated3DCard>
            </motion.div>
            
            {/* Right Outer */}
            <motion.div className="gallery-col col-outer" style={{ y: yOuter }}>
              <Animated3DCard isImageContainer={true}>
                <img src={images[6].src} alt={images[6].alt} />
              </Animated3DCard>
            </motion.div>
          </div>
          
          {/* Fade overlays for edges */}
          <div className="fade-overlay left"></div>
          <div className="fade-overlay right"></div>
        </div>

        {/* Bottom Features */}
        <div className="steam-features">
          <Animated3DCard className="feature-item" disabled={false}>
            <h4>Robotics & Coding</h4>
            <p>Communicate seamlessly and keep everyone in sync with built-in programming, block sharing, and live updates.</p>
          </Animated3DCard>
          <Animated3DCard className="feature-item" disabled={false}>
            <h4>Science & Engineering</h4>
            <p>Assign tasks, set deadlines, and visualize progress with boards, lists, and timelines tailored to your team's style.</p>
          </Animated3DCard>
          <Animated3DCard className="feature-item" disabled={false}>
            <h4>Creative Arts & Math</h4>
            <p>Make smarter decisions with analytics that show productivity trends, bottlenecks, and team workload balance.</p>
          </Animated3DCard>
        </div>

      </div>
    </section>
  );
};

export default STEAM;
