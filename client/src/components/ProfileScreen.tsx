import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, Users, Building2, Package, 
  ChevronLeft, ChevronRight, Award, Briefcase 
} from "lucide-react";

interface ProfileScreenProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function ProfileScreen({ onNext, onBack }: ProfileScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({
    buyerPersona: "",
    eventType: [] as string[],
    sectors: [] as string[],
    projectVolume: ""
  });

  const questions = [
    {
      id: "buyerPersona",
      title: "¿Cuál es tu rol?",
      type: "single",
      options: [
        { value: "marketing", label: "Marketing Manager", icon: Award },
        { value: "eventos", label: "Coordinador de Eventos", icon: Calendar },
        { value: "compras", label: "Jefe de Compras", icon: Package },
        { value: "gerencia", label: "Gerencia General", icon: Briefcase }
      ]
    },
    {
      id: "eventType",
      title: "¿Qué tipo de eventos realizas con mayor frecuencia?",
      type: "multiple",
      options: [
        { value: "corporativo", label: "Eventos Corporativos", icon: Building2 },
        { value: "marketing", label: "Activaciones de Marketing", icon: Award },
        { value: "ferias", label: "Ferias y Exposiciones", icon: Users },
        { value: "lanzamientos", label: "Lanzamientos de Producto", icon: Package }
      ]
    },
    {
      id: "sectors",
      title: "¿En qué sectores operas?",
      type: "multiple",
      options: [
        { value: "retail", label: "Retail", icon: Building2 },
        { value: "banca", label: "Banca y Finanzas", icon: Briefcase },
        { value: "tecnologia", label: "Tecnología", icon: Award },
        { value: "consumo", label: "Consumo Masivo", icon: Package }
      ]
    },
    {
      id: "projectVolume",
      title: "¿Cuántos proyectos de activación realizas al año?",
      type: "single",
      options: [
        { value: "1-5", label: "1-5 proyectos", icon: Package },
        { value: "6-12", label: "6-12 proyectos", icon: Package },
        { value: "13-24", label: "13-24 proyectos", icon: Package },
        { value: "25+", label: "Más de 25", icon: Package }
      ]
    }
  ];

  const handleAnswer = (questionId: string, value: string) => {
    const question = questions[currentQuestion];
    
    if (question.type === "single") {
      setAnswers(prev => ({ ...prev, [questionId]: value }));
      // Auto-advance to next question ONLY if not last question
      if (currentQuestion < questions.length - 1) {
        setTimeout(() => {
          setCurrentQuestion(prev => prev + 1);
        }, 300);
      }
    } else {
      // Multiple selection
      setAnswers(prev => {
        const current = prev[questionId as keyof typeof prev] as string[];
        const updated = current.includes(value)
          ? current.filter(v => v !== value)
          : [...current, value];
        return { ...prev, [questionId]: updated };
      });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Map the data to match the schema field names
      onNext({
        buyerPersona: answers.buyerPersona,
        eventType: answers.eventType.join(','), // Convert array to string
        sectors: answers.sectors,
        monthlyProjects: answers.projectVolume
      });
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else {
      onBack();
    }
  };

  const isCurrentQuestionAnswered = () => {
    const question = questions[currentQuestion];
    const answer = answers[question.id as keyof typeof answers];
    if (question.type === "single") {
      return !!answer;
    } else {
      return Array.isArray(answer) && answer.length > 0;
    }
  };

  // Calculate progress based on answered questions, not current position
  const getAnsweredCount = () => {
    let count = 0;
    if (answers.buyerPersona) count++;
    if (answers.eventType.length > 0) count++;
    if (answers.sectors.length > 0) count++;
    if (answers.projectVolume) count++;
    return count;
  };
  
  const progress = (getAnsweredCount() / questions.length) * 100;

  return (
    <div className="min-h-screen bg-black tech-grid relative overflow-hidden flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        {/* Progress bar at top */}
        <div className="absolute top-8 left-6 right-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Paso 1 de 3</span>
            <span className="text-sm text-[#01e153]">{Math.round(progress)}% completado</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#01e153] to-[#00ff5f]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Question content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="mt-24"
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                {questions[currentQuestion].title}
              </h2>
              <p className="text-gray-400">
                {questions[currentQuestion].type === "multiple" 
                  ? "Puedes seleccionar múltiples opciones"
                  : "Selecciona una opción"}
              </p>
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {questions[currentQuestion].options.map((option) => {
                const Icon = option.icon;
                const isSelected = questions[currentQuestion].type === "single"
                  ? answers[questions[currentQuestion].id as keyof typeof answers] === option.value
                  : (answers[questions[currentQuestion].id as keyof typeof answers] as string[])?.includes(option.value);

                return (
                  <motion.button
                    key={option.value}
                    onClick={() => handleAnswer(questions[currentQuestion].id, option.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      tech-chip p-6 text-left transition-all
                      ${isSelected ? 'active' : ''}
                    `}
                  >
                    <div className="flex items-start gap-4">
                      <Icon className={`w-6 h-6 ${isSelected ? 'text-[#01e153]' : 'text-gray-400'}`} />
                      <div>
                        <h3 className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                          {option.label}
                        </h3>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between">
              <button
                onClick={handlePrev}
                className="tech-button-secondary px-6 py-3 flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Anterior
              </button>

              {(questions[currentQuestion].type === "multiple" || 
                (questions[currentQuestion].type === "single" && currentQuestion === questions.length - 1)) && (
                <button
                  onClick={handleNext}
                  disabled={!isCurrentQuestionAnswered()}
                  className="tech-button px-6 py-3 flex items-center gap-2"
                >
                  {currentQuestion === questions.length - 1 ? 'Continuar' : 'Siguiente'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Question counter */}
            <div className="flex justify-center mt-8 gap-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentQuestion 
                      ? 'bg-[#01e153] w-8' 
                      : index < currentQuestion 
                        ? 'bg-[#01e153]/50' 
                        : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}