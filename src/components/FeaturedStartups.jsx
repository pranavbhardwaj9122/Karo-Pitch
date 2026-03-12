import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';

const FeaturedStartups = () => {
  const startups = [
    { name: "EcoWear", category: "D2C", desc: "Sustainable fashion for the modern Indian." },
    { name: "AgriTech Pro", category: "AgriTech", desc: "AI-driven crop monitoring for farmers." },
    { name: "FinFlow", category: "Fintech", desc: "Micro-lending platform for rural MSMEs." },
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
      id="startups" 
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
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Startups</h2>
            <p className="mt-2 text-gray-500">Discover the innovators of tomorrow</p>
          </div>
          <motion.a 
            href="#" 
            whileHover={{ x: 5 }}
            className="text-indigo-600 font-semibold hover:underline hidden md:block"
          >
            View All &rarr;
          </motion.a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {startups.map((startup, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lh transition border border-gray-100 group"
            >
              <div className="flex justify-between items-start mb-4">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-xl"
                >
                  {startup.name.charAt(0)}
                </motion.div>
                <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded-md">
                  {startup.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition">{startup.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{startup.desc}</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 border border-indigo-200 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition flex items-center justify-center gap-2"
              >
                View Profile <FiExternalLink size={16} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default FeaturedStartups;



