import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { 
  Zap, TrendingUp, Users, Calendar, 
  ArrowRight, Download, Phone, RefreshCw,
  CheckCircle, Sparkles
} from "lucide-react";

interface ResultsScreenProps {
  formData: any;
  onRestart: () => void;
}

export default function ResultsScreen({ formData, onRestart }: ResultsScreenProps) {
  
  useEffect(() => {
    // Trigger confetti celebration
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#01e153', '#00ff5f', '#ffffff']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#01e153', '#00ff5f', '#ffffff']
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // Generate personalized ideas based on form data
  const getPersonalizedIdeas = () => {
    const budget = formData.needs?.budget || 1000000;
    const activationType = formData.needs?.activationType || [];
    
    const ideas = [];
    
    // Idea 1: Based on budget and preferences
    if (budget < 3000000) {
      ideas.push({
        title: "Experiencia AR Interactiva",
        description: "Realidad aumentada personalizada para tu marca con gamificación",
        price: "$1.500.000 - $2.500.000 CLP",
        setup: "5-7 días",
        kpis: ["300+ interacciones/día", "85% engagement rate", "Viralización en RRSS"],
        features: ["App móvil personalizada", "Analytics en tiempo real", "Social sharing integrado"],
        impact: "Alto",
        roi: "3.2x"
      });
    } else {
      ideas.push({
        title: "Instalación Inmersiva 360°",
        description: "Experiencia multisensorial con proyección mapping y sonido envolvente",
        price: "$4.000.000 - $6.000.000 CLP",
        setup: "10-14 días",
        kpis: ["500+ visitantes/día", "92% satisfacción", "15min tiempo promedio"],
        features: ["Mapping projection", "Sensores de movimiento", "Experiencia personalizada"],
        impact: "Muy Alto",
        roi: "4.5x"
      });
    }
    
    // Idea 2: Based on pain points
    if (activationType.includes("engagement")) {
      ideas.push({
        title: "Social Wall Gamificado",
        description: "Pantalla LED gigante con integración de redes sociales y juegos",
        price: "$2.000.000 - $3.500.000 CLP",
        setup: "3-5 días",
        kpis: ["1000+ posts generados", "Alcance 50K+", "Trending topic potencial"],
        features: ["Hashtag tracking", "Concursos en vivo", "Premios instantáneos"],
        impact: "Alto",
        roi: "3.8x"
      });
    } else {
      ideas.push({
        title: "Photobooth AI Premium",
        description: "Cabina fotográfica con IA que transforma a los usuarios en personajes",
        price: "$800.000 - $1.500.000 CLP",
        setup: "1-2 días",
        kpis: ["200+ fotos/día", "90% sharing rate", "Base de datos calificada"],
        features: ["Filtros con IA", "Branding completo", "Email marketing integrado"],
        impact: "Medio-Alto",
        roi: "2.8x"
      });
    }
    
    return ideas;
  };

  const ideas = getPersonalizedIdeas();

  return (
    <div className="min-h-screen bg-black tech-grid relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Success header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-[#01e153] rounded-full mb-6"
          >
            <CheckCircle className="w-10 h-10 text-black" />
          </motion.div>
          
          <h1 className="text-4xl font-bold text-white mb-4">
            ¡Listo {formData.contact?.name?.split(' ')[0]}! 🎉
          </h1>
          
          <motion.div
            className="inline-block bg-gradient-to-r from-[#01e153] to-[#00ff5f] text-black font-bold px-6 py-3 rounded-full mb-4"
            animate={{
              boxShadow: [
                "0 0 20px rgba(1, 225, 83, 0.5)",
                "0 0 40px rgba(1, 225, 83, 0.7)",
                "0 0 20px rgba(1, 225, 83, 0.5)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            10% DE DESCUENTO ACTIVADO
          </motion.div>
          
          <p className="text-xl text-gray-300">
            Aquí están tus 2 ideas personalizadas para {formData.contact?.company}
          </p>
        </motion.div>

        {/* Ideas Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {ideas.map((idea, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-[#01e153]/30 rounded-xl p-6 hover:border-[#01e153] transition-all"
            >
              {/* Idea header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[#01e153] text-sm font-semibold">IDEA {index + 1}</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{idea.title}</h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400">ROI Estimado</span>
                  <p className="text-[#01e153] font-bold text-lg">{idea.roi}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-6">{idea.description}</p>

              {/* Price and setup */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-black/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-[#01e153]" />
                    <span className="text-xs text-gray-400">Inversión</span>
                  </div>
                  <p className="text-white font-semibold">{idea.price}</p>
                </div>
                <div className="bg-black/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-[#01e153]" />
                    <span className="text-xs text-gray-400">Setup</span>
                  </div>
                  <p className="text-white font-semibold">{idea.setup}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm text-gray-400 mb-2">Incluye:</h4>
                <ul className="space-y-1">
                  {idea.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <Sparkles className="w-3 h-3 text-[#01e153]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* KPIs */}
              <div className="border-t border-gray-800 pt-4">
                <h4 className="text-sm text-gray-400 mb-2">KPIs esperados:</h4>
                <div className="flex flex-wrap gap-2">
                  {idea.kpis.map((kpi, idx) => (
                    <span key={idx} className="text-xs bg-[#01e153]/20 text-[#01e153] px-2 py-1 rounded">
                      {kpi}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact indicator */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-gray-400">Impacto: {idea.impact}</span>
                <button className="text-[#01e153] text-sm font-semibold hover:underline flex items-center gap-1">
                  Ver más detalles
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-8 text-center border border-[#01e153]/30"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            ¿Listo para hacer tu evento inolvidable?
          </h2>
          <p className="text-gray-300 mb-6">
            Nuestro equipo te contactará en las próximas 24 horas con una propuesta detallada
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="tech-button px-8 py-3 flex items-center justify-center gap-2 text-lg font-semibold"
            >
              <Phone className="w-5 h-5" />
              Agendar llamada ahora
            </motion.button>
            
            <button className="tech-button-secondary px-8 py-3 flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Descargar propuesta PDF
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <p className="text-sm text-gray-400 mb-2">
              ¿Quieres explorar más ideas?
            </p>
            <button
              onClick={onRestart}
              className="text-[#01e153] font-semibold hover:underline flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-4 h-4" />
              Hacer otro diagnóstico
            </button>
          </div>
        </motion.div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-50">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">+500 eventos realizados</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">Tecnología de punta</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-gray-400" />
            <span className="text-sm text-gray-400">100% satisfacción</span>
          </div>
        </div>
      </div>
    </div>
  );
}