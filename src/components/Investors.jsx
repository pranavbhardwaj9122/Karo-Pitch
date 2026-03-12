import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBriefcase } from 'react-icons/fi';

const Investors = () => {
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
      className="py-20 bg-indigo-900 text-white relative overflow-hidden"
    >
      {/* Abstract Background Shapes */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-800 rounded-full opacity-50 blur-3xl"
      ></motion.div>
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-800 rounded-full opacity-50 blur-3xl"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div variants={itemVariants}>
          <div className="flex justify-center gap-4 mb-6">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center"
            >
              <FiUsers size={32} />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center"
            >
              <FiBriefcase size={32} />
            </motion.div>
          </div>
        </motion.div>
        
        <motion.h2 
          variants={itemVariants}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Meet Investors Looking for the Next Big Startup
        </motion.h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-indigo-200 text-lg max-w-2xl mx-auto mb-10"
        >
          Connect with VCs, Angel Investors, and Family Offices who are actively deploying capital into the Indian startup ecosystem.
        </motion.p>
        
        <motion.button 
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:bg-indigo-50 transition"
        >
          Register as an Investor
        </motion.button>
      </div>
    </motion.section>
  );
};

export default Investors;
