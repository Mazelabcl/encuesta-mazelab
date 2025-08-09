import { motion } from "framer-motion";
import { useState } from "react";
import confetti from 'canvas-confetti';
import { useEffect } from "react";

interface ResultsScreenProps {
  formData: any;
  onRestart: () => void;
}

interface IdeaCard {
  id: string;
  name: string;
  icon: string;
  value: string;
  priceRange: string;
  setup: string;
  footprint: string;
  flags: string[];
  kpi: string;
}

// Generate ideas based on user profile
function generateIdeas(formData: any): IdeaCard[] {
  const ideas: IdeaCard[] = [];
  
  // Idea generation logic based on budget and preferences
  const budget = formData.needs?.budget || "< $500k";
  const activationTypes = formData.needs?.activationTypes || [];
  
  if (budget.includes("$5M") || budget.includes("$2M")) {
    // High budget ideas
    ideas.push({
      id: "1",
      name: "Holograma Interactivo AI",
      icon: "fa-cube",
      value: "Avatar holográfico que conversa con asistentes usando IA generativa",
      priceRange: "$3.5M - $4.5M CLP",
      setup: "4 horas",
      footprint: "4×4m",
      flags: ["Internet", "Rigging", "Espacio"],
      kpi: "500+ interacciones/día"
    });
    
    ideas.push({
      id: "2",
      name: "Body Tracking Experience",
      icon: "fa-person-running",
      value: "Juego inmersivo con seguimiento corporal y efectos en tiempo real",
      priceRange: "$2.8M - $3.2M CLP",
      setup: "3 horas",
      footprint: "5×3m",
      flags: ["Espacio", "Offline OK"],
      kpi: "300 UGC/día"
    });
  } else if (budget.includes("$1M") || budget.includes("$1.5M")) {
    // Mid budget ideas
    ideas.push({
      id: "1",
      name: "Photo Booth AI Creativo",
      icon: "fa-camera",
      value: "Genera fondos únicos con IA y efectos AR personalizados",
      priceRange: "$1.2M - $1.8M CLP",
      setup: "2 horas",
      footprint: "3×3m",
      flags: ["Internet", "Offline OK"],
      kpi: "400 fotos/día"
    });
    
    ideas.push({
      id: "2",
      name: "Ruleta Digital Premium",
      icon: "fa-circle-notch",
      value: "Ruleta LED con mecánicas gamificadas y premios instantáneos",
      priceRange: "$900k - $1.3M CLP",
      setup: "1.5 horas",
      footprint: "2×2m",
      flags: ["Offline OK"],
      kpi: "600 participaciones/día"
    });
  } else {
    // Low budget ideas
    ideas.push({
      id: "1",
      name: "Captura & Share Express",
      icon: "fa-share-nodes",
      value: "Sistema rápido de captura con QR y entrega instantánea",
      priceRange: "$400k - $700k CLP",
      setup: "1 hora",
      footprint: "2×2m",
      flags: ["Internet", "Offline OK"],
      kpi: "800 capturas/día"
    });
    
    ideas.push({
      id: "2",
      name: "Trivia Touch Interactiva",
      icon: "fa-hand-pointer",
      value: "Pantalla táctil con trivia personalizada y premios",
      priceRange: "$350k - $500k CLP",
      setup: "45 min",
      footprint: "1×1m",
      flags: ["Offline OK"],
      kpi: "500 jugadores/día"
    });
  }
  
  return ideas;
}

export default function ResultsScreen({ formData, onRestart }: ResultsScreenProps) {
  const [ideas] = useState(() => generateIdeas(formData));
  const [showCase, setShowCase] = useState(false);
  
  useEffect(() => {
    // Trigger confetti animation
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#01e153', '#00ff5f', '#ffffff']
    });
  }, []);

  const handleDownloadPDF = () => {
    // In a real app, this would generate and download a PDF
    alert("PDF con las ideas será generado y descargado");
  };

  const handleSendEmail = () => {
    // In a real app, this would send an email
    alert(`Ideas enviadas a ${formData.contact?.email}`);
  };

  const handleScheduleMeeting = () => {
    // In a real app, this would open a calendar link
    window.open("https://calendly.com/mazelab", "_blank");
  };

  const handleViewCase = () => {
    setShowCase(true);
  };

  if (showCase) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setShowCase(false)}
            className="text-gray-400 hover:text-white mb-6"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Volver a las ideas
          </button>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-8"
          >
            <h2 className="text-3xl font-bold mb-4 text-[#01e153]">
              Caso de Éxito: Evento Corporativo Banco
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">El Desafío</h3>
                <p className="text-gray-300">
                  Evento anual para 500 ejecutivos. Necesitaban una activación que combinara 
                  tecnología y engagement, manteniendo la elegancia corporativa.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">La Solución</h3>
                <p className="text-gray-300">
                  Implementamos un Holograma AI interactivo del CEO que respondía preguntas 
                  en tiempo real, combinado con photo booth AR temático.
                </p>
              </div>
            </div>
            
            <div className="bg-gray-800/50 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Resultados</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-[#01e153]">92%</div>
                  <div className="text-sm text-gray-400">Satisfacción</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#01e153]">450+</div>
                  <div className="text-sm text-gray-400">Interacciones</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#01e153]">1.2K</div>
                  <div className="text-sm text-gray-400">Contenidos generados</div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleScheduleMeeting}
                className="tech-button px-6 py-3"
              >
                Quiero algo similar
                <i className="fas fa-arrow-right ml-2"></i>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated success background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#01e153]/10 to-transparent"
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        />
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto p-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 bg-[#01e153] rounded-full flex items-center justify-center mx-auto">
              <i className="fas fa-check text-black text-3xl"></i>
            </div>
          </motion.div>
          
          <h1 className="text-4xl font-bold mb-2">Tus 2 ideas para empezar ya</h1>
          <p className="text-gray-400">
            Ajustadas a tu perfil y rango. Te las enviamos por email.
          </p>
        </motion.div>

        {/* Idea Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {ideas.map((idea, index) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.2 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-lg p-6 hover:border-[#01e153]/50 transition-all"
            >
              {/* Idea Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#01e153]/20 rounded-lg flex items-center justify-center">
                    <i className={`fas ${idea.icon} text-[#01e153] text-xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold">{idea.name}</h3>
                </div>
              </div>

              {/* Value Proposition */}
              <p className="text-gray-300 mb-4">{idea.value}</p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Rango CLP</div>
                  <div className="text-sm font-semibold text-[#01e153]">{idea.priceRange}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Setup</div>
                  <div className="text-sm font-semibold">{idea.setup}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Footprint</div>
                  <div className="text-sm font-semibold">{idea.footprint}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">KPI sugerido</div>
                  <div className="text-sm font-semibold">{idea.kpi}</div>
                </div>
              </div>

              {/* Flags */}
              <div className="flex flex-wrap gap-2">
                {idea.flags.map((flag) => (
                  <span
                    key={flag}
                    className="text-xs px-2 py-1 bg-gray-800 rounded-full text-gray-400"
                  >
                    {flag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <button
            onClick={handleDownloadPDF}
            className="tech-button-secondary px-6 py-3"
          >
            <i className="fas fa-download mr-2"></i>
            Descargar resumen (PDF)
          </button>
          
          <button
            onClick={handleSendEmail}
            className="tech-button-secondary px-6 py-3"
          >
            <i className="fas fa-envelope mr-2"></i>
            Enviarme por email
          </button>
          
          <button
            onClick={handleScheduleMeeting}
            className="tech-button px-6 py-3"
          >
            <i className="fas fa-calendar mr-2"></i>
            Agendar 15 min
          </button>
          
          <button
            onClick={handleViewCase}
            className="tech-button-secondary px-6 py-3"
          >
            <i className="fas fa-briefcase mr-2"></i>
            Ver 1 caso {formData.profile?.sectors?.[0] ? "de mi sector" : "destacado"}
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-gray-500 text-sm mb-4">
            ¿Quieres explorar más opciones?
          </p>
          <button
            onClick={onRestart}
            className="text-[#01e153] hover:text-[#00ff5f] transition-colors"
          >
            Comenzar de nuevo
            <i className="fas fa-redo ml-2"></i>
          </button>
        </motion.div>
      </div>
    </div>
  );
}