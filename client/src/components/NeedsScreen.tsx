import { motion } from "framer-motion";
import { useState } from "react";

interface NeedsScreenProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

const budgetRanges = [
  { id: "< $500k", label: "< $500k", value: 0 },
  { id: "$500k–$1M", label: "$500k–$1M", value: 1 },
  { id: "$1M–$1.5M", label: "$1M–$1.5M", value: 2 },
  { id: "$1.5M–$2M", label: "$1.5M–$2M", value: 3 },
  { id: "$2M–$5M", label: "$2M–$5M", value: 4 },
  { id: "$5M+", label: "$5M+", value: 5 },
];

const budgetHelpers = {
  low: {
    title: "Soluciones que cumplen",
    items: ["Photo Point", "Ruleta básica", "Captura y entrega instantánea"],
    description: "Visibilidad simple y confiable."
  },
  mid: {
    title: "Adaptación + innovación",
    items: ["Overlays a medida", "IA generativa simple", "Sensores básicos", "Brazos robóticos demo"],
    description: ""
  },
  high: {
    title: "Diferenciación real",
    items: ["Hologramas interactivos", "Body tracking", "Avatares AI", "Experiencias únicas"],
    description: ""
  }
};

const activationTypes = [
  { 
    id: "entregable", 
    label: "Entregable", 
    icon: "fa-image",
    subtitle: "foto/video descargable, shareable"
  },
  { 
    id: "interactuar", 
    label: "Interactuar / jugar", 
    icon: "fa-gamepad",
    subtitle: "tótems, sensores, dinámicas"
  },
  { 
    id: "wow", 
    label: "Factor WOW", 
    icon: "fa-magic",
    subtitle: "holograma, robot, inmersión"
  },
  { 
    id: "mensaje", 
    label: "Transmitir mensaje", 
    icon: "fa-comment",
    subtitle: "storytelling, educación, valores"
  },
];

const painPoints = [
  { 
    id: "respuestas-lentas", 
    label: "Respuestas lentas",
    subtitle: "cotizaciones que nunca llegan"
  },
  { 
    id: "presupuesto-dispara", 
    label: "Presupuesto se dispara",
    subtitle: "precios poco claros, cambios de último minuto"
  },
  { 
    id: "calidad-no-cumple", 
    label: "Calidad no cumple",
    subtitle: "lo prometido ≠ lo entregado"
  },
  { 
    id: "tiempos-limite", 
    label: "Tiempos al límite",
    subtitle: "me estresa llegar a la hora"
  },
  { 
    id: "proveedor-poco-confiable", 
    label: "Proveedor poco confiable",
    subtitle: "se caen / llegan tarde"
  },
  { 
    id: "comunicacion-confusa", 
    label: "Comunicación confusa",
    subtitle: "cambios sin avisar"
  },
  { 
    id: "otro", 
    label: "Otro",
    subtitle: ""
  },
];

export default function NeedsScreen({ onNext, onBack }: NeedsScreenProps) {
  const [selectedBudget, setSelectedBudget] = useState(2);
  const [selectedActivations, setSelectedActivations] = useState<string[]>([]);
  const [selectedPains, setSelectedPains] = useState<string[]>([]);

  const toggleActivation = (id: string) => {
    if (selectedActivations.includes(id)) {
      setSelectedActivations(selectedActivations.filter(a => a !== id));
    } else if (selectedActivations.length < 2) {
      setSelectedActivations([...selectedActivations, id]);
    }
  };

  const togglePain = (id: string) => {
    if (selectedPains.includes(id)) {
      setSelectedPains(selectedPains.filter(p => p !== id));
    } else if (selectedPains.length < 2) {
      setSelectedPains([...selectedPains, id]);
    }
  };

  const getCurrentHelper = () => {
    if (selectedBudget <= 1) return budgetHelpers.low;
    if (selectedBudget <= 3) return budgetHelpers.mid;
    return budgetHelpers.high;
  };

  const canProceed = selectedActivations.length > 0 && selectedPains.length > 0;

  const handleNext = () => {
    if (canProceed) {
      onNext({
        budget: budgetRanges[selectedBudget].id,
        activationTypes: selectedActivations,
        painPoints: selectedPains,
      });
    }
  };

  const helper = getCurrentHelper();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Tech background with animated lines */}
      <div className="absolute inset-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-[#01e153] to-transparent"
            style={{ top: `${20 * (i + 1)}%` }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "linear",
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto p-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Volver
            </button>
            <div className="flex items-center gap-2">
              <span className="text-[#01e153] font-mono">2/3</span>
              <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#01e153] to-[#00ff5f]"
                  initial={{ width: "33%" }}
                  animate={{ width: "66%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold">Necesidad</h2>
        </motion.div>

        {/* Question 5: Budget */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl mb-4">Para tu proyecto típico, ¿cuánto asignas a ACTIVACIONES? (CLP)</h3>
          
          {/* Slider */}
          <div className="mb-6">
            <input
              type="range"
              min="0"
              max="5"
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider-tech"
              style={{
                background: `linear-gradient(to right, #01e153 0%, #01e153 ${(selectedBudget / 5) * 100}%, #374151 ${(selectedBudget / 5) * 100}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between mt-2">
              {budgetRanges.map((range, index) => (
                <button
                  key={range.id}
                  onClick={() => setSelectedBudget(index)}
                  className={`text-xs px-2 py-1 rounded transition-all ${
                    selectedBudget === index ? 'text-[#01e153] font-bold' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Helper Card */}
          <motion.div 
            key={helper.title}
            className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="text-[#01e153] font-semibold mb-2">{helper.title}</h4>
            <div className="flex flex-wrap gap-2 mb-2">
              {helper.items.map((item, i) => (
                <span key={i} className="text-sm text-gray-300">
                  {item}{i < helper.items.length - 1 ? " •" : ""}
                </span>
              ))}
            </div>
            {helper.description && (
              <p className="text-xs text-gray-400">{helper.description}</p>
            )}
          </motion.div>
        </motion.div>

        {/* Question 6: Activation Type */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">¿Qué tipo de activación tienes en mente?</h3>
            <span className="text-sm text-gray-400">
              Elige hasta 2 ({selectedActivations.length}/2)
            </span>
          </div>
          <p className="text-sm text-gray-400 mb-4">Si dudas, elige 2. Afinamos tus ideas con esto.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activationTypes.map((type) => (
              <motion.button
                key={type.id}
                onClick={() => toggleActivation(type.id)}
                disabled={!selectedActivations.includes(type.id) && selectedActivations.length >= 2}
                className={`tech-chip justify-start ${selectedActivations.includes(type.id) ? 'active' : ''} 
                  ${!selectedActivations.includes(type.id) && selectedActivations.length >= 2 ? 'opacity-50 cursor-not-allowed' : ''}`}
                whileHover={{ scale: !selectedActivations.includes(type.id) && selectedActivations.length >= 2 ? 1 : 1.02 }}
                whileTap={{ scale: !selectedActivations.includes(type.id) && selectedActivations.length >= 2 ? 1 : 0.98 }}
              >
                <i className={`fas ${type.icon} mr-3 text-lg`}></i>
                <div className="text-left flex-1">
                  <div>{type.label}</div>
                  <div className="text-xs text-gray-400">{type.subtitle}</div>
                </div>
                {selectedActivations.includes(type.id) && (
                  <i className="fas fa-check text-[#01e153] ml-2"></i>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Question 7: Pain Points */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Tus 2 principales dolores hoy</h3>
            <span className="text-sm text-gray-400">
              Elige hasta 2 ({selectedPains.length}/2)
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {painPoints.map((pain) => (
              <motion.button
                key={pain.id}
                onClick={() => togglePain(pain.id)}
                disabled={!selectedPains.includes(pain.id) && selectedPains.length >= 2}
                className={`tech-chip justify-start ${selectedPains.includes(pain.id) ? 'active' : ''} 
                  ${!selectedPains.includes(pain.id) && selectedPains.length >= 2 ? 'opacity-50 cursor-not-allowed' : ''}`}
                whileHover={{ scale: !selectedPains.includes(pain.id) && selectedPains.length >= 2 ? 1 : 1.02 }}
                whileTap={{ scale: !selectedPains.includes(pain.id) && selectedPains.length >= 2 ? 1 : 0.98 }}
              >
                <div className="text-left flex-1">
                  <div>{pain.label}</div>
                  {pain.subtitle && (
                    <div className="text-xs text-gray-400">{pain.subtitle}</div>
                  )}
                </div>
                {selectedPains.includes(pain.id) && (
                  <i className="fas fa-check text-[#01e153] ml-2"></i>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Next Button */}
        <motion.div 
          className="flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            onClick={handleNext}
            disabled={!canProceed}
            className={`tech-button px-8 py-3 ${!canProceed ? 'opacity-50 cursor-not-allowed' : ''}`}
            whileHover={canProceed ? { scale: 1.05 } : {}}
            whileTap={canProceed ? { scale: 0.95 } : {}}
          >
            Siguiente
            <i className="fas fa-arrow-right ml-2"></i>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}