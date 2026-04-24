import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Protect Your Workforce. <br/>
            <span className="text-red">Get Certified for Free.</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Every safety product you purchase includes FREE Health & Safety Certification training for your team.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a href="#free-course" className="btn btn-primary">Get Free Certification</a>
            <a href="#b2b" className="btn btn-secondary">Request Bulk Order</a>
          </motion.div>

          <motion.div 
            className="hero-trust"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="trust-item">
              <CheckCircle size={16} />
              <span>Trusted by safety professionals & industrial teams</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={16} />
              <span>35+ Years Experience</span>
            </div>
            <div className="trust-item">
              <CheckCircle size={16} />
              <span>High-Quality Certified Products</span>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-wrapper">
            <img src="/assets/hero_worker_new.png" alt="Industrial safety worker wearing premium PPE" />
            <div className="overlay"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
