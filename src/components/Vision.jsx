import React from 'react';
import ScrollMorphGallery from './ui/ScrollMorphGallery';

const Vision = () => {
  return (
    <section id="vision" className="section-wrapper">
      <div className="container">
        <div className="section-header text-center mb-8">
          <span className="section-subtitle">Our Vision</span>
          <h2 className="section-title">The Future We're Building</h2>
        </div>
        <ScrollMorphGallery />
      </div>
    </section>
  );
};

export default Vision;
