import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const tips = [
  "Si el lugar no tiene buen internet, te proponemos opciones offline-friendly.",
  "¿Público alto flujo? Priorizamos activaciones de alto throughput.",
  "Farma/Gobierno: ideas compliance-ready.",
  "Stands pequeños: soluciones compactas y vistosas.",
  "Luz dura al mediodía? Priorizamos activaciones anti-glare que siguen brillando.",
  "Público tímido? Ideas one-tap sin cámaras a la vista para disparar participación.",
  "Sin rigging? Llevamos el wow al suelo: ilusiones ópticas y volumetría sin colgar.",
  "Privacidad estricta? Procesamos on-device y damos QR opt-in sin datos.",
  "Flujo intermitente? Micro-activaciones <30s para captar en ráfagas sin filas.",
  "Espacio mínimo? Sets plegables que pasan de 2×2m a show en 90 segundos.",
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [selectedTip] = useState(() => tips[Math.floor(Math.random() * tips.length)]);
  
  useEffect(() => {
    // Complete loading after 400-800ms
    const timeout = setTimeout(() => {
      onComplete();
    }, 400 + Math.random() * 400);
    
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      {/* Matrix-style background effect */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-[#01e153] text-xs font-mono opacity-20"
            style={{
              left: `${i * 5}%`,
              top: 0,
            }}
            animate={{
              y: ["0%", "100%"],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2,
            }}
          >
            {Array.from({ length: 20 }).map((_, j) => (
              <div key={j}>{Math.random() > 0.5 ? "1" : "0"}</div>
            ))}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center px-8 max-w-2xl">
        {/* Loading animation */}
        <motion.div className="mb-8">
          <div className="flex justify-center items-center gap-2 mb-4">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-3 h-3 bg-[#01e153] rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
          
          <motion.h3 
            className="text-2xl font-bold mb-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Procesando tu perfil...
          </motion.h3>
        </motion.div>

        {/* Skeleton loader */}
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-6 mb-6">
          <div className="space-y-3">
            <motion.div 
              className="h-4 bg-gray-800 rounded"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div 
              className="h-4 bg-gray-800 rounded w-3/4"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            />
            <motion.div 
              className="h-4 bg-gray-800 rounded w-5/6"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
            />
          </div>
        </div>

        {/* Tip */}
        <motion.div 
          className="bg-gray-900/30 border border-[#01e153]/20 rounded-lg p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-start gap-3">
            <i className="fas fa-lightbulb text-[#01e153] mt-1"></i>
            <p className="text-sm text-gray-300 text-left">{selectedTip}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}