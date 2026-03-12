import React from 'react';
import { motion } from 'framer-motion';
import { TfiRocket } from 'react-icons/tfi';
import { FiMail } from "react-icons/fi";
const FooterCTA = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-24 bg-gray-900 text-white text-center"
    >
      <div className="max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <TfiRocket size={40} />
        </motion.div>
        
        <motion.h2 
          variants={itemVariants}
          className="text-4xl font-bold mb-6"
        >
          Ready to Pitch Your Startup?
        </motion.h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-gray-400 text-xl mb-10"
        >
          Don't let your idea stay an idea. Join the next wave of Indian innovation.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition"
          >
            Apply Now
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border border-gray-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition"
          >
            Partner With Us
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FooterCTA;
