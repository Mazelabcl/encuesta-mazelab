import { motion } from "framer-motion";

interface WelcomeStepProps {
  onNext: () => void;
}

export default function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="relative px-8 py-12 text-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-8 gap-4 h-full">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="bg-black rounded"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      {/* MazeLab Logo */}
      <motion.div
        className="relative mb-8"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-32 h-16 mx-auto mb-4 bg-black rounded-lg flex items-center justify-center tech-border tech-glow">
          <div className="text-white font-bold text-lg">
            <span>MAZE</span><span style={{color: '#01e153'}}>LAB</span>
          </div>
        </div>
        <h1 className="text-5xl font-display font-bold text-white tracking-tight">
          MAZE<span className="text-green-400" style={{color: '#01e153'}}>LAB</span>
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-green-400 mx-auto mt-2 tech-glow" style={{background: 'linear-gradient(90deg, #01e153 0%, #00ff5a 100%)'}}></div>
      </motion.div>

      {/* Welcome Message */}
      <div className="relative space-y-6 max-w-lg mx-auto">
        <h2 className="text-2xl font-display font-semibold text-white">
          Diagnóstico de Necesidades 2025
        </h2>
        <p className="text-lg text-green-300 leading-relaxed">
          Ayúdanos a conocerte mejor para ofrecerte las activaciones tecnológicas perfectas para tus eventos.
        </p>

        <motion.div
          className="bg-zinc-900/80 rounded-xl p-6 text-left tech-border"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-semibold text-white mb-3 flex items-center">
            <i className="fas fa-rocket mr-2" style={{color: '#01e153'}}></i>
            Más de 50 activaciones disponibles
          </h3>
          <ul className="space-y-2 text-green-200">
            <li className="flex items-center">
              <i className="fas fa-check mr-2" style={{color: '#01e153'}}></i>
              Hologramas y Realidad Virtual
            </li>
            <li className="flex items-center">
              <i className="fas fa-check mr-2" style={{color: '#01e153'}}></i>
              Photo Points y Glambot
            </li>
            <li className="flex items-center">
              <i className="fas fa-check mr-2" style={{color: '#01e153'}}></i>
              Totems Interactivos
            </li>
            <li className="flex items-center">
              <i className="fas fa-check mr-2" style={{color: '#01e153'}}></i>
              Activaciones personalizadas
            </li>
          </ul>
        </motion.div>

        <motion.button
          onClick={onNext}
          className="w-full text-black font-semibold py-4 px-8 rounded-xl transition-all duration-300 tech-glow"
          style={{
            background: 'linear-gradient(135deg, #01e153 0%, #00ff5a 100%)',
          }}
          whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(1, 225, 83, 0.5)" }}
          whileTap={{ scale: 0.98 }}
          data-testid="button-start-form"
        >
          <span className="flex items-center justify-center">
            Comenzar Diagnóstico
            <i className="fas fa-arrow-right ml-2"></i>
          </span>
        </motion.button>

        <p className="text-sm text-green-400">
          ⏱️ Tiempo estimado: 3-5 minutos
        </p>
      </div>
    </div>
  );
}