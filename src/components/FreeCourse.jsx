import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import './FreeCourse.css';

const FreeCourse = () => {
  const modules = [
    "Helmet Safety",
    "Footwear Safety",
    "PPE Usage",
    "Respiratory Protection",
    "First Aid Basics",
    "Workplace Safety Protocols"
  ];

  return (
    <section className="free-course" id="free-course">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Free Health & Safety Certification Course</h2>
          <p className="section-subtitle">✔ Certification Included After Completion</p>
        </div>

        <div className="course-flex">
          <motion.div 
            className="course-visual"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="image-wrapper">
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" alt="Online safety training certification" />
            </div>
          </motion.div>

          <div className="modules-grid">
            {modules.map((mod, index) => (
              <motion.div 
                key={index}
                className="module-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <div className="module-icon">
                  <Play size={20} />
                </div>
                <div className="module-info">
                  <span className="module-label">Module {index + 1}</span>
                  <h4 className="module-title">{mod}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeCourse;
