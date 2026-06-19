import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { AnimatedButton } from './ui/AnimatedButton';
import { SocialCard } from './ui/SocialCard';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section-wrapper bg-surface">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-desc">
            Have questions about our programs, sponsorship, or how you can help? Reach out to us.
          </p>
        </div>

        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-card glass">
              <div className="contact-icon"><Mail size={24} /></div>
              <div>
                <h4>Email</h4>
                <p>info@htefoundation.org</p>
              </div>
            </div>
            
            <div className="contact-card glass">
              <div className="contact-icon"><Phone size={24} /></div>
              <div>
                <h4>Phone</h4>
                <p>+233 55 123 4567</p>
              </div>
            </div>
            
            <div className="contact-card glass">
              <div className="contact-icon"><MapPin size={24} /></div>
              <div>
                <h4>Location</h4>
                <p>Accra, Ghana</p>
              </div>
            </div>

            <div className="contact-actions mt-8">
              <SocialCard title="Connect With Us" className="w-full" />
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper glass"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Your Name" required />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="your@email.com" required />
              </div>
              
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input type="text" className="form-control" placeholder="How can we help?" required />
              </div>
              
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-control" placeholder="Your message here..." required></textarea>
              </div>
              
              <div className="mt-6 flex">
                <AnimatedButton type="submit" variant="primary" className="w-full">
                  Send Message
                </AnimatedButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
