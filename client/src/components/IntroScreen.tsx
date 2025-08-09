import { motion } from "framer-motion";
import { Sparkles, Zap, Gift } from "lucide-react";
import { useState, useEffect } from "react";

interface IntroScreenProps {
  onNext: () => void;
}

export default function IntroScreen({ onNext }: IntroScreenProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Glitch effects
  useEffect(() => {
    // MazeLab glitch - slower
    const mazelabInterval = setInterval(() => {
      const mazelabText = document.querySelector('.glitch-mazelab');
      if (mazelabText) {
        mazelabText.classList.add('glitch-active');
        setTimeout(() => mazelabText.classList.remove('glitch-active'), 300);
      }
    }, 5000); // Slower - every 5 seconds

    // Tech meets Creativity typography glitch
    const techInterval = setInterval(() => {
      const techText = document.querySelector('.glitch-tech');
      if (techText) {
        techText.classList.add('typography-glitch');
        setTimeout(() => techText.classList.remove('typography-glitch'), 800);
      }
    }, 4000);

    return () => {
      clearInterval(mazelabInterval);
      clearInterval(techInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black tech-grid relative overflow-hidden flex items-center justify-center">
      {/* Mouse trail container */}
      <div id="mouse-trail-container" className="fixed inset-0 pointer-events-none z-50" />
      
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#01e153] rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: -10,
              opacity: Math.random() 
            }}
            animate={{ 
              y: window.innerHeight + 10,
              opacity: [Math.random(), 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto px-6 text-center relative z-10"
      >
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-white mb-2">
            <span className="glitch-mazelab" data-text="MazeLab">MazeLab</span>
          </h1>
          <p className="text-[#01e153] text-2xl font-bold">
            <span className="glitch-tech" data-text="Tech meets Creativity">Tech meets Creativity</span>
          </p>
        </div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-white leading-tight">
            Diagnóstico de Necesidades 2025
          </h2>
          
          <p className="text-xl text-gray-300">
            En solo <span className="text-[#01e153] font-bold">60 segundos</span> descubre 
            las activaciones perfectas para tu próximo evento
          </p>

          {/* Benefits */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-4">
              <Zap className="w-8 h-8 text-[#01e153] mx-auto mb-2" />
              <p className="text-sm text-gray-300">Ultra rápido</p>
              <p className="text-xs text-gray-500">60-90 segundos</p>
            </div>
            
            <div className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-4">
              <Gift className="w-8 h-8 text-[#01e153] mx-auto mb-2" />
              <p className="text-sm text-gray-300">10% Descuento</p>
              <p className="text-xs text-gray-500">En tu primer proyecto</p>
            </div>
            
            <div className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-4">
              <Sparkles className="w-8 h-8 text-[#01e153] mx-auto mb-2" />
              <p className="text-sm text-gray-300">2 Ideas Audaces</p>
              <p className="text-xs text-gray-500">Con rangos y setup</p>
            </div>
          </motion.div>

          {/* Gift text - Clickeable */}
          <motion.a 
            href="https://wa.me/56991383215?text=%22Hola%20Manuela!%20Acabo%20de%20llenar%20el%20formulario%20me%20gustar%C3%ADa%20saber%20como%20funciona%20mi%2010%%20de%20descuento%22"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-[#01e153] font-medium bg-black/50 backdrop-blur-sm rounded-lg p-4 border border-[#01e153]/30 block transition-all duration-300 hover:bg-[#01e153]/10 hover:border-[#01e153]/60 hover:scale-105 cursor-pointer"
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(1, 225, 83, 0.3)",
                "0 0 40px rgba(1, 225, 83, 0.5)",
                "0 0 20px rgba(1, 225, 83, 0.3)"
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            🎁 Te regalamos un <span className="underline font-bold">10% de descuento</span> y 2 ideas audaces para tu próximo evento, con rangos y setup
          </motion.a>

          {/* CTA Button - Ultra llamativo */}
          <motion.button
            onClick={onNext}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="tech-button text-xl px-12 py-4 font-bold uppercase tracking-wider relative overflow-hidden"
              animate={{
                boxShadow: isHovered 
                  ? "0 0 50px rgba(1, 225, 83, 0.8), 0 0 100px rgba(1, 225, 83, 0.4)"
                  : "0 0 30px rgba(1, 225, 83, 0.5)"
              }}
            >
              {/* Animated background effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#01e153] via-[#00ff5f] to-[#01e153]"
                animate={{
                  x: isHovered ? ["0%", "100%"] : "0%"
                }}
                transition={{
                  duration: 1,
                  repeat: isHovered ? Infinity : 0,
                  ease: "linear"
                }}
                style={{ width: "200%" }}
              />
              
              {/* Button text */}
              <span className="relative z-10 flex items-center gap-3">
                <Zap className="w-6 h-6" />
                EMPEZAR AHORA
                <Zap className="w-6 h-6" />
              </span>

              {/* Pulse rings */}
              {isHovered && (
                <>
                  <motion.div
                    className="absolute inset-0 border-2 border-[#01e153] rounded-lg"
                    animate={{
                      scale: [1, 1.2],
                      opacity: [0.5, 0]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                  />
                  <motion.div
                    className="absolute inset-0 border-2 border-[#01e153] rounded-lg"
                    animate={{
                      scale: [1, 1.3],
                      opacity: [0.3, 0]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: 0.2
                    }}
                  />
                </>
              )}
            </motion.div>
          </motion.button>

          <p className="text-sm text-gray-500 mt-4">
            Sin compromiso • Sin registro • 100% gratis
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}