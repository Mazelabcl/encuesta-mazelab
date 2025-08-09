import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  DollarSign, Target, AlertCircle, ChevronLeft, 
  ChevronRight, Sparkles, Zap, Rocket, Lightbulb,
  TrendingUp, Info
} from "lucide-react";

interface NeedsScreenProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function NeedsScreen({ onNext, onBack }: NeedsScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({
    budget: 500000,
    activationType: [] as string[],
    painPoints: [] as string[]
  });

  const questions = [
    {
      id: "budget",
      title: "Para tu proyecto típico, ¿cuánto asignas a ACTIVACIONES? (CLP)",
      type: "slider",
      min: 100000,
      max: 10000000,
      step: 100000
    },
    {
      id: "activationType",
      title: "¿Qué tipo de activación buscas?",
      type: "multiple",
      options: [
        { value: "interactivo", label: "Experiencias Interactivas", icon: Sparkles, description: "Juegos, realidad virtual, touchscreens" },
        { value: "impacto", label: "Alto Impacto Visual", icon: Zap, description: "Pantallas LED, mapping, hologramas" },
        { value: "engagement", label: "Engagement Digital", icon: Rocket, description: "Redes sociales, apps, gamificación" },
        { value: "creatividad", label: "Creatividad Pura", icon: Lightbulb, description: "Instalaciones artísticas, performances" }
      ]
    },
    {
      id: "painPoints",
      title: "¿Cuáles son tus principales desafíos?",
      type: "multiple",
      options: [
        { value: "roi", label: "Medir el ROI", icon: TrendingUp, description: "Demostrar resultados tangibles" },
        { value: "audiencia", label: "Conectar con la audiencia", icon: Target, description: "Generar engagement real" },
        { value: "innovacion", label: "Ser innovador", icon: Sparkles, description: "Destacar de la competencia" },
        { value: "presupuesto", label: "Optimizar presupuesto", icon: DollarSign, description: "Hacer más con menos" }
      ]
    }
  ];

  const formatBudget = (value: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const getBudgetHelper = (budget: number) => {
    if (budget < 1000000) {
      return {
        title: "Presupuesto Starter",
        description: "Ideal para activaciones tácticas y pruebas piloto",
        ideas: ["Photobooth interactivo", "Activación con tablets", "Mini experiencia VR"]
      };
    } else if (budget < 3000000) {
      return {
        title: "Presupuesto Medium",
        description: "Perfecto para activaciones de impacto medio",
        ideas: ["Pantalla LED interactiva", "Juego digital personalizado", "Experiencia AR completa"]
      };
    } else if (budget < 6000000) {
      return {
        title: "Presupuesto Premium",
        description: "Para activaciones de alto impacto",
        ideas: ["Instalación inmersiva", "Experiencia VR multiusuario", "Mapping interactivo"]
      };
    } else {
      return {
        title: "Presupuesto Enterprise",
        description: "Activaciones de máximo impacto y alcance",
        ideas: ["Experiencia 360°", "Instalación tecnológica completa", "Activación multicanal integrada"]
      };
    }
  };

  const handleAnswer = (questionId: string, value: any) => {
    const question = questions[currentQuestion];
    
    if (question.type === "slider") {
      setAnswers(prev => ({ ...prev, [questionId]: value }));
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
        budget: String(answers.budget), // Convert number to string
        activationTypes: answers.activationType,
        painPoints: answers.painPoints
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
    if (question.type === "slider") {
      return true; // Slider always has a value
    } else {
      return Array.isArray(answer) && answer.length > 0;
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const budgetHelper = getBudgetHelper(answers.budget);

  return (
    <div className="min-h-screen bg-black tech-grid relative overflow-hidden flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        {/* Progress bar at top */}
        <div className="absolute top-8 left-6 right-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Paso 2 de 3</span>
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
            </div>

            {/* Render based on question type */}
            {questions[currentQuestion].type === "slider" ? (
              <div className="space-y-6">
                {/* Budget indicator with clear distinction */}
                <div className="bg-gray-900/50 backdrop-blur-sm border-2 border-[#01e153] rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-6 h-6 text-[#01e153]" />
                      <span className="text-sm text-gray-400 uppercase tracking-wider">Tu presupuesto</span>
                    </div>
                    <Info className="w-5 h-5 text-gray-400" />
                  </div>
                  
                  <div className="text-4xl font-bold text-[#01e153] mb-6">
                    {formatBudget(answers.budget)}
                  </div>

                  {/* Slider with clear visual distinction */}
                  <div className="relative">
                    <input
                      type="range"
                      min={questions[currentQuestion].min}
                      max={questions[currentQuestion].max}
                      step={questions[currentQuestion].step}
                      value={answers.budget}
                      onChange={(e) => handleAnswer("budget", parseInt(e.target.value))}
                      className="w-full h-3 bg-gray-800 rounded-lg appearance-none cursor-pointer slider-tech"
                      style={{
                        background: `linear-gradient(to right, #01e153 0%, #01e153 ${
                          ((answers.budget - questions[currentQuestion].min!) / 
                          (questions[currentQuestion].max! - questions[currentQuestion].min!)) * 100
                        }%, #374151 ${
                          ((answers.budget - questions[currentQuestion].min!) / 
                          (questions[currentQuestion].max! - questions[currentQuestion].min!)) * 100
                        }%, #374151 100%)`
                      }}
                    />
                    <div className="flex justify-between mt-2">
                      <span className="text-xs text-gray-500">{formatBudget(questions[currentQuestion].min!)}</span>
                      <span className="text-xs text-gray-500">{formatBudget(questions[currentQuestion].max!)}</span>
                    </div>
                  </div>
                </div>

                {/* Dynamic budget helper */}
                <motion.div
                  key={answers.budget}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6"
                >
                  <h3 className="text-xl font-semibold text-white mb-2">{budgetHelper.title}</h3>
                  <p className="text-gray-400 mb-4">{budgetHelper.description}</p>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500 uppercase tracking-wider">Ideas para este presupuesto:</p>
                    {budgetHelper.ideas.map((idea, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#01e153]" />
                        <span className="text-gray-300">{idea}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            ) : (
              /* Multiple choice options */
              <div className="grid grid-cols-2 gap-4 mb-8">
                {questions[currentQuestion].options?.map((option) => {
                  const Icon = option.icon;
                  const isSelected = (answers[questions[currentQuestion].id as keyof typeof answers] as string[])?.includes(option.value);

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
                          <h3 className={`font-semibold mb-1 ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                            {option.label}
                          </h3>
                          <p className="text-sm text-gray-500">{option.description}</p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={handlePrev}
                className="tech-button-secondary px-6 py-3 flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Anterior
              </button>

              <button
                onClick={handleNext}
                disabled={!isCurrentQuestionAnswered()}
                className="tech-button px-6 py-3 flex items-center gap-2"
              >
                {currentQuestion === questions.length - 1 ? 'Continuar' : 'Siguiente'}
                <ChevronRight className="w-5 h-5" />
              </button>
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