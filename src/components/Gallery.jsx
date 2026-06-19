import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import './Gallery.css';

const categories = ['All', 'School Activities', 'STEAM Projects', 'Sponsorship Programs', 'Community Outreach', 'Mentorship Sessions'];

const galleryImages = [
  { id: 1, src: '/images/hero.png', category: 'School Activities', alt: 'Students in class' },
  { id: 2, src: '/images/steam.png', category: 'STEAM Projects', alt: 'Robotics class' },
  { id: 3, src: '/images/sponsor.png', category: 'Sponsorship Programs', alt: 'Sponsored student' },
  { id: 4, src: '/images/about.png', category: 'Mentorship Sessions', alt: 'Mentorship session' },
  { id: 5, src: '/images/hero.png', category: 'Community Outreach', alt: 'Community event' },
  { id: 6, src: '/images/steam.png', category: 'STEAM Projects', alt: 'Science experiment' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <section id="gallery" className="section-wrapper gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Our Visuals</span>
          <h2 className="section-title">Photo & Video Gallery</h2>
          <p className="section-desc">
            Explore moments of joy, learning, and transformation captured across our various programs and initiatives.
          </p>
        </div>

        <div className="gallery-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence>
            {filteredImages.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="gallery-item"
                onClick={() => setSelectedImage(item)}
              >
                <img src={item.src} alt={item.alt} />
                <div className="gallery-overlay">
                  <Maximize2 size={24} className="text-white" />
                  <span className="gallery-category">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setSelectedImage(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="lightbox-caption">{selectedImage.alt} - {selectedImage.category}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
