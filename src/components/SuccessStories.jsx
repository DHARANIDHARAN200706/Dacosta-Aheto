import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import './SuccessStories.css';

const testimonials = [
  {
    name: 'Samuel O.',
    role: 'Student Beneficiary',
    quote: 'Through the STEAM program, I discovered my passion for robotics. The foundation provided me with the tools and mentorship I needed. Now, I am studying Engineering at the university.',
    img: '/images/sponsor.png'
  },
  {
    name: 'Mrs. Adewale',
    role: 'Parent',
    quote: 'Dacosta Aheto and his team changed my son\'s life. We couldn\'t afford his school fees, but the sponsorship program kept him in school. Today, he is top of his class.',
    img: '/images/about.png'
  },
  {
    name: 'Mr. John D.',
    role: 'Community Leader',
    quote: 'The impact of HTEF in our community is visible. They are not just giving supplies; they are building future leaders with strong moral values through their discipleship program.',
    img: '/images/hero.png'
  }
];

const SuccessStories = () => {
  return (
    <section id="stories" className="section-wrapper">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">Success Stories</h2>
          <p className="section-desc">
            Hear from the students, parents, and community members whose lives have been transformed by our programs.
          </p>
        </div>

        <div className="stories-grid">
          {testimonials.map((story, index) => (
            <motion.div
              key={index}
              className="story-card glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="quote-icon">
                <Quote size={24} />
              </div>
              <p className="story-quote">"{story.quote}"</p>
              <div className="story-author">
                <img src={story.img} alt={story.name} className="author-img" />
                <div className="author-info">
                  <h4>{story.name}</h4>
                  <span>{story.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
