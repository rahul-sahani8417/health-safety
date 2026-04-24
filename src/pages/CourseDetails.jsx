import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Footprints, 
  HardHat, 
  Hand, 
  Eye, 
  Activity, 
  CheckCircle, 
  Award,
  ArrowRight,
  ChevronRight,
  Info
} from 'lucide-react';
import './CourseDetails.css';

const CourseDetails = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const modules = [
    {
      id: 1,
      title: "Safety Footwear Training",
      icon: <Footprints className="module-icon" />,
      topics: [
        "EN ISO 20345 safety footwear basics",
        "Steel toe vs composite toe protection",
        "Slip-resistant and waterproof footwear",
        "ESD-safe and flame-resistant footwear",
        "How to choose the right safety shoe",
        "How to inspect and maintain safety shoes"
      ]
    },
    {
      id: 2,
      title: "Head Protection & Safety Helmets",
      icon: <HardHat className="module-icon" />,
      topics: [
        "Why head protection matters",
        "Choosing the right hard hat",
        "Helmet fitting and adjustment",
        "Inspection before use",
        "When to replace a safety helmet"
      ]
    },
    {
      id: 3,
      title: "Hand Protection & Safety Gloves",
      icon: <Hand className="module-icon" />,
      topics: [
        "Choosing gloves by hazard type",
        "Cut-resistant gloves",
        "Grip and durability",
        "Proper wearing and removal method",
        "Storage and inspection"
      ]
    },
    {
      id: 4,
      title: "High Visibility Workwear",
      icon: <ShieldCheck className="module-icon" />,
      topics: [
        "Importance of visibility on site",
        "Hi-vis jackets and vests",
        "Day and night visibility",
        "Workwear maintenance",
        "UK workplace safety awareness"
      ]
    },
    {
      id: 5,
      title: "Eye, Ear & Respiratory Protection",
      icon: <Eye className="module-icon" />,
      topics: [
        "Safety goggles and eye protection",
        "Hearing protection basics",
        "Respiratory masks and filters",
        "Fit testing awareness",
        "Cleaning and storage"
      ]
    },
    {
      id: 6,
      title: "First Aid & Emergency Safety",
      icon: <Activity className="module-icon" />,
      topics: [
        "First aid kit essentials",
        "Basic emergency response",
        "Fire safety awareness",
        "Site safety supplies",
        "Incident prevention basics"
      ]
    },
    {
      id: 7,
      title: "Workplace PPE Compliance",
      icon: <CheckCircle className="module-icon" />,
      topics: [
        "UK and EU safety standards awareness",
        "Daily PPE checklist",
        "Risk-based PPE selection",
        "Team safety responsibility",
        "Building a safer workplace culture"
      ]
    }
  ];

  const benefits = [
    "Free with product purchase",
    "Helps workers use PPE correctly",
    "Improves workplace safety awareness",
    "Supports compliance culture",
    "Reduces common PPE mistakes",
    "Useful for teams and individuals",
    "Certificate after completion"
  ];

  const targetAudience = [
    "Construction workers",
    "Warehouse staff",
    "Manufacturing workers",
    "Logistics teams",
    "Site supervisors",
    "Safety officers",
    "PPE buyers",
    "Healthcare and workplace safety teams"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="course-details-page">
      {/* Hero Section */}
      <section className="course-hero">
        <div className="container">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <span className="badge">Professional Certification</span>
            <h1>Workplace Safety & PPE Awareness Certification</h1>
            <p className="hero-headline">Buy Safety Equipment. Get Free Workplace Safety Training.</p>
            <p className="hinglish-line">Safety products kharido aur free workplace safety training pao.</p>
            
            <div className="hero-cta-group">
              <a href="https://www.safetyplus.co.uk" className="btn btn-primary">Shop Safety Products</a>
              <button className="btn btn-outline">Get Free Course</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="course-overview section-padding">
        <div className="container">
          <div className="overview-grid">
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="overview-text"
            >
              <h2>About the Course</h2>
              <p className="description">
                This course helps workers, site teams, warehouse staff, construction professionals, safety officers, and PPE buyers understand how to choose, wear, inspect, and maintain PPE properly.
              </p>
              <p className="hinglish-description">
                Yeh course workers ko sikhata hai ki PPE jaise safety shoes, helmets, gloves, masks, goggles aur hi-vis workwear ko sahi tarike se kaise use kare aur workplace par safe kaise rahe.
              </p>

              <div className="audience-box">
                <h3>Who This Course Is For:</h3>
                <ul className="audience-list">
                  {targetAudience.map((item, index) => (
                    <li key={index}><ChevronRight size={16} className="text-orange" /> {item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="benefits-card"
            >
              <div className="card-header">
                <Award className="benefit-icon" />
                <h3>Course Benefits</h3>
              </div>
              <ul className="benefits-list">
                {benefits.map((benefit, index) => (
                  <li key={index}>
                    <CheckCircle size={18} className="text-green" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="course-modules section-padding bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Course Modules</h2>
            <p>Comprehensive training covering all essential workplace safety domains.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="modules-grid"
          >
            {modules.map((module) => (
              <motion.div 
                key={module.id} 
                variants={itemVariants}
                className="module-card"
              >
                <div className="module-left">
                  <div className="module-icon-wrapper">
                    {module.icon}
                  </div>
                  <h3>Module {module.id}: {module.title}</h3>
                </div>
                
                <div className="module-right">
                  <ul className="module-topics">
                    {module.topics.map((topic, idx) => (
                      <li key={idx}>{topic}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certificate Section */}
      <section className="certificate-section section-padding">
        <div className="container">
          <div className="certificate-content">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="certificate-image-container"
            >
              <div className="certificate-placeholder">
                <Award size={100} className="cert-badge" />
                <div className="cert-lines">
                  <div className="line line-lg"></div>
                  <div className="line line-md"></div>
                  <div className="line line-sm"></div>
                </div>
              </div>
            </motion.div>

            <div className="certificate-text">
              <h2>Get Certified After Completion</h2>
              <p>
                After completing the course, learners receive a workplace safety awareness certificate. This certificate shows that the learner understands the basic use, inspection, and care of PPE in real workplace environments.
              </p>
              <div className="cert-info">
                <div className="info-item">
                  <ShieldCheck className="text-orange" />
                  <span>Industry Recognized</span>
                </div>
                <div className="info-item">
                  <Activity className="text-orange" />
                  <span>Skill Validation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta section-padding bg-navy">
        <div className="container">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="cta-wrapper text-center"
          >
            <h2>Ready to Buy Safety Products and Unlock Free Training?</h2>
            <p>Empower your team with the right gear and the right knowledge today.</p>
            <div className="cta-buttons">
              <a href="https://www.safetyplus.co.uk" className="btn btn-primary lg">Shop Safety Products <ArrowRight size={20} /></a>
              <button className="btn btn-outline-white lg">Get Free Course</button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetails;
