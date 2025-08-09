import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { FormData } from "./FormWizard";

interface PreferencesStepProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const painPointOptions = [
  { value: "Encontrar proveedores confiables", icon: "fas fa-search", color: "text-red-500" },
  { value: "Cumplir con los tiempos de entrega", icon: "fas fa-clock", color: "text-orange-500" },
  { value: "Mantenerse dentro del presupuesto", icon: "fas fa-dollar-sign", color: "text-green-500" },
  { value: "Calidad del resultado final", icon: "fas fa-star", color: "text-yellow-500" },
  { value: "Comunicación durante el proceso", icon: "fas fa-comments", color: "text-blue-500" }
];

const communicationChannels = [
  { value: "Email", icon: "fas fa-envelope", color: "text-blue-500" },
  { value: "WhatsApp", icon: "fab fa-whatsapp", color: "text-green-500" },
  { value: "Llamada telefónica", icon: "fas fa-phone", color: "text-indigo-500" },
  { value: "Reunión presencial", icon: "fas fa-handshake", color: "text-purple-500" },
  { value: "Reunión virtual", icon: "fas fa-video", color: "text-purple-500" },
  { value: "LinkedIn", icon: "fab fa-linkedin", color: "text-blue-600" }
];

const contactTimes = [
  { value: "Mañana (9:00-12:00)", icon: "fas fa-sun", color: "text-yellow-500" },
  { value: "Tarde (12:00-18:00)", icon: "fas fa-cloud-sun", color: "text-blue-500" },
  { value: "Noche (18:00-21:00)", icon: "fas fa-moon", color: "text-indigo-500" },
  { value: "Cualquier momento", icon: "fas fa-clock", color: "text-gray-500" },
  { value: "Solo por escrito, sin llamadas", icon: "fas fa-pen", color: "text-slate-500" }
];

export default function PreferencesStep({ formData, updateFormData, onNext, onPrev }: PreferencesStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return apiRequest("POST", "/api/form-submissions", data);
    },
    onSuccess: () => {
      toast({
        title: "¡Formulario enviado!",
        description: "Gracias por completar el diagnóstico. Te contactaremos pronto.",
      });
      onNext();
    },
    onError: (error) => {
      console.error("Error submitting form:", error);
      toast({
        title: "Error",
        description: "Hubo un problema al enviar el formulario. Por favor intenta nuevamente.",
        variant: "destructive",
      });
    },
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.painPoints.length === 0) {
      newErrors.painPoints = "Selecciona al menos un pain point";
    }
    
    if (formData.providerPriorities.length === 0) {
      newErrors.providerPriorities = "Selecciona al menos una prioridad";
    }
    
    if (!formData.communicationChannel) {
      newErrors.communicationChannel = "Selecciona un canal de comunicación";
    }
    
    if (!formData.bestTimeToContact) {
      newErrors.bestTimeToContact = "Selecciona el mejor momento para contactarte";
    }
    
    if (!formData.newsletter) {
      newErrors.newsletter = "Selecciona una opción";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      submitMutation.mutate(formData);
    }
  };

  const handlePainPointChange = (point: string, checked: boolean) => {
    const newPainPoints = checked
      ? [...formData.painPoints, point]
      : formData.painPoints.filter(p => p !== point);
    
    updateFormData({ painPoints: newPainPoints });
    if (errors.painPoints) {
      setErrors(prev => ({ ...prev, painPoints: "" }));
    }
  };

  const handlePriorityChange = (priority: string, checked: boolean) => {
    const newPriorities = checked
      ? [...formData.providerPriorities, priority]
      : formData.providerPriorities.filter(p => p !== priority);
    
    updateFormData({ providerPriorities: newPriorities });
    if (errors.providerPriorities) {
      setErrors(prev => ({ ...prev, providerPriorities: "" }));
    }
  };

  const handleCommunicationChange = (channel: string) => {
    updateFormData({ communicationChannel: channel });
    if (errors.communicationChannel) {
      setErrors(prev => ({ ...prev, communicationChannel: "" }));
    }
  };

  const handleTimeChange = (time: string) => {
    updateFormData({ bestTimeToContact: time });
    if (errors.bestTimeToContact) {
      setErrors(prev => ({ ...prev, bestTimeToContact: "" }));
    }
  };

  const handleNewsletterChange = (newsletter: string) => {
    updateFormData({ newsletter });
    if (errors.newsletter) {
      setErrors(prev => ({ ...prev, newsletter: "" }));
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
          <i className="fas fa-comments text-2xl" style={{color: '#01e153'}}></i>
        </div>
        <h2 className="text-2xl font-display font-bold text-white">Preferencias y Comunicación</h2>
        <p className="text-green-300 mt-2">Últimas preguntas para personalizar nuestra propuesta</p>
      </motion.div>

      <motion.div
        className="space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Pain Points */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuál es el principal pain point en tus proyectos? *
            </h3>
            {errors.painPoints && (
              <p className="text-sm text-red-500 mt-1">{errors.painPoints}</p>
            )}
          </div>
          
          <div className="space-y-3">
            {painPointOptions.map((option) => (
              <motion.label
                key={option.value}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                data-testid={`checkbox-pain-${option.value.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="checkbox"
                  className="custom-checkbox mr-3"
                  checked={formData.painPoints.includes(option.value)}
                  onChange={(e) => handlePainPointChange(option.value, e.target.checked)}
                />
                <div className="flex items-center">
                  <i className={`${option.icon} mr-3`} style={{color: '#01e153'}}></i>
                  <span className="font-medium text-green-200">{option.value}</span>
                </div>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Provider Priorities */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Qué es lo más importante al elegir un proveedor? *
            </h3>
            <p className="text-sm text-green-300">Selecciona todo lo que consideres importante</p>
            {errors.providerPriorities && (
              <p className="text-sm text-red-500 mt-1">{errors.providerPriorities}</p>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { value: "Precio competitivo", icon: "fas fa-dollar-sign", color: "text-green-500" },
              { value: "Calidad", icon: "fas fa-star", color: "text-yellow-500" },
              { value: "Rapidez de respuesta", icon: "fas fa-bolt", color: "text-blue-500" },
              { value: "Flexibilidad y adaptación", icon: "fas fa-arrows-alt", color: "text-purple-500" },
              { value: "Referencias y experiencia", icon: "fas fa-medal", color: "text-orange-500" },
              { value: "Relación personal/confianza", icon: "fas fa-handshake", color: "text-indigo-500" }
            ].map((priority) => (
              <motion.label
                key={priority.value}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                data-testid={`checkbox-priority-${priority.value.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="checkbox"
                  className="custom-checkbox mr-3"
                  checked={formData.providerPriorities.includes(priority.value)}
                  onChange={(e) => handlePriorityChange(priority.value, e.target.checked)}
                />
                <div className="flex items-center">
                  <i className={`${priority.icon} mr-3`} style={{color: '#01e153'}}></i>
                  <span className="font-medium text-green-200">{priority.value}</span>
                </div>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Communication Preferences */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuál es tu canal preferido para comunicaciones comerciales? *
            </h3>
            {errors.communicationChannel && (
              <p className="text-sm text-red-500 mt-1">{errors.communicationChannel}</p>
            )}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {communicationChannels.map((channel) => (
              <motion.label
                key={channel.value}
                className="flex flex-col items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`radio-communication-${channel.value.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <input
                  type="radio"
                  name="communication-channel"
                  className="custom-radio mb-2"
                  checked={formData.communicationChannel === channel.value}
                  onChange={() => handleCommunicationChange(channel.value)}
                />
                <i className={`${channel.icon} text-2xl mb-2`} style={{color: '#01e153'}}></i>
                <span className="font-medium text-sm text-center text-green-200">{channel.value}</span>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Best Time to Contact */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Cuál es el mejor momento para contactarte? *
            </h3>
            {errors.bestTimeToContact && (
              <p className="text-sm text-red-500 mt-1">{errors.bestTimeToContact}</p>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {contactTimes.map((time) => (
              <motion.label
                key={time.value}
                className="flex items-center p-4 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`radio-time-${time.value.toLowerCase().replace(/\s+/g, '-').replace(/[():-]/g, '')}`}
              >
                <input
                  type="radio"
                  name="best-time"
                  className="custom-radio mr-3"
                  checked={formData.bestTimeToContact === time.value}
                  onChange={() => handleTimeChange(time.value)}
                />
                <div className="flex items-center">
                  <i className={`${time.icon} mr-3`} style={{color: '#01e153'}}></i>
                  <span className="font-medium text-green-200">{time.value}</span>
                </div>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-gradient-to-r from-zinc-900/80 to-black/80 rounded-xl p-6 tech-border">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white">
                ¿Te interesaría recibir contenido de valor sobre tendencias y nuevos servicios? *
              </h3>
              {errors.newsletter && (
                <p className="text-sm text-red-500 mt-1">{errors.newsletter}</p>
              )}
            </div>
            
            <div className="space-y-3">
              <motion.label
                className="flex items-center p-4 bg-black/50 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="radio-newsletter-yes"
              >
                <input
                  type="radio"
                  name="newsletter"
                  className="custom-radio mr-3"
                  checked={formData.newsletter === "Sí"}
                  onChange={() => handleNewsletterChange("Sí")}
                />
                <span className="font-medium text-green-200">Sí, me interesa</span>
              </motion.label>
              
              <motion.label
                className="flex items-center p-4 bg-black/50 tech-border rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="radio-newsletter-no"
              >
                <input
                  type="radio"
                  name="newsletter"
                  className="custom-radio mr-3"
                  checked={formData.newsletter === "No"}
                  onChange={() => handleNewsletterChange("No")}
                />
                <span className="font-medium text-green-200">No, gracias</span>
              </motion.label>
            </div>
          </div>
        </div>

        {/* Upcoming Projects */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white">
              ¿Tienes algún proyecto próximo en mente?
            </h3>
            <p className="text-sm text-green-300">Opcional - Compártenos algunos detalles</p>
          </div>
          
          <Textarea
            value={formData.upcomingProjects}
            onChange={(e) => updateFormData({ upcomingProjects: e.target.value })}
            placeholder="Cuéntanos sobre tu proyecto..."
            className="bg-zinc-900/50 border-zinc-700 text-green-200 placeholder:text-green-400/60"
            rows={4}
            data-testid="textarea-upcoming-projects"
          />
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
          onClick={handleSubmit}
          disabled={submitMutation.isPending}
          className="text-black font-semibold py-3 px-8 rounded-lg tech-glow disabled:opacity-50"
          style={{background: 'linear-gradient(135deg, #01e153 0%, #00ff5a 100%)'}}
          data-testid="button-submit"
        >
          {submitMutation.isPending ? (
            <>
              <i className="fas fa-spinner fa-spin mr-2"></i>
              Enviando...
            </>
          ) : (
            <>
              Finalizar
              <i className="fas fa-check ml-2"></i>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}