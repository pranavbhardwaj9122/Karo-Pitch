import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.nav 
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-10 h-10  rounded-lg flex items-center justify-center"
            >
              <img src="/logo1.png" alt="" />
            </motion.div>
            <span className="font-bold text-xl text-cyan-900">Karo Pitch</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <motion.a 
              href="#about" 
              whileHover={{ y: -2 }}
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              About
            </motion.a>
            <motion.a 
              href="#process" 
              whileHover={{ y: -2 }}
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              How it Works
            </motion.a>
            <motion.a 
              href="#startups" 
              whileHover={{ y: -2 }}
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              Startups
            </motion.a>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
              Apply Now
            </motion.button>
          </div>

          <div className="md:hidden">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-600"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={mobileMenuVariants}
            className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4"
          >
            <a href="#about" className="block text-gray-600">About</a>
            <a href="#process" className="block text-gray-600">How it Works</a>
            <a href="#startups" className="block text-gray-600">Startups</a>
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="w-full bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium"
            >
              Apply Now
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;