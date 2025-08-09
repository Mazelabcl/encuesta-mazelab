import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Zap } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
  showProgress?: boolean;
  aiProcessing?: boolean;
}

const tips = [
  {
    title: "Analizando tu perfil",
    fact: "Identificando oportunidades únicas",
    detail: "Basado en tu sector y objetivos",
    icon: Brain
  },
  {
    title: "Generando ideas creativas",
    fact: "Con tecnología de vanguardia",
    detail: "AR, VR, AI y experiencias inmersivas",
    icon: Zap
  },
  {
    title: "Calculando ROI personalizado",
    fact: "Para maximizar tu inversión",
    detail: "Basado en casos de éxito similares",
    icon: Sparkles
  },
  {
    title: "Optimizando propuesta",
    fact: "Ideas listas para implementar",
    detail: "Con setup y KPIs definidos",
    icon: Brain
  }
];

export default function LoadingScreen({ onComplete, showProgress = false, aiProcessing = false }: LoadingScreenProps) {
  const [currentTip, setCurrentTip] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (aiProcessing && showProgress) {
      // AI Processing mode: 7.5 seconds with progress bar
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setTimeout(onComplete, 500); // Small delay after completion
            return 100;
          }
          return prev + 1.33; // 100% in 7.5 seconds (1.33% every 100ms)
        });
      }, 100);

      // Rotate tips slower for AI processing
      const tipInterval = setInterval(() => {
        setCurrentTip(prev => (prev + 1) % tips.length);
      }, 1500);

      return () => {
        clearInterval(progressInterval);
        clearInterval(tipInterval);
      };
    } else {
      // Quick transition mode: 1.5 seconds
      const tipInterval = setInterval(() => {
        setCurrentTip(prev => (prev + 1) % tips.length);
      }, 1500);

      const completeTimeout = setTimeout(() => {
        onComplete();
      }, 1500);

      return () => {
        clearInterval(tipInterval);
        clearTimeout(completeTimeout);
      };
    }
  }, [onComplete, showProgress, aiProcessing]);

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
        {/* AI Processing Visual */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative w-64 h-64 mx-auto">
            {/* Background video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover rounded-full border-2 border-[#01e153]"
              style={{ mixBlendMode: 'screen', opacity: 0.9 }}
              onError={(e) => console.error('Video error:', e)}
            >
              <source src="/attached_assets/Loop%20AF_1754771904448.mp4" type="video/mp4" />
              <source src="/attached_assets/Loop AF_1754771904448.mp4" type="video/mp4" />
            </video>
            
            {/* Central MazeLab Logo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-4xl font-bold text-white bg-gray-900/80 px-6 py-3 rounded-xl border border-[#01e153]/30"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(1, 225, 83, 0.3)",
                    "0 0 40px rgba(1, 225, 83, 0.6)",
                    "0 0 20px rgba(1, 225, 83, 0.3)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                MazeLab
              </motion.div>
            </div>
            
            {/* Rotating rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 border-2 border-[#01e153]/20 rounded-full"
                style={{
                  width: `${(i + 1) * 80}px`,
                  height: `${(i + 1) * 80}px`,
                  margin: `${(3 - i) * 40}px auto`,
                }}
                animate={{
                  rotate: 360,
                  opacity: [0.2, 0.8, 0.2]
                }}
                transition={{
                  rotate: {
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: "linear"
                  },
                  opacity: {
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.5
                  }
                }}
              />
            ))}
            
            {/* AI Data points */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-[#01e153] rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  transformOrigin: `0 ${100 + i * 20}px`,
                }}
                animate={{
                  rotate: 360,
                  scale: [0.5, 1.5, 0.5],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{
                  rotate: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.2
                  },
                  scale: {
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3
                  },
                  opacity: {
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25
                  }
                }}
              />
            ))}
            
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
          {aiProcessing ? "Generando ideas personalizadas con IA" : "Procesando tu perfil"}
        </motion.h2>

        {/* Progress bar for AI processing */}
        {showProgress && aiProcessing && (
          <div className="mb-6">
            <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#01e153] to-[#00ff66] rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
            <p className="text-sm text-gray-400 mt-2">{Math.round(progress)}% completado</p>
          </div>
        )}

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

        {/* AI Processing tips */}
        <motion.div
          key={currentTip}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-6"
        >
          <div className="flex items-start gap-3">
            {(() => {
              const IconComponent = tips[currentTip].icon;
              return IconComponent ? <IconComponent className="w-6 h-6 text-[#01e153] flex-shrink-0 mt-1" /> : null;
            })()}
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