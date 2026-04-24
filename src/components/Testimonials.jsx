import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sanjay Kumar",
      role: "Construction Site Manager",
      text: "Our team safety improved significantly after the training + PPE purchase. The certification course was exactly what we needed to ensure compliance.",
      rating: 5
    },
    {
      name: "Soni Singh",
      role: "Industrial Safety Officer",
      text: "Best supplier with training support. The quality of products is top-notch, and the free course adds immense value for our B2B team.",
      rating: 5
    },
    {
      name: "Vinay Raj",
      role: "Warehouse Supervisor",
      text: "Every safety professional should look into this. High-quality certified products combined with practical certification modules.",
      rating: 5
    }
  ];

  return (
    <section className="testimonials bg-light">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Trusted by Professionals</h2>
          <p className="section-subtitle">See how our combined product and training approach helps real teams.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testi, index) => (
            <motion.div 
              key={index}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="stars">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p className="testimonial-text">"{testi.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testi.name.charAt(0)}
                </div>
                <div className="author-info">
                  <h4>{testi.name}</h4>
                  <span>{testi.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
