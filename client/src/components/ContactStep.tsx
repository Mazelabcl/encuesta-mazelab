import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormData } from "./FormWizard";

interface ContactStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ContactStep({ formData, updateFormData, onNext, onPrev }: ContactStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido";
    if (!formData.empresa.trim()) newErrors.empresa = "La empresa es requerida";
    if (!formData.email.trim()) newErrors.email = "El email es requerido";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email inválido";
    if (!formData.celular.trim()) newErrors.celular = "El celular es requerido";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    updateFormData({ [field]: value });
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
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
          <i className="fas fa-user text-2xl" style={{color: '#01e153'}}></i>
        </div>
        <h2 className="text-2xl font-display font-bold text-white">Información de Contacto</h2>
        <p className="text-green-300 mt-2">Comencemos conociendo tus datos básicos</p>
      </motion.div>

      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="nombre" className="text-sm font-medium text-green-400">
              Nombre y Apellido *
            </Label>
            <Input
              id="nombre"
              type="text"
              value={formData.nombre}
              onChange={(e) => handleInputChange("nombre", e.target.value)}
              placeholder="Tu nombre completo"
              className={`transition-all duration-200 ${errors.nombre ? "border-red-500" : ""}`}
              data-testid="input-nombre"
            />
            {errors.nombre && (
              <p className="text-sm text-red-500 mt-1">{errors.nombre}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="empresa" className="text-sm font-medium text-green-400">
              Empresa *
            </Label>
            <Input
              id="empresa"
              type="text"
              value={formData.empresa}
              onChange={(e) => handleInputChange("empresa", e.target.value)}
              placeholder="Nombre de tu empresa"
              className={`transition-all duration-200 ${errors.empresa ? "border-red-500" : ""}`}
              data-testid="input-empresa"
            />
            {errors.empresa && (
              <p className="text-sm text-red-500 mt-1">{errors.empresa}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-green-400">
              Correo Electrónico *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="tu@email.com"
              className={`transition-all duration-200 ${errors.email ? "border-red-500" : ""}`}
              data-testid="input-email"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="celular" className="text-sm font-medium text-green-400">
              Celular *
            </Label>
            <Input
              id="celular"
              type="tel"
              value={formData.celular}
              onChange={(e) => handleInputChange("celular", e.target.value)}
              placeholder="+56 9 1234 5678"
              className={`transition-all duration-200 ${errors.celular ? "border-red-500" : ""}`}
              data-testid="input-celular"
            />
            {errors.celular && (
              <p className="text-sm text-red-500 mt-1">{errors.celular}</p>
            )}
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
    </div>
  );
}