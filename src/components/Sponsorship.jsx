import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Plus } from 'lucide-react';
import { AnimatedButton } from './ui/AnimatedButton';
import './Sponsorship.css';

const campaigns = [
  {
    id: 1,
    title: 'Youth In Action Against',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    img: '/images/hero.png',
    raised: '5,000',
    percent: '100%',
    target: '5,000'
  },
  {
    id: 2,
    title: 'Youth In Action Against',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    img: '/images/steam.png',
    raised: '5,000',
    percent: '100%',
    target: '5,000'
  },
  {
    id: 3,
    title: 'Youth In Action Against',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    img: '/images/sponsor.png',
    raised: '5,000',
    percent: '100%',
    target: '10,000'
  }
];

const Sponsorship = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const cardY = useTransform(scrollYProgress, [0, 1], [150, -50]);

  return (
    <section id="campaigns" className="section-wrapper campaigns-section" ref={sectionRef}>
      <div className="container">
        <motion.div 
          className="section-header text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">WE NEED YOUR HELP</span>
          <h2 className="section-title">Featured Campaigns</h2>
          <p className="section-desc max-w-2xl mx-auto">
            It's through mistakes that you actually can grow you get rid of everything that is not essential to make room to get lost.
          </p>
        </motion.div>

        <div className="campaigns-grid">
          {campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              className="campaign-card"
              style={{ y: cardY }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="campaign-img-wrapper">
                <img src={campaign.img} alt={campaign.title} />
              </div>
              
              <div className="campaign-progress-info">
                <div className="progress-stat">
                  <span className="stat-label">Raised</span>
                  <span className="stat-val">${campaign.raised}</span>
                </div>
                <div className="progress-percent">
                  {campaign.percent}
                </div>
                <div className="progress-stat text-right">
                  <span className="stat-label">Target</span>
                  <span className="stat-val">${campaign.target}</span>
                </div>
              </div>

              <div className="campaign-content">
                <h3 className="campaign-title">{campaign.title}</h3>
                <p className="campaign-desc">{campaign.desc}</p>
              </div>

              <div className="absolute right-4 bottom-4">
                <AnimatedButton variant="gold" className="shadow-lg">
                  Support
                </AnimatedButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsorship;
