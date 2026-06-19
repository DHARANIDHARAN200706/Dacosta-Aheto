import { SplineScene } from "./ui/SplineScene";
import { Spotlight } from "./ui/Spotlight";
import { motion } from "framer-motion";
import { HeartHandshake, Users } from "lucide-react";
import './Interactive3D.css';

export function Interactive3D() {
  return (
    <section className="section-wrapper bg-surface-alt">
      <div className="container">
        <motion.div 
          className="interactive-card educational-theme"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <Spotlight
            className="interactive-spotlight"
            fill="white"
          />
          
          <div className="interactive-content">
            {/* Left content */}
            <div className="interactive-text z-10">
              <h2 className="interactive-title educational-title">
                Empowering Learners,<br />Transforming Futures
              </h2>
              <p className="interactive-desc educational-desc">
                Help Them Educational Foundation is dedicated to eradicating poverty and fulfilling the career destiny of learners through education, mentorship, sponsorship, entrepreneurship, and STEAM innovation.
              </p>

              <div className="interactive-actions mt-8">
                <button className="btn btn-primary btn-gold">
                  <HeartHandshake size={18} /> Support a Student
                </button>
                <button className="btn btn-outline btn-outline-white">
                  <Users size={18} /> Become a Partner
                </button>
              </div>
            </div>

            {/* Right content */}
            <div className="interactive-spline">
              {/* Using the default spline URL provided in the prompt, representing a cool 3D element */}
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="spline-canvas"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
