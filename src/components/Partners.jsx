import { motion } from 'framer-motion';
import { AnimatedButton } from './ui/AnimatedButton';
import './Partners.css';

const partners = [
  { name: 'TechCorp', logo: 'TC' },
  { name: 'EduFund', logo: 'EF' },
  { name: 'GlobalCare', logo: 'GC' },
  { name: 'SteamOrg', logo: 'SO' },
  { name: 'FutureBuild', logo: 'FB' },
];

const Partners = () => {
  return (
    <section className="section-wrapper partners-section">
      <div className="container">
        <div className="section-header text-center mb-12">
          <span className="section-subtitle">Collaborations</span>
          <h2 className="section-title">Our Partners in Impact</h2>
        </div>

        <div className="partners-slider">
          <div className="partners-track">
            {[...partners, ...partners].map((partner, index) => (
              <div key={index} className="partner-logo">
                <span className="logo-placeholder">{partner.logo}</span>
                <span className="partner-name">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="partner-inquiry glass text-center mt-12">
          <h3>Partner with us to expand our reach</h3>
          <p>We are always looking for organizations and individuals who share our vision.</p>
          <div className="mt-4 flex justify-center">
            <AnimatedButton variant="accent">
              Partner With Us
            </AnimatedButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
