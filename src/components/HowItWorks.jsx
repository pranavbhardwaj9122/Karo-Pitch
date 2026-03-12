import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCheckCircle, FiPlay, FiTrendingUp } from 'react-icons/fi';

const HowItWorks = () => {
  const steps = [
    { icon: <FiBriefcase />, title: "Apply with Deck", desc: "Submit your pitch deck and business details." },
    { icon: <FiCheckCircle />, title: "Get Shortlisted", desc: "KaroStartup team reviews and selects top startups." },
    { icon: <FiPlay />, title: "Pitch Live", desc: "Present your vision to investors in a live event." },
    { icon: <FiTrendingUp />, title: "Raise & Scale", desc: "Secure funding and accelerate your growth." },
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
      id="process" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
          <p className="mt-4 text-gray-500">From application to funding in 4 simple steps</p>
        </motion.div>
        
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 relative"
            >
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="absolute -top-4 -left-4 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg"
              >
                {index + 1}
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6"
              >
                {step.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default HowItWorks;
