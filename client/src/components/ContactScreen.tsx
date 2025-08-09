import { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, Building, Mail, Phone, 
  MessageSquare, ChevronLeft, Send 
} from "lucide-react";

interface ContactScreenProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function ContactScreen({ onNext, onBack }: ContactScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    preferredChannel: "",
    newsletter: "si"
  });

  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    const newErrors: any = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }
    
    if (!formData.company.trim()) {
      newErrors.company = "La empresa es requerida";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }
    
    if (!formData.preferredChannel) {
      newErrors.preferredChannel = "Selecciona un método de contacto";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onNext(formData);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors((prev: any) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-black tech-grid relative overflow-hidden flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 w-full relative z-10">
        {/* Progress bar at top */}
        <div className="absolute top-8 left-6 right-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Paso 3 de 3</span>
            <span className="text-sm text-[#01e153]">Último paso!</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#01e153] to-[#00ff5f]"
              initial={{ width: "66%" }}
              animate={{ width: "90%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-24"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              ¡Ya casi terminamos!
            </h2>
            <p className="text-gray-400">
              Solo necesitamos tus datos para enviarte las 2 ideas personalizadas
            </p>
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                <User className="inline w-4 h-4 mr-1" />
                Nombre completo *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`tech-input ${errors.name ? 'border-red-500' : ''}`}
                placeholder="Juan Pérez"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                <Building className="inline w-4 h-4 mr-1" />
                Empresa *
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                className={`tech-input ${errors.company ? 'border-red-500' : ''}`}
                placeholder="Mi Empresa S.A."
              />
              {errors.company && (
                <p className="text-red-500 text-sm mt-1">{errors.company}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                <Mail className="inline w-4 h-4 mr-1" />
                Email corporativo *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`tech-input ${errors.email ? 'border-red-500' : ''}`}
                placeholder="juan@empresa.cl"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                <Phone className="inline w-4 h-4 mr-1" />
                Teléfono (opcional)
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="tech-input"
                placeholder="+56 9 1234 5678"
              />
            </div>

            {/* Preferred Contact */}
            <div>
              <label className="block text-sm text-white mb-2">
                ¿Cómo prefieres que te contactemos? *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "email", label: "Email", icon: Mail },
                  { value: "phone", label: "Teléfono", icon: Phone },
                  { value: "whatsapp", label: "WhatsApp", icon: MessageSquare },
                  { value: "virtual", label: "Reunión Virtual", icon: User }
                ].map((option) => {
                  const Icon = option.icon;
                  const isSelected = formData.preferredChannel === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleInputChange("preferredChannel", option.value)}
                      className={`
                        tech-chip-small py-3 flex flex-col items-center gap-1
                        ${isSelected ? 'active' : ''}
                      `}
                    >
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-white'}`} />
                      <span className={`text-xs ${isSelected ? 'text-white' : 'text-white'}`}>{option.label}</span>
                    </button>
                  );
                })}
              </div>
              {errors.preferredChannel && (
                <p className="text-red-500 text-sm mt-1">{errors.preferredChannel}</p>
              )}
            </div>

            {/* Additional Info */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                <MessageSquare className="inline w-4 h-4 mr-1" />
                Cuéntanos más sobre algún proyecto (opcional)
              </label>
              <textarea
                value={formData.newsletter || ""}
                onChange={(e) => handleInputChange("newsletter", e.target.value)}
                className="tech-input min-h-[100px]"
                placeholder="Tenemos un evento en marzo..."
                rows={3}
              />
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={onBack}
              className="tech-button-secondary px-6 py-3 flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              Anterior
            </button>

            <motion.button
              onClick={handleSubmit}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="tech-button px-8 py-3 flex items-center gap-2 text-lg font-semibold"
            >
              <Send className="w-5 h-5" />
              Obtener mis 2 ideas
            </motion.button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-6">
            Al enviar, aceptas recibir comunicaciones de MazeLab sobre tu proyecto.
            <br />
            Prometemos no spam, solo ideas increíbles 🚀
          </p>
        </motion.div>
      </div>
    </div>
  );
}