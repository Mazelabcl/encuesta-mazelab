import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface SuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  mazeLab: string;
  stepNumber: number;
}

export default function SuccessPopup({ isOpen, onClose, message, stepNumber }: SuccessPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-black/90 border-2 border-green-400 rounded-2xl p-8 max-w-md w-full text-center tech-glow"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-check text-2xl text-black"></i>
            </div>
            
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              ¡Excelente!
            </h3>
            
            <p className="text-green-300 mb-6 leading-relaxed">
              {message}
            </p>
            
            <div className="text-sm text-green-400 mb-6">
              Paso {stepNumber} completado
            </div>
            
            <Button
              onClick={onClose}
              className="w-full text-black font-semibold py-3 px-8 rounded-lg"
              style={{background: 'linear-gradient(135deg, #01e153 0%, #00ff5a 100%)'}}
            >
              Continuar
              <i className="fas fa-arrow-right ml-2"></i>
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}