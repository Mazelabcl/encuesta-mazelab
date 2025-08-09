import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FormData } from "./FormWizard";
import SuccessPopup from "./SuccessPopup";

interface PeakMonthsStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const peakMonthOptions = [
  { value: "Enero-Febrero", icon: "fas fa-snowflake", color: "text-blue-400" },
  { value: "Marzo-Abril", icon: "fas fa-seedling", color: "text-green-500" },
  { value: "Mayo-Junio", icon: "fas fa-sun", color: "text-yellow-500" },
  { value: "Julio-Agosto", icon: "fas fa-fire", color: "text-orange-500" },
  { value: "Septiembre-Octubre", icon: "fas fa-leaf", color: "text-orange-600" },
  { value: "Noviembre-Diciembre", icon: "fas fa-gifts", color: "text-red-500" },
  { value: "Es constante todo el año", icon: "fas fa-calendar", color: "text-purple-500" }
];

export default function PeakMonthsStep({ formData, updateFormData, onNext, onPrev }: PeakMonthsStepProps) {
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleNext = () => {
    setShowSuccessPopup(true);
  };

  const handlePopupClose = () => {
    setShowSuccessPopup(false);
    onNext();
  };

  const handleMonthChange = (month: string, checked: boolean) => {
    const newMonths = checked
      ? [...formData.peakMonths, month]
      : formData.peakMonths.filter(m => m !== month);
    
    updateFormData({ peakMonths: newMonths });
  };

  return (
    <div className="px-8 py-10">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-16 h-16 bg-zinc-800/80 rounded-full flex items-center justify-center mx-auto mb-4 tech-border">
          <i className="fas fa-calendar-alt text-2xl" style={{color: '#01e153'}}></i>
        </div>
        <h2 className="text-2xl font-display font-bold text-white">Temporadas Altas</h2>
        <p className="text-green-300 mt-2">¿En qué meses tienen mayor demanda de eventos?</p>
      </motion.div>

      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {peakMonthOptions.map((option) => (
            <motion.label
              key={option.value}
              className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid={`checkbox-month-${option.value.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <input
                type="checkbox"
                className="custom-checkbox mr-3"
                checked={formData.peakMonths.includes(option.value)}
                onChange={(e) => handleMonthChange(option.value, e.target.checked)}
              />
              <div className="flex items-center">
                <i className={`${option.icon} mr-3`} style={{color: '#01e153'}}></i>
                <span className="font-medium text-green-200">{option.value}</span>
              </div>
            </motion.label>
          ))}
        </div>
        
        <div className="bg-zinc-900/80 rounded-xl p-4 tech-border">
          <p className="text-sm text-green-300 text-center">
            <i className="fas fa-lightbulb mr-2" style={{color: '#01e153'}}></i>
            Puedes seleccionar múltiples períodos para ayudarnos a planificar mejor
          </p>
        </div>
      </motion.div>

      <div className="flex justify-between mt-8">
        <Button
          onClick={onPrev}
          variant="ghost"
          className="flex items-center px-6 py-3 text-green-400 hover:text-green-300"
          data-testid="button-prev"
        >
          <i className="fas fa-arrow-left mr-2"></i>
          Atrás
        </Button>
        
        <Button
          onClick={handleNext}
          className="text-black font-semibold py-3 px-8 rounded-lg tech-glow"
          style={{background: 'linear-gradient(135deg, #01e153 0%, #00ff5a 100%)'}}
          data-testid="button-next"
        >
          Continuar
          <i className="fas fa-arrow-right ml-2"></i>
        </Button>
      </div>

      {/* Success Popup */}
      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={handlePopupClose}
        message="¡Perfecto! Conocer tu temporada alta nos ayudará a estar preparados"
        mazeLab=""
        stepNumber={3}
      />
    </div>
  );
}