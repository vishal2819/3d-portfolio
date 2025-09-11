import React from 'react';
import { motion } from 'motion/react';

const SimpleTechIcon = ({ icon, name, index }) => {
  return (
    <motion.div
      className="w-28 h-28 flex flex-col items-center justify-center cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.1,
        y: -10,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Icon Circle */}
      <motion.div 
        className="w-20 h-20 bg-gradient-to-br from-[#915eff] to-[#7c4dff] rounded-full flex items-center justify-center shadow-lg mb-2"
        whileHover={{ 
          boxShadow: "0 0 25px rgba(145, 94, 255, 0.5)",
          transition: { duration: 0.2 }
        }}
      >
        <img 
          src={icon} 
          alt={name}
          className="w-10 h-10 object-contain filter brightness-0 invert"
          onError={(e) => {
            // If image fails, show initials
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div 
          className="text-white font-bold text-lg hidden items-center justify-center w-10 h-10"
        >
          {name ? name.split(' ').map(word => word.charAt(0)).join('').substring(0, 2) : '?'}
        </div>
      </motion.div>
      
      {/* Name */}
      <motion.p 
        className="text-white text-sm font-medium text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        {name}
      </motion.p>
    </motion.div>
  );
};

export default SimpleTechIcon;
