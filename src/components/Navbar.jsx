import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, Heart, User, BookOpen, Phone, Gift, Moon, Sun } from 'lucide-react';
import './Navbar.css';

const navItems = [
  { id: 'home', icon: <Home size={24} />, label: "Home" },
  { id: 'campaigns', icon: <Heart size={24} />, label: "Campaigns", hideOnMobile: true },
  { id: 'about', icon: <User size={24} />, label: "About" },
  { id: 'steam', icon: <Heart size={24} />, label: "Programs", hideOnMobile: true },
  { id: 'blog', icon: <BookOpen size={24} />, label: "Blog" },
  { id: 'contact', icon: <Phone size={24} />, label: "Contact" },
  { id: 'donate', icon: <Gift size={24} />, label: "Donate", isAccent: true },
];

const Navbar = ({ toggleDarkMode, darkMode }) => {
  const [active, setActive] = useState(0);

  // Sync active state with scroll (simplified version)
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          if (active !== i) setActive(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [active]);

  const handleNavClick = (index, id) => {
    setActive(index);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 50,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Logo Bar */}
      <header className="luma-header pointer-events-none">
        <div className="luma-header-container">
          <div className="logo pointer-events-auto">
            <a href="#home" className="logo-flex" onClick={(e) => { e.preventDefault(); handleNavClick(0, 'home'); }}>
              <div className="logo-icon-placeholder"></div>
              <span className="logo-text">Gain<span className="text-light">Love</span></span>
            </a>
          </div>
        </div>
      </header>

      {/* Futuristic Floating Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
        <div className="luma-bar-container">
          
          {/* Active Indicator Glow */}
          <motion.div
            layoutId="active-indicator"
            className="luma-glow-indicator"
            animate={{
              left: `calc(${active * (100 / navItems.length)}% + ${100 / navItems.length / 2}%)`,
              translateX: "-50%",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />

          {navItems.map((item, index) => {
            const isActive = index === active;
            return (
              <motion.div 
                key={item.id} 
                className={`luma-nav-item group ${item.hideOnMobile ? 'hidden-on-mobile' : ''}`}
              >
                {/* Button */}
                <motion.button
                  onClick={() => handleNavClick(index, item.id)}
                  whileHover={{ scale: 1.2 }}
                  animate={{ scale: isActive ? 1.4 : 1 }}
                  className={`luma-btn ${isActive ? 'active' : ''} ${item.isAccent ? 'accent' : ''}`}
                >
                  {item.icon}
                </motion.button>

                {/* Tooltip */}
                <span className="luma-tooltip">
                  {item.label}
                </span>
              </motion.div>
            );
          })}

          <div className="w-px h-8 bg-gray-300/30 mx-2"></div>
          
          <motion.button
            whileHover={{ scale: 1.2 }}
            onClick={toggleDarkMode}
            className="luma-btn theme-toggle"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </motion.button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
