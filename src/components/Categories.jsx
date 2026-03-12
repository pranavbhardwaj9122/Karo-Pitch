import React from 'react';
import { motion } from 'framer-motion';

const Categories = () => {
  const categories = ["D2C Brands", "Consumer Startups", "MSMEs", "SaaS Startups", "Manufacturing", "Bharat Focused"];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-16 bg-white border-y border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-gray-900 mb-8"
        >
          Who Can Apply?
        </motion.h3>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat, idx) => (
            <motion.span 
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.05, backgroundColor: '#e0e7ff' }}
              className="px-6 py-3 bg-gray-50 text-gray-700 rounded-full font-medium border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 transition cursor-default"
            >
              {cat}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Categories;
