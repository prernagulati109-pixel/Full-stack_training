import { motion } from 'framer-motion';
// import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
// import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {portfolioData.hero.name}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {portfolioData.hero.subtitle}
          </motion.p>

          <motion.a
            href="#projects"
            className="cta-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {portfolioData.hero.cta}
          </motion.a>

          <div className="scroll-indicator">
            <ArrowDown size={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;