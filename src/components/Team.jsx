import React from 'react';
import OrbitCarousel from './ui/OrbitCarousel';

const Team = () => {
  return (
    <section id="team" className="section-wrapper bg-surface-alt">
      <div className="container">
        <div className="section-header text-center mb-8">
          <span className="section-subtitle">Leadership</span>
          <h2 className="section-title">Meet Our Team</h2>
        </div>
        <div className="mt-8">
          <OrbitCarousel />
        </div>
      </div>
    </section>
  );
};

export default Team;
