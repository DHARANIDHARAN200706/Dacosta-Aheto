import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import DisplayCards from './ui/DisplayCards';
import './Foundation.css';

const Foundation = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  return (
    <section id="foundation" className="section-wrapper foundation-section" ref={sectionRef}>
      <div className="container">
        <div className="foundation-split">
          <motion.div 
            className="foundation-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle text-left">WHO WE ARE</span>
            <h2 className="section-title text-left">Make a Difference</h2>
            <p className="section-desc max-w-xl text-left">
              It's through mistakes that you actually can grow you get rid of everything that is not essential to make room to get lost. We ensure every contribution maximizes local empowerment and creates a lasting impact.
            </p>
          </motion.div>

          <motion.div 
            className="foundation-cards-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <DisplayCards />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Foundation;
