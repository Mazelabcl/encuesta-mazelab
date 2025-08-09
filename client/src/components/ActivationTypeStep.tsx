import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FormData } from "./FormWizard";
import SuccessPopup from "./SuccessPopup";

interface ActivationTypeStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const activationOptions = [
  {
    value: "Activaciones fotográficas o de video (con entregables)",
    description: "Glambot, Holobox, Photo Point, Action Figure, InstaClip, etc",
    icon: "fas fa-camera",
    color: "text-pink-500"
  },
  {
    value: "Activaciones tecnológicas",
    description: "Hologramas, Totem Interactivo, VR, etc",
    icon: "fas fa-cube",
    color: "text-blue-500"
  },
  {
    value: "Activaciones fotográficas y tecnológicas de forma similar",
    description: "Combinación equilibrada de ambos tipos",
    icon: "fas fa-magic",
    color: "text-purple-500"
  }
];

export default function ActivationTypeStep({ formData, updateFormData, onNext, onPrev }: ActivationTypeStepProps) {
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleNext = () => {
    setShowSuccessPopup(true);
  };

  const handlePopupClose = () => {
    setShowSuccessPopup(false);
    onNext();
  };

  const handleActivationChange = (activation: string, checked: boolean) => {
    const newActivations = checked
      ? [...formData.activationType, activation]
      : formData.activationType.filter(a => a !== activation);
    
    updateFormData({ activationType: newActivations });
  };

  return (
    <div className="px-8 py-10">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-16 h-16 bg-zinc-800/80 rounded-full flex items-center justify-center mx-auto mb-4 tech-border">
          <i className="fas fa-rocket text-2xl" style={{color: '#01e153'}}></i>
        </div>
        <h2 className="text-2xl font-display font-bold text-white">Tipos de Activaciones</h2>
        <p className="text-green-300 mt-2">¿Qué activaciones necesitan con más frecuencia?</p>
      </motion.div>

      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="space-y-4">
          {activationOptions.map((option) => (
            <motion.label
              key={option.value}
              className="flex items-start p-6 tech-border rounded-xl hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              data-testid={`checkbox-activation-${option.value.toLowerCase().replace(/\s+/g, '-').slice(0, 20)}`}
            >
              <input
                type="checkbox"
                className="custom-checkbox mr-4 mt-1"
                checked={formData.activationType.includes(option.value)}
                onChange={(e) => handleActivationChange(option.value, e.target.checked)}
              />
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <i className={`${option.icon} mr-3 text-xl`} style={{color: '#01e153'}}></i>
                  <h3 className="font-semibold text-white">{option.value}</h3>
                </div>
                <p className="text-sm text-green-300 ml-8">{option.description}</p>
              </div>
            </motion.label>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-zinc-900/80 to-black/80 rounded-xl p-6 tech-border">
          <div className="flex items-center justify-center mb-3">
            <div className="w-8 h-4 bg-black rounded flex items-center justify-center mr-2">
              <span className="text-white text-xs font-bold">MAZE</span>
            </div>
            <span className="font-bold text-sm" style={{color: '#01e153'}}>LAB</span>
          </div>
          <p className="text-sm text-green-200 text-center font-medium">
            Contamos con más de 50 activaciones diferentes para sorprender a tu público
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
        message="¡Excelente! Ya sabemos qué tipos de experiencias te interesan más"
        mazeLab=""
        stepNumber={4}
      />
    </div>
  );
}