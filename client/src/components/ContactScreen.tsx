import { motion } from "framer-motion";
import { useState } from "react";

interface ContactScreenProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

const channels = [
  { id: "email", label: "Email", icon: "fa-envelope" },
  { id: "whatsapp", label: "WhatsApp", icon: "fa-whatsapp" },
  { id: "llamada", label: "Llamada", icon: "fa-phone" },
  { id: "reunion", label: "Reunión virtual", icon: "fa-video" },
];

export default function ContactScreen({ onNext, onBack }: ContactScreenProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    preferredChannel: "email",
    whatsappEnabled: false,
    newsletter: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Nombre requerido";
    }
    
    if (!formData.company.trim()) {
      newErrors.company = "Empresa requerida";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email requerido";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Email inválido";
    }
    
    if (formData.whatsappEnabled && !formData.phone.trim()) {
      newErrors.phone = "Celular requerido para WhatsApp";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onNext({
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.whatsappEnabled ? formData.phone : undefined,
        preferredChannel: formData.preferredChannel,
        newsletter: formData.newsletter ? "yes" : "no",
      });
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated tech particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#01e153]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-2xl mx-auto p-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Volver
            </button>
            <div className="flex items-center gap-2">
              <span className="text-[#01e153] font-mono">3/3</span>
              <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#01e153] to-[#00ff5f]"
                  initial={{ width: "66%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold">Contacto</h2>
        </motion.div>

        {/* Form Fields */}
        <div className="space-y-6">
          {/* Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-sm font-medium mb-2">
              Nombre y Apellido <span className="text-[#01e153]">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={`tech-input ${errors.name ? 'border-red-500' : ''}`}
              placeholder="Juan Pérez"
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-sm font-medium mb-2">
              Empresa <span className="text-[#01e153]">*</span>
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => handleInputChange("company", e.target.value)}
              className={`tech-input ${errors.company ? 'border-red-500' : ''}`}
              placeholder="Empresa S.A."
            />
            {errors.company && (
              <p className="text-red-500 text-xs mt-1">{errors.company}</p>
            )}
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium mb-2">
              Email <span className="text-[#01e153]">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={`tech-input ${errors.email ? 'border-red-500' : ''}`}
              placeholder="juan@empresa.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </motion.div>

          {/* WhatsApp Toggle */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-900/30 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium">
                ¿Podemos contactarte por WhatsApp?
              </label>
              <button
                onClick={() => handleInputChange("whatsappEnabled", !formData.whatsappEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  formData.whatsappEnabled ? 'bg-[#01e153]' : 'bg-gray-700'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    formData.whatsappEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            {/* Phone field appears when WhatsApp is enabled */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: formData.whatsappEnabled ? "auto" : 0,
                opacity: formData.whatsappEnabled ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              style={{ overflow: "hidden" }}
            >
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className={`tech-input ${errors.phone ? 'border-red-500' : ''}`}
                placeholder="+56 9 1234 5678"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </motion.div>
          </motion.div>

          {/* Preferred Channel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-medium mb-2">
              Canal preferido
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {channels.map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => handleInputChange("preferredChannel", channel.id)}
                  className={`tech-chip-small ${
                    formData.preferredChannel === channel.id ? 'active' : ''
                  }`}
                >
                  <i className={`fab ${channel.icon} mr-2`}></i>
                  {channel.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gray-900/30 rounded-lg p-4"
          >
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                checked={formData.newsletter}
                onChange={(e) => handleInputChange("newsletter", e.target.checked)}
                className="mr-3 mt-1 w-4 h-4 text-[#01e153] bg-gray-900 border-gray-600 rounded focus:ring-[#01e153]"
              />
              <div>
                <p className="text-sm font-medium">Quiero recibir tendencias y novedades</p>
                <p className="text-xs text-gray-400 mt-1">
                  Te enviaremos las últimas innovaciones en activaciones tecnológicas
                </p>
              </div>
            </label>
          </motion.div>
        </div>

        {/* Submit Button */}
        <motion.div 
          className="flex justify-end mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            onClick={handleSubmit}
            className="tech-button px-8 py-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Finalizar
            <i className="fas fa-check ml-2"></i>
          </motion.button>
        </motion.div>

        {/* Privacy Note */}
        <motion.p
          className="text-xs text-gray-500 text-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Tu información será usada únicamente para enviarte las ideas y contacto comercial.
        </motion.p>
      </div>
    </div>
  );
}