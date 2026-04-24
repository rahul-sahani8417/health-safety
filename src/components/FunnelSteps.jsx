import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Unlock, PlayCircle, Download } from 'lucide-react';
import './FunnelSteps.css';

const FunnelSteps = () => {
  const steps = [
    { icon: <ShoppingCart size={32} />, title: "Buy Product", desc: "Purchase any premium safety gear" },
    { icon: <Unlock size={32} />, title: "Unlock Course", desc: "Get instant access to training" },
    { icon: <PlayCircle size={32} />, title: "Complete Modules", desc: "Watch practical safety videos" },
    { icon: <Download size={32} />, title: "Download Certificate", desc: "Get your recognized safety certification" }
  ];

  return (
    <section className="funnel-steps bg-light" id="certification">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Complete Safety Solution — Not Just Products</h2>
          <p className="section-subtitle">Premium PPE products (helmets, gloves, footwear, hi-vis) with FREE safety training course included.</p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <motion.div 
                className="step-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
              >
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
              {index < steps.length - 1 && (
                <div className="step-connector"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FunnelSteps;
