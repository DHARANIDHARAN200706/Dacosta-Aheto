import { Heart, Globe, MessageCircle, Mail, Video } from 'lucide-react';
import { AnimatedButton } from './ui/AnimatedButton';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">Dacosta<span className="text-primary-light">Aheto</span></h2>
            <p className="footer-mission">
              "Together, we can eradicate poverty and help every learner fulfill their career destiny."
            </p>
            <div className="social-links">
              <a href="#" className="social-link"><Globe size={20} /></a>
              <a href="#" className="social-link"><MessageCircle size={20} /></a>
              <a href="#" className="social-link"><Video size={20} /></a>
              <a href="#" className="social-link"><Mail size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#foundation">Foundation</a></li>
                <li><a href="#steam">Programs</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>More</h3>
              <ul>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#donate">Donate</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-newsletter">
            <h3>Subscribe to Newsletter</h3>
            <p>Get updates on our impact and upcoming programs.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" required />
              <AnimatedButton type="submit" variant="outline" className="w-full">
                Subscribe
              </AnimatedButton>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Help Them Educational Foundation. All rights reserved.</p>
          <p className="made-with">Made with <Heart size={14} className="text-red-500" /> for Education</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
