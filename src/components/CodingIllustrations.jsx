/* eslint-disable react/no-unescaped-entities */
import { motion } from 'motion/react';

const CodingIllustrations = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background Code Lines */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-[#915eff] to-transparent"
            style={{
              top: `${i * 5}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 80 + 20}%`,
            }}
            initial={{ opacity: 0, x: -100 }}
            animate={{ 
              opacity: [0, 1, 0],
              x: [0, 100, 200]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: i * 0.1,
              repeat: Infinity,
              repeatDelay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Floating Code Blocks */}
      <div className="relative z-10 grid grid-cols-2 gap-8 w-full max-w-2xl">
        {/* HTML Code Block */}
        <motion.div
          className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 border border-[#915eff]/30"
          initial={{ opacity: 0, y: 50, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 1.05, rotateY: 5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-400 text-sm ml-2">index.html</span>
          </div>
          <div className="text-green-400 text-sm font-mono">
            <div>&lt;<span className="text-blue-400">div</span> <span className="text-yellow-400">class</span>=<span className="text-red-400">"portfolio"</span>&gt;</div>
            <div className="ml-4">&lt;<span className="text-blue-400">h1</span>&gt;Hello World&lt;/<span className="text-blue-400">h1</span>&gt;</div>
            <div>&lt;/<span className="text-blue-400">div</span>&gt;</div>
          </div>
        </motion.div>

        {/* JavaScript Code Block */}
        <motion.div
          className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 border border-[#915eff]/30"
          initial={{ opacity: 0, y: 50, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 1.05, rotateY: -5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-400 text-sm ml-2">app.js</span>
          </div>
          <div className="text-green-400 text-sm font-mono">
            <div><span className="text-purple-400">const</span> <span className="text-yellow-400">developer</span> = {`{`}</div>
            <div className="ml-4"><span className="text-blue-400">name</span>: <span className="text-red-400">'Vishal'</span>,</div>
            <div className="ml-4"><span className="text-blue-400">skills</span>: [<span className="text-red-400">'React'</span>, <span className="text-red-400">'Node.js'</span>]</div>
            <div>{`};`}</div>
          </div>
        </motion.div>

        {/* CSS Code Block */}
        <motion.div
          className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 border border-[#915eff]/30"
          initial={{ opacity: 0, y: 50, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.05, rotateY: 5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-400 text-sm ml-2">styles.css</span>
          </div>
          <div className="text-green-400 text-sm font-mono">
            <div>.<span className="text-yellow-400">portfolio</span> {`{`}</div>
            <div className="ml-4"><span className="text-blue-400">background</span>: <span className="text-red-400">linear-gradient</span>;</div>
            <div className="ml-4"><span className="text-blue-400">animation</span>: <span className="text-red-400">fadeIn</span> 2s;</div>
            <div>{`}`}</div>
          </div>
        </motion.div>

        {/* Terminal Code Block */}
        <motion.div
          className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 border border-[#915eff]/30"
          initial={{ opacity: 0, y: 50, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.05, rotateY: -5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-400 text-sm ml-2">terminal</span>
          </div>
          <div className="text-green-400 text-sm font-mono">
            <div>$ <span className="text-yellow-400">npm</span> <span className="text-blue-400">start</span></div>
            <div className="text-gray-500">Server running on port 3000</div>
            <div className="text-gray-500">✓ Build successful</div>
          </div>
        </motion.div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {/* React Logo */}
        <motion.div
          className="absolute top-10 left-10 w-12 h-12 text-[#61dafb]"
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity }
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="2"/>
            <path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1zm0 2.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17z"/>
            <path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1zm0 2.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17z" transform="rotate(60 12 12)"/>
            <path d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1zm0 2.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17z" transform="rotate(120 12 12)"/>
          </svg>
        </motion.div>

        {/* Node.js Logo */}
        <motion.div
          className="absolute top-20 right-16 w-10 h-10 text-green-500"
          animate={{ 
            y: [0, -10, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            delay: 1
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </motion.div>

        {/* Database Icon */}
        <motion.div
          className="absolute bottom-20 left-16 w-8 h-8 text-yellow-500"
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            delay: 2
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4zM4 9v3c0 2.21 3.58 4 8 4s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4z"/>
            <path d="M4 14v3c0 2.21 3.58 4 8 4s8-1.79 8-4v-3c0 2.21-3.58 4-8 4s-8-1.79-8-4z"/>
          </svg>
        </motion.div>

        {/* Git Branch Icon */}
        <motion.div
          className="absolute bottom-10 right-20 w-6 h-6 text-orange-500"
          animate={{ 
            x: [0, 10, 0],
            y: [0, -5, 0]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            delay: 3
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.5 3c-1.38 0-2.5 1.12-2.5 2.5S6.12 8 7.5 8 10 6.88 10 5.5 8.88 3 7.5 3zM7.5 8c-1.38 0-2.5 1.12-2.5 2.5S6.12 13 7.5 13s2.5-1.12 2.5-2.5S8.88 8 7.5 8zM7.5 13c-1.38 0-2.5 1.12-2.5 2.5S6.12 18 7.5 18s2.5-1.12 2.5-2.5S8.88 13 7.5 13z"/>
          </svg>
        </motion.div>
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#915eff] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 3
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CodingIllustrations;
