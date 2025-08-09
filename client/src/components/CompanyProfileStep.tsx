import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FormData } from "./FormWizard";
import SuccessPopup from "./SuccessPopup";

interface CompanyProfileStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const companyFocusOptions = [
  "Productora de eventos (integral)",
  "BTL",
  "TRADE",
  "Otro"
];

const companySizeOptions = [
  { value: "Solo yo / Freelancer", icon: "fas fa-user" },
  { value: "2-5 colaboradores", icon: "fas fa-users" },
  { value: "6-15 colaboradores", icon: "fas fa-user-friends" },
  { value: "16-50 colaboradores", icon: "fas fa-building" },
  { value: "Más de 50 colaboradores", icon: "fas fa-city" }
];

export default function CompanyProfileStep({ formData, updateFormData, onNext, onPrev }: CompanyProfileStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.companyFocus.length === 0) {
      newErrors.companyFocus = "Selecciona al menos una opción";
    }
    
    if (formData.companySize.length === 0) {
      newErrors.companySize = "Selecciona el tamaño de tu empresa";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      setShowSuccessPopup(true);
    }
  };

  const handlePopupClose = () => {
    setShowSuccessPopup(false);
    onNext();
  };

  const handleFocusChange = (option: string, checked: boolean) => {
    const newFocus = checked
      ? [...formData.companyFocus, option]
      : formData.companyFocus.filter(f => f !== option);
    
    updateFormData({ companyFocus: newFocus });
    if (errors.companyFocus) {
      setErrors(prev => ({ ...prev, companyFocus: "" }));
    }
  };

  const handleSizeChange = (size: string, checked: boolean) => {
    const newSize = checked
      ? [...formData.companySize, size]
      : formData.companySize.filter(s => s !== size);
    
    updateFormData({ companySize: newSize });
    if (errors.companySize) {
      setErrors(prev => ({ ...prev, companySize: "" }));
    }
  };

  return (
    <div className="px-8 py-10">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="w-16 h-16 bg-zinc-800/80 rounded-full flex items-center justify-center mx-auto mb-4 tech-border">
          <i className="fas fa-building text-2xl" style={{color: '#01e153'}}></i>
        </div>
        <h2 className="text-2xl font-display font-bold text-white">Perfil de tu Empresa</h2>
        <p className="text-green-300 mt-2">Cuéntanos sobre tu negocio y tus clientes</p>
      </motion.div>

      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Company Focus */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuál es el enfoque principal de tu empresa? *
            </h3>
            <p className="text-sm text-green-300">Puedes seleccionar múltiples opciones</p>
            {errors.companyFocus && (
              <p className="text-sm text-red-500 mt-1">{errors.companyFocus}</p>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {companyFocusOptions.map((option) => (
              <motion.label
                key={option}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`checkbox-focus-${option.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="checkbox"
                  className="custom-checkbox mr-3"
                  checked={formData.companyFocus.includes(option)}
                  onChange={(e) => handleFocusChange(option, e.target.checked)}
                />
                <span className="font-medium text-green-200">{option}</span>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Company Size */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuál es el tamaño de tu empresa? *
            </h3>
            {errors.companySize && (
              <p className="text-sm text-red-500 mt-1">{errors.companySize}</p>
            )}
          </div>
          
          <div className="space-y-3">
            {companySizeOptions.map((option) => (
              <motion.label
                key={option.value}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`checkbox-size-${option.value.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="checkbox"
                  className="custom-checkbox mr-3"
                  checked={formData.companySize.includes(option.value)}
                  onChange={(e) => handleSizeChange(option.value, e.target.checked)}
                />
                <div className="flex items-center">
                  <i className={`${option.icon} mr-3`} style={{color: '#01e153'}}></i>
                  <span className="font-medium text-green-200">{option.value}</span>
                </div>
              </motion.label>
            ))}
          </div>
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
        message="Con esto podremos entregarte propuestas más personalizadas"
        mazeLab=""
        stepNumber={2}
      />
    </div>
  );
}