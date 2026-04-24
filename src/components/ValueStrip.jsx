// import React from 'react';
// import { motion } from 'framer-motion';
// import { Shield, BookOpen, UserCheck, Award } from 'lucide-react';
// import './ValueStrip.css';

// const ValueStrip = () => {
//   const values = [
//     { icon: <Shield size={24} />, text: "Premium PPE Products" },
//     { icon: <BookOpen size={24} />, text: "Free Training Access" },
//     { icon: <UserCheck size={24} />, text: "Workplace Ready Skills" },
//     { icon: <Award size={24} />, text: "Certification After Completion" }
//   ];

//   return (
//     <section className="value-strip">
//       <div className="container">
//         <div className="value-grid">
//           {values.map((item, index) => (
//             <motion.div 
//               key={index} 
//               className="value-item"
//               initial={{ opacity: 0, y: 10 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.1, duration: 0.5 }}
//             >
//               <div className="value-icon">{item.icon}</div>
//               <span className="value-text">{item.text}</span>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ValueStrip;




import React from 'react';
import { Shield, BookOpen, UserCheck, Award } from 'lucide-react';
import './ValueStrip.css';

const ValueStrip = () => {
  const values = [
    { icon: <Shield size={20} />, text: "Premium Safety Products" },
    { icon: <BookOpen size={20} />, text: "Free Training Access" },
    { icon: <Award size={20} />, text: "Certification Included" },
    { icon: <UserCheck size={20} />, text: "Workplace Ready Skills" }
  ];

  // Duplicate for smooth infinite loop
  const scrollingValues = [...values, ...values];

  return (
    <section className="value-strip">
      <div className="value-scroll">

        {scrollingValues.map((item, index) => (
          <div key={index} className="value-item">
            <div className="value-icon">{item.icon}</div>
            <span className="value-text">{item.text}</span>
          </div>
        ))}

      </div>
    </section>
  );
};

export default ValueStrip;