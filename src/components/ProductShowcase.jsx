import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import './ProductShowcase.css';

const ProductShowcase = () => {
  const products = [
    {
      title: "Premium Safety Helmet",
      desc: "High-impact resistance with adjustable suspension system.",
      image: "/assets/helmet.png",
    },
    {
      title: "Industrial Safety Gloves",
      desc: "Cut-resistant, high-grip gloves for heavy duty tasks.",
      image: "/assets/gloves.png",
    },
    {
      title: "Steel-Toe Safety Shoes",
      desc: "Anti-slip, puncture-resistant boots for all-day comfort.",
      image: "/assets/shoes.png",
    }
  ];

  return (
    <section className="product-showcase">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Premium PPE for Your Workforce</h2>
          <p className="section-subtitle">Top-tier safety gear bundled with our certification course.</p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <motion.div 
              key={index}
              className="product-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="product-image-wrap">
                <div className="course-badge">
                  <CheckCircle size={14} />
                  Free Course Included
                </div>
                <img src={product.image} alt={product.title} />
              </div>
              <div className="product-info">
                <h3>{product.title}</h3>
                <p>{product.desc}</p>
                <button className="btn btn-secondary w-100">Shop Now</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
