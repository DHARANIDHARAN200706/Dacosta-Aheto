import { motion } from 'framer-motion';
import { SmileyGrid } from './ui/SmileyGrid';
import './Impact.css';

const Impact = () => {
  return (
    <section id="impact" className="section-wrapper impact-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">OUR IMPACT</span>
          <h2 className="section-title">Turn Despair Into Hope</h2>
          <p className="section-desc max-w-2xl mx-auto">
            Hover over the faces below. With your support, we can transform the lives of countless learners, replacing hardship with opportunity and joy.
          </p>
        </div>

        <motion.div 
          className="impact-interactive-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SmileyGrid size={120} />
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
