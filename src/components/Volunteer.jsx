import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { User, HeartHandshake } from 'lucide-react';
import './Volunteer.css';

const Volunteer = () => {
  const mapRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: mapRef,
    offset: ["start end", "end start"]
  });

  const mapScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.1]);
  const mapOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section id="volunteer" className="section-wrapper volunteer-section">
      <div className="container">
        <div className="volunteer-grid">
          <motion.div 
            className="volunteer-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title text-left">Volunteer Positions<br />Available</h2>
            
            <div className="volunteer-stats mt-8">
              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-icon-wrapper">
                  <User size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="stat-value">4.89M</h3>
                  <p className="stat-label">Total Volunteers</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="stat-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-icon-wrapper">
                  <HeartHandshake size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="stat-value">68K</h3>
                  <p className="stat-label">Active Projects</p>
                </div>
              </motion.div>
            </div>
            
            <button className="btn btn-primary mt-8 hover-scale">JOIN US NOW</button>
          </motion.div>

          <div className="volunteer-map-wrapper" ref={mapRef}>
            <motion.div 
              className="map-placeholder"
              style={{ scale: mapScale, opacity: mapOpacity }}
            >
              <div className="map-blob"></div>
              {/* Map dots with stagger delays */}
              <motion.div className="map-dot" style={{ top: '30%', left: '20%' }} initial={{scale:0}} whileInView={{scale:1}} transition={{delay:0.2}}></motion.div>
              <motion.div className="map-dot" style={{ top: '50%', left: '50%' }} initial={{scale:0}} whileInView={{scale:1}} transition={{delay:0.4}}></motion.div>
              <motion.div className="map-dot" style={{ top: '70%', left: '80%' }} initial={{scale:0}} whileInView={{scale:1}} transition={{delay:0.6}}></motion.div>
              <motion.div className="map-dot" style={{ top: '20%', left: '70%' }} initial={{scale:0}} whileInView={{scale:1}} transition={{delay:0.8}}></motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;
