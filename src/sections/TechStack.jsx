import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import TitleHeader from '../components/TitleHeader';
import { techStackIcons, techStackImgs } from '../constants';
import TechIcon from '../components/Models/TechLogos/TechIcon';

const cardVariants = {
    hidden: { opacity: 0, y: 20 }, // Lighter shift
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,       // Shorter duration
        ease: 'easeOut',     // Smoother exit
        delay: i * 0.1,      // Minimal stagger to reduce queueing
      },
    }),
  };

const TechStack = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [inView, controls]);

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="My Preferred Tech Stack"
          sub="💻 What I Bring to the Table"
        />

        <div className="tech-grid" ref={ref}>
          {/* 3D Icon Section */}
          {/* {techStackIcons.map((icon, i) => (
            <motion.div
              custom={i}
              initial="hidden"
              animate={controls}
              variants={cardVariants}
              key={icon.name}
              className="card-border tech-card overflow-hidden xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <TechIcon model={icon} />
                </div>
                <div className="padding-x w-full">
                  <p>{icon.name}</p>
                </div>
              </div>
            </motion.div>
          ))} */}

          {/* 2D Icon Section */}
          {techStackImgs.map((icon, i) => (
            <motion.div
              custom={i + techStackIcons.length}
              initial="hidden"
              animate={controls}
              variants={cardVariants}
              key={icon.name}
              className="card-border tech-card overflow-hidden xl:rounded-full rounded-lg"
            >
              <div className="" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <img src={icon.imgPath} alt="tech-icon" />
                </div>
                <div className="padding-x w-full">
                  <p>{icon.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
