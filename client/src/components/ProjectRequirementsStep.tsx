import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FormData } from "./FormWizard";

interface ProjectRequirementsStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const clientSectorOptions = [
  {
    value: "SECTOR CORPORATIVO INTERNO: Recursos Humanos y Engagement Empleados",
    icon: "fas fa-briefcase",
    color: "text-blue-500"
  },
  {
    value: "SECTOR EDUCATIVO: Universidades y Centros de Formación",
    icon: "fas fa-graduation-cap",
    color: "text-indigo-500"
  },
  {
    value: "SECTOR SALUD Y FARMACÉUTICO: Eventos Médicos y Científicos",
    icon: "fas fa-heartbeat",
    color: "text-red-500"
  },
  {
    value: "RETAIL Y CONSUMER BRANDS: Experiencias de Punto de Venta",
    icon: "fas fa-shopping-cart",
    color: "text-green-500"
  },
  {
    value: "SECTOR GOBIERNO Y PÚBLICO: Instituciones Públicas y ONGs",
    icon: "fas fa-landmark",
    color: "text-yellow-600"
  },
  {
    value: "SECTOR ENTRETENIMIENTO: Deportes y Espectáculos",
    icon: "fas fa-ticket-alt",
    color: "text-purple-500"
  },
  {
    value: "SECTOR B2B ESPECIALIZADO: Ferias y Congresos Industriales",
    icon: "fas fa-industry",
    color: "text-gray-600"
  },
  {
    value: "SECTOR FINANCIERO: Banca y Finanzas",
    icon: "fas fa-dollar-sign",
    color: "text-green-600"
  }
];

const monthlyProjectOptions = [
  "1-3 proyectos",
  "4-8 proyectos",
  "9-15 proyectos",
  "16-25 proyectos",
  "Más de 25 proyectos"
];

const budgetRangeOptions = [
  { value: "Menos de $500,000", icon: "fas fa-dollar-sign" },
  { value: "$500,000 - $1,000,000", icon: "fas fa-coins" },
  { value: "$1,000,000 - $1,500,000", icon: "fas fa-money-bill-wave" },
  { value: "$1,500,000 - $2,000,000", icon: "fas fa-money-bill-wave" },
  { value: "Varía significativamente según el proyecto", icon: "fas fa-chart-line" }
];

export default function ProjectRequirementsStep({ formData, updateFormData, onNext, onPrev }: ProjectRequirementsStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.clientSectors.length === 0) {
      newErrors.clientSectors = "Selecciona al menos un sector";
    }
    
    if (!formData.monthlyProjects) {
      newErrors.monthlyProjects = "Selecciona la cantidad de proyectos mensuales";
    }
    
    if (!formData.budgetRange) {
      newErrors.budgetRange = "Selecciona el rango de presupuesto";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const handleSectorChange = (sector: string, checked: boolean) => {
    const newSectors = checked
      ? [...formData.clientSectors, sector]
      : formData.clientSectors.filter(s => s !== sector);
    
    updateFormData({ clientSectors: newSectors });
    if (errors.clientSectors) {
      setErrors(prev => ({ ...prev, clientSectors: "" }));
    }
  };

  const handleProjectsChange = (projects: string) => {
    updateFormData({ monthlyProjects: projects });
    if (errors.monthlyProjects) {
      setErrors(prev => ({ ...prev, monthlyProjects: "" }));
    }
  };

  const handleBudgetChange = (budget: string) => {
    updateFormData({ budgetRange: budget });
    if (errors.budgetRange) {
      setErrors(prev => ({ ...prev, budgetRange: "" }));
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
          <i className="fas fa-project-diagram text-2xl" style={{color: '#01e153'}}></i>
        </div>
        <h2 className="text-2xl font-display font-bold text-white">Requerimientos de Proyectos</h2>
        <p className="text-green-300 mt-2">Ayúdanos a entender mejor tus necesidades</p>
      </motion.div>

      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Client Sectors */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿A qué sectores pertenecen tus clientes? *
            </h3>
            <p className="text-sm text-green-300">Selecciona todos los que apliquen</p>
            {errors.clientSectors && (
              <p className="text-sm text-red-500 mt-1">{errors.clientSectors}</p>
            )}
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {clientSectorOptions.map((sector) => (
              <motion.label
                key={sector.value}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                data-testid={`checkbox-sector-${sector.value.split(':')[0].toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="checkbox"
                  className="custom-checkbox mr-3"
                  checked={formData.clientSectors.includes(sector.value)}
                  onChange={(e) => handleSectorChange(sector.value, e.target.checked)}
                />
                <div className="flex items-center">
                  <i className={`${sector.icon} mr-3`} style={{color: '#01e153'}}></i>
                  <span className="font-medium text-sm text-green-200">{sector.value}</span>
                </div>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Monthly Projects */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuántos proyectos maneja aproximadamente al mes? *
            </h3>
            {errors.monthlyProjects && (
              <p className="text-sm text-red-500 mt-1">{errors.monthlyProjects}</p>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {monthlyProjectOptions.map((option) => (
              <motion.label
                key={option}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`radio-projects-${option.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="radio"
                  name="monthly-projects"
                  className="custom-radio mr-3"
                  checked={formData.monthlyProjects === option}
                  onChange={() => handleProjectsChange(option)}
                />
                <span className="font-medium text-green-200">{option}</span>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Budget Range */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuál es el rango de presupuesto promedio en activaciones por proyecto? *
            </h3>
            {errors.budgetRange && (
              <p className="text-sm text-red-500 mt-1">{errors.budgetRange}</p>
            )}
          </div>
          
          <div className="space-y-3">
            {budgetRangeOptions.map((option) => (
              <motion.label
                key={option.value}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                data-testid={`radio-budget-${option.value.toLowerCase().replace(/\s+/g, '-').replace(/[$,]/g, '')}`}
              >
                <input
                  type="radio"
                  name="budget-range"
                  className="custom-radio mr-3"
                  checked={formData.budgetRange === option.value}
                  onChange={() => handleBudgetChange(option.value)}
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
    </div>
  );
}