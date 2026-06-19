import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, HeartHandshake, Building, BookOpen, Award, Users } from "lucide-react";
import "./TextScrollAnimation.css";

const CharacterV1 = ({ char, index, centerIndex, scrollYProgress }) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);

  return (
    <motion.span
      className={`tsa-char-v1 ${isSpace ? 'tsa-space' : ''}`}
      style={{ x, rotateX }}
    >
      {char}
    </motion.span>
  );
};

const CharacterV2 = ({ icon: Icon, index, centerIndex, scrollYProgress }) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [Math.abs(distanceFromCenter) * 50, 0]);

  return (
    <motion.div
      className="tsa-icon-wrapper"
      style={{ x, scale, y, transformOrigin: "center" }}
    >
      <Icon size={48} className="tsa-icon" />
    </motion.div>
  );
};

const CharacterV3 = ({ icon: Icon, index, centerIndex, scrollYProgress }) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 90, 0]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [distanceFromCenter * 50, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [-Math.abs(distanceFromCenter) * 20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);

  return (
    <motion.div
      className="tsa-icon-wrapper"
      style={{ x, rotate, y, scale, transformOrigin: "center" }}
    >
      <Icon size={48} className="tsa-icon" />
    </motion.div>
  );
};

const Bracket = ({ className }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 27 78" className={className}>
      <path
        fill="currentColor"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      />
    </svg>
  );
};

export const TextScrollAnimation = () => {
  const targetRef = useRef(null);
  const targetRef2 = useRef(null);
  const targetRef3 = useRef(null);

  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start end", "end start"] });
  const { scrollYProgress: scrollYProgress2 } = useScroll({ target: targetRef2, offset: ["start end", "end start"] });
  const { scrollYProgress: scrollYProgress3 } = useScroll({ target: targetRef3, offset: ["start end", "end start"] });

  const text = "meet our partners ";
  const characters = text.split("");
  const centerIndex = Math.floor(characters.length / 2);

  const icons = [Globe, HeartHandshake, Building, BookOpen, Award, Users];
  const iconCenterIndex = Math.floor(icons.length / 2);

  return (
    <div className="tsa-main-wrapper bg-surface">
      <div className="tsa-scroll-hint">
        <span className="tsa-hint-text">Scroll to explore</span>
      </div>

      {/* Block 1: Text Expansion */}
      <div ref={targetRef} className="tsa-section-block">
        <div className="tsa-text-container">
          {characters.map((char, index) => (
            <CharacterV1
              key={index}
              char={char}
              index={index}
              centerIndex={centerIndex}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      {/* Block 2: Icon Smile Layout */}
      <div ref={targetRef2} className="tsa-section-block tsa-overlap-block">
        <p className="tsa-subtitle-flex">
          <Bracket className="tsa-bracket" />
          <span>global organizations backing our vision</span>
          <Bracket className="tsa-bracket tsa-flip-x" />
        </p>

        <div className="tsa-icon-grid">
          {icons.map((Icon, index) => (
            <CharacterV2
              key={index}
              icon={Icon}
              index={index}
              centerIndex={iconCenterIndex}
              scrollYProgress={scrollYProgress2}
            />
          ))}
        </div>
      </div>

      {/* Block 3: Icon Arch Layout */}
      <div ref={targetRef3} className="tsa-section-block tsa-overlap-block-2">
        <p className="tsa-subtitle-flex">
          <Bracket className="tsa-bracket" />
          <span>empowering communities together</span>
          <Bracket className="tsa-bracket tsa-flip-x" />
        </p>

        <div className="tsa-icon-grid tsa-perspective">
          {icons.map((Icon, index) => (
            <CharacterV3
              key={index}
              icon={Icon}
              index={index}
              centerIndex={iconCenterIndex}
              scrollYProgress={scrollYProgress3}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TextScrollAnimation;
