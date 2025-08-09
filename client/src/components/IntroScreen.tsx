import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface IntroScreenProps {
  onNext: () => void;
}

export default function IntroScreen({ onNext }: IntroScreenProps) {
  const [glitchText, setGlitchText] = useState("Tech meets creativity.");
  
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const glitches = ["T3ch m33ts cr34t1v1ty.", "Tech meets creativity.", "T̸e̴c̷h̶ ̵m̴e̸e̴t̸s̴ ̷c̶r̸e̷a̴t̵i̸v̴i̷t̸y̷.̸"];
      setGlitchText(glitches[Math.floor(Math.random() * glitches.length)]);
      setTimeout(() => setGlitchText("Tech meets creativity."), 150);
    }, 4000);
    
    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      {/* Animated tech grid background */}
      <div className="absolute inset-0 tech-grid opacity-20">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="tech-particle"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 0.5, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '2px',
              height: '2px',
              backgroundColor: '#01e153',
            }}
          />
        ))}
      </div>

      <motion.div 
        className="relative z-10 text-center px-8 max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Logo */}
        <motion.div 
          className="mb-8"
          animate={{ 
            rotateZ: [0, 1, -1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <h1 className="text-6xl md:text-8xl font-bold">
            <span className="text-white">MAZE</span>
            <span className="text-[#01e153] tech-glow">LAB</span>
          </h1>
        </motion.div>

        {/* Tagline with glitch effect */}
        <motion.h2 
          className="text-2xl md:text-3xl mb-4 font-mono text-white glitch-text"
          data-text={glitchText}
        >
          {glitchText}
        </motion.h2>

        {/* Subclaim */}
        <motion.p 
          className="text-gray-400 text-lg mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Expertos en activaciones tecnológicas. IA + tendencias siempre on. 
          <br />
          Creativos y partner, con procesos pro.
        </motion.p>

        {/* Promise */}
        <motion.div 
          className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-6 mb-8"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white text-xl">
            <span className="text-[#01e153] font-bold">60 segundos</span> para completar
          </p>
          <p className="text-gray-300 mt-2">
            Te regalamos <span className="text-[#01e153] font-semibold">2 ideas audaces</span> para tu próximo evento, 
            con rangos y setup.
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          onClick={onNext}
          className="tech-button group relative px-12 py-4 text-lg font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <span className="relative z-10">Empezar ahora</span>
          <motion.div 
            className="absolute inset-0 bg-[#01e153] rounded-lg opacity-20"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.button>

        {/* Timer indicator */}
        <motion.div 
          className="mt-8 flex items-center justify-center gap-2 text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <i className="fas fa-clock"></i>
          <span className="text-sm">Solo toma 60-90 segundos</span>
        </motion.div>
      </motion.div>

      {/* Mouse trail effect container */}
      <div id="mouse-trail-container" className="pointer-events-none fixed inset-0 z-50" />
    </div>
  );
}