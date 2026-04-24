import React from 'react';
import { motion } from 'framer-motion';
import { Users, Truck, Award, Headphones } from 'lucide-react';
import './B2BSection.css';

const B2BSection = () => {
  const features = [
    { icon: <Truck size={24} />, title: "Bulk product orders for companies" },
    { icon: <Users size={24} />, title: "Free employee safety training" },
    { icon: <Award size={24} />, title: "Certification for teams" },
    { icon: <Headphones size={24} />, title: "Dedicated support" }
  ];

  return (
    <section className="b2b-section" id="b2b">
      <div className="container">
        <div className="b2b-grid">
          <motion.div 
            className="b2b-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Special B2B Safety Program</h2>
            <div className="b2b-features">
              {features.map((feature, index) => (
                <div key={index} className="b2b-feature-item">
                  <div className="feature-icon">{feature.icon}</div>
                  <p>{feature.title}</p>
                </div>
              ))}
            </div>
            <a href="#bulk-quote" className="btn btn-primary b2b-cta">Request Bulk Quote</a>
          </motion.div>
          
          <motion.div 
            className="b2b-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="visual-wrapper">
              <img src="/assets/b2b_team.png" alt="B2B Industrial Safety Solutions" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default B2BSection;
