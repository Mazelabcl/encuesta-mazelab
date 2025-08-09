import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import mazelabImage from "@assets/WhatsApp Image 2025-03-15 at 09.41.48_1754768469016.jpeg";

interface LoadingScreenProps {
  onComplete: () => void;
}

const tips = [
  {
    title: "MazeLab ha creado",
    fact: "+500 experiencias tecnológicas",
    detail: "En los últimos 3 años"
  },
  {
    title: "Nuestros clientes incluyen",
    fact: "Coca-Cola, Samsung, Movistar",
    detail: "Y más de 100 marcas líderes"
  },
  {
    title: "Tecnología de punta",
    fact: "AR, VR, AI, Hologramas",
    detail: "Todo integrado en una experiencia"
  },
  {
    title: "ROI promedio",
    fact: "3.5x de retorno",
    detail: "En engagement y conversión"
  }
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    // Rotate tips every 800ms
    const tipInterval = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % tips.length);
    }, 800);

    // Complete after 3.2 seconds (4 tips)
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => {
      clearInterval(tipInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        
        {/* Animated grid lines */}
        <div className="absolute inset-0 tech-grid opacity-30" />
        
        {/* Floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#01e153]"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* MazeLab Image - Marketing Visual */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <motion.img
              src={mazelabImage}
              alt="MazeLab Tech Creativity"
              className="w-64 h-64 object-cover rounded-2xl border-2 border-[#01e153]/50 shadow-2xl"
              animate={{
                boxShadow: [
                  "0 0 30px rgba(1, 225, 83, 0.3)",
                  "0 0 60px rgba(1, 225, 83, 0.5)",
                  "0 0 30px rgba(1, 225, 83, 0.3)"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />
            
            {/* Tech corners */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#01e153]" />
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[#01e153]" />
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[#01e153]" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-[#01e153]" />
          </div>
        </motion.div>

        {/* Loading text */}
        <motion.h2
          className="text-2xl font-bold text-white mb-4"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Procesando tu perfil
        </motion.h2>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-[#01e153] rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>

        {/* Rotating tips - Marketing content */}
        <motion.div
          key={currentTip}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-6"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-[#01e153] flex-shrink-0 mt-1" />
            <div className="text-left">
              <p className="text-sm text-gray-400 mb-1">{tips[currentTip].title}</p>
              <p className="text-xl font-semibold text-white mb-1">{tips[currentTip].fact}</p>
              <p className="text-sm text-gray-500">{tips[currentTip].detail}</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom tagline */}
        <motion.p
          className="text-[#01e153] font-medium mt-8"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Tech meets Creativity
        </motion.p>
      </div>
    </div>
  );
}