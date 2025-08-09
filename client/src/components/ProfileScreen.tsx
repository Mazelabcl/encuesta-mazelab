import { motion } from "framer-motion";
import { useState } from "react";

interface ProfileScreenProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

const buyerPersonas = [
  { id: "marketing", label: "Marketing / Brand", icon: "fa-bullhorn", subtitle: "(empresa)" },
  { id: "rrhh", label: "RRHH / Internas", icon: "fa-users", subtitle: "" },
  { id: "agencia", label: "Agencia BTL", icon: "fa-lightbulb", subtitle: "/ Experiencial" },
  { id: "productora", label: "Productora integral", icon: "fa-video", subtitle: "" },
  { id: "freelance", label: "Freelance", icon: "fa-user-tie", subtitle: "/ Consultor" },
  { id: "otro", label: "Otro", icon: "fa-ellipsis-h", subtitle: "" },
];

const eventTypes = [
  { id: "grandes", label: "Grandes eventos", icon: "fa-star" },
  { id: "btl", label: "BTL", icon: "fa-bullseye" },
  { id: "fiestas", label: "Fiestas de fin de año", icon: "fa-champagne-glasses" },
  { id: "internos", label: "Eventos internos", icon: "fa-building" },
  { id: "stands", label: "Stands", icon: "fa-store" },
  { id: "congresos", label: "Congresos", icon: "fa-microphone" },
  { id: "otro", label: "Otro", icon: "fa-ellipsis-h" },
];

const sectors = [
  { id: "corporativo", label: "Corporativo", subtitle: "(Marketing/Brand)" },
  { id: "retail", label: "Trade / Retail", subtitle: "(PDV)" },
  { id: "rrhh", label: "RRHH / Interno", subtitle: "" },
  { id: "salud", label: "Salud & Farma", subtitle: "" },
  { id: "educacion", label: "Educación", subtitle: "" },
  { id: "gobierno", label: "Gobierno & ONG", subtitle: "" },
  { id: "entretenimiento", label: "Entretenimiento & Deportes", subtitle: "" },
  { id: "tech", label: "Tecnología / B2B", subtitle: "(Ferias & SaaS)" },
  { id: "otro", label: "Otro", subtitle: "" },
];

const projectVolumes = [
  { id: "1-3", label: "1–3" },
  { id: "4-8", label: "4–8" },
  { id: "9-15", label: "9–15" },
  { id: "16-25", label: "16–25" },
  { id: "25+", label: "25+" },
];

export default function ProfileScreen({ onNext, onBack }: ProfileScreenProps) {
  const [selectedPersona, setSelectedPersona] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedVolume, setSelectedVolume] = useState("");

  const toggleSector = (sectorId: string) => {
    if (selectedSectors.includes(sectorId)) {
      setSelectedSectors(selectedSectors.filter(s => s !== sectorId));
    } else if (selectedSectors.length < 3) {
      setSelectedSectors([...selectedSectors, sectorId]);
    }
  };

  const canProceed = selectedPersona && selectedEvent && selectedVolume;

  const handleNext = () => {
    if (canProceed) {
      onNext({
        buyerPersona: selectedPersona,
        eventType: selectedEvent,
        sectors: selectedSectors,
        monthlyProjects: selectedVolume,
      });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Tech background effect */}
      <div className="absolute inset-0 tech-bg opacity-10" />
      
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
              <span className="text-[#01e153] font-mono">1/3</span>
              <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#01e153] to-[#00ff5f]"
                  initial={{ width: "0%" }}
                  animate={{ width: "33%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold">Perfil</h2>
        </motion.div>

        {/* Question 1: Buyer Persona */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xl mb-4">¿Con qué perfil te identificas más?</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {buyerPersonas.map((persona) => (
              <motion.button
                key={persona.id}
                onClick={() => setSelectedPersona(persona.id)}
                className={`tech-chip ${selectedPersona === persona.id ? 'active' : ''}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <i className={`fas ${persona.icon} mr-3 text-lg`}></i>
                <div className="text-left">
                  <div>{persona.label}</div>
                  {persona.subtitle && (
                    <div className="text-xs text-gray-400">{persona.subtitle}</div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Question 2: Event Type */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xl mb-4">¿Qué tipo de eventos realizas con mayor frecuencia?</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {eventTypes.map((event) => (
              <motion.button
                key={event.id}
                onClick={() => setSelectedEvent(event.id)}
                className={`tech-chip ${selectedEvent === event.id ? 'active' : ''}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <i className={`fas ${event.icon} mr-3`}></i>
                {event.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Question 3: Sectors */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl">Sectores</h3>
            <span className="text-sm text-gray-400">
              Opcional pero recomendado ({selectedSectors.length}/3)
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {sectors.map((sector) => (
              <motion.button
                key={sector.id}
                onClick={() => toggleSector(sector.id)}
                disabled={!selectedSectors.includes(sector.id) && selectedSectors.length >= 3}
                className={`tech-chip ${selectedSectors.includes(sector.id) ? 'active' : ''} 
                  ${!selectedSectors.includes(sector.id) && selectedSectors.length >= 3 ? 'opacity-50 cursor-not-allowed' : ''}`}
                whileHover={{ scale: !selectedSectors.includes(sector.id) && selectedSectors.length >= 3 ? 1 : 1.02 }}
                whileTap={{ scale: !selectedSectors.includes(sector.id) && selectedSectors.length >= 3 ? 1 : 0.98 }}
              >
                <div className="text-left flex-1">
                  <div>{sector.label}</div>
                  {sector.subtitle && (
                    <div className="text-xs text-gray-400">{sector.subtitle}</div>
                  )}
                </div>
                {selectedSectors.includes(sector.id) && (
                  <i className="fas fa-check text-[#01e153] ml-2"></i>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Question 4: Project Volume */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl mb-4">¿Cuántos proyectos manejas al mes?</h3>
          <div className="flex flex-wrap gap-3">
            {projectVolumes.map((volume) => (
              <motion.button
                key={volume.id}
                onClick={() => setSelectedVolume(volume.id)}
                className={`tech-chip inline-flex ${selectedVolume === volume.id ? 'active' : ''}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {volume.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Next Button */}
        <motion.div 
          className="flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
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