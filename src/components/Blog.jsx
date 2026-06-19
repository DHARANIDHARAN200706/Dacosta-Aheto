import { motion } from 'framer-motion';
import { AnimatedButton } from './ui/AnimatedButton';
import BlogFanCarousel from './ui/BlogFanCarousel';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    title: 'The Importance of STEAM Education in Africa',
    category: 'STEAM Education',
    img: '/images/steam.png'
  },
  {
    id: 2,
    title: 'Career Guidance: Helping Students Find Their Purpose',
    category: 'Career Guidance',
    img: '/images/about.png'
  },
  {
    id: 3,
    title: 'Youth Leadership and Entrepreneurship',
    category: 'Leadership',
    img: '/images/hero.png'
  },
  {
    id: 4,
    title: 'Empowering Women in Technology',
    category: 'Diversity',
    img: '/images/sponsor.png'
  },
  {
    id: 5,
    title: 'How Mentorship Changes Lives',
    category: 'Mentorship',
    img: '/images/steam.png'
  },
  {
    id: 6,
    title: 'Building Sustainable Communities',
    category: 'Community',
    img: '/images/about.png'
  },
  {
    id: 7,
    title: 'The Future of African Innovation',
    category: 'Innovation',
    img: '/images/hero.png'
  }
];

const Blog = () => {
  return (
    <section id="blog" className="section-wrapper bg-surface overflow-hidden">
      <div className="container">
        <div className="section-header text-center relative z-30">
          <span className="section-subtitle">Latest Insights</span>
          <h2 className="section-title">Educational Articles</h2>
          <p className="section-desc max-w-2xl mx-auto">
            Read our latest articles on education, career guidance, leadership, and youth development.
          </p>
        </div>

        <div className="mt-12 relative w-full flex justify-center">
          <BlogFanCarousel cards={blogPosts} />
        </div>
        
        <div className="text-center mt-16 flex justify-center relative z-30">
          <AnimatedButton variant="outline">
            View All Articles
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
};

export default Blog;
