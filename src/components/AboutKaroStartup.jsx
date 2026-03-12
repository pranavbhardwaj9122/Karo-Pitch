import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiUsers, FiTrendingUp } from 'react-icons/fi';

const AboutKaroStartup = () => {
  const stats = [
    { icon: <FiBookOpen size={32} />, value: "10k+", label: "Stories Published" },
    { icon: <FiUsers size={32} />, value: "50k+", label: "Founders" },
    { icon: <FiTrendingUp size={32} />, value: "500+", label: "Events Hosted" },
  ];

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
      className="py-20 bg-white"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-gray-900 mb-6"
        >
          About KaroStartup
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-600 mb-12 leading-relaxed"
        >
          KaroStartup is India's leading startup media platform. We publish thousands of startup stories, 
          provide deep insights into the ecosystem, and host a massive community of founders. 
          Karo Pitch is our initiative to turn this community into a funding network.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + (idx * 0.1) }}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-gray-50 rounded-2xl"
            >
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4"
              >
                {stat.icon}
              </motion.div>
              <motion.span 
                variants={itemVariants}
                className="block text-3xl font-bold text-indigo-600"
              >
                {stat.value}
              </motion.span>
              <motion.p 
                variants={itemVariants}
                className="text-gray-500 text-sm"
              >
                {stat.label}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default AboutKaroStartup;
