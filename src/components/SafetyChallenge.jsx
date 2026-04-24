import React from 'react';
import { motion } from 'framer-motion';
import './SafetyChallenge.css';

const SafetyChallenge = () => {
  return (
    <section className="safety-challenge" id="about">
      <div className="container">
        <div className="challenge-grid">
          <motion.div 
            className="challenge-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Workplace Safety Is Still a Big Risk</h2>
            <p className="challenge-desc">
              Many companies buy PPE, but workers often miss correct fitting, inspection, maintenance, and usage training. This leads to:
            </p>
            
            <div className="stats-container">
              <div className="stat-item">
                <p>Lack of proper safety training</p>
              </div>
              <div className="stat-item">
                <p>High workplace accident risks</p>
              </div>
              <div className="stat-item">
                <p>Compliance issues for companies</p>
              </div>
              <div className="stat-item">
                <p>Employees using PPE incorrectly</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="challenge-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="visual-wrapper">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80" alt="Industrial safety inspection" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SafetyChallenge;
