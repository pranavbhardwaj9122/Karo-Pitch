import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.section 
      id="about" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Bridging the Gap for Bharat's Founders</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Thousands of founders are building amazing businesses but lack access to investors. 
              Karo Pitch connects these founders with investors through curated pitch events and a discovery platform.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We believe that great ideas shouldn't be limited by geography. Whether you are in Mumbai, Bangalore, or a Tier-2 city, 
              your pitch deserves a global stage.
            </p>
            <div className="flex gap-4">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-indigo-600 font-semibold"
              >
                <FiCheckCircle size={20} /> Curated Events
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-indigo-600 font-semibold"
              >
                <FiCheckCircle size={20} /> Direct Access
              </motion.div>
            </div>
          </motion.div>
          <motion.div variants={imageVariants} className="relative">
            <motion.div 
              whileHover={{ rotate: 2 }}
              className="absolute -inset-4 bg-indigo-100 rounded-2xl transform rotate-3"
            ></motion.div>
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" 
              alt="Team meeting" 
              className="relative rounded-2xl shadow-2xl w-full object-cover h-[400px]"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
