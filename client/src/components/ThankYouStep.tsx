import { motion } from "framer-motion";

export default function ThankYouStep() {
  return (
    <div className="px-8 py-12 text-center">
      <div className="space-y-6">
        {/* Success Animation */}
        <motion.div
          className="w-20 h-20 bg-zinc-800/80 rounded-full flex items-center justify-center mx-auto mb-6 tech-border tech-glow"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <i className="fas fa-check text-3xl" style={{color: '#01e153'}}></i>
        </motion.div>

        <motion.h2
          className="text-3xl font-display font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          ¡Diagnóstico Completado!
        </motion.h2>

        <motion.p
          className="text-lg text-green-300 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Gracias por completar nuestro diagnóstico. Tu información nos ayudará a ofrecerte las mejores soluciones tecnológicas.
        </motion.p>

        {/* Next Steps */}
        <motion.div
          className="bg-zinc-900/80 rounded-xl p-8 max-w-lg mx-auto text-left tech-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="font-semibold text-white mb-4 text-center">¿Qué sigue ahora?</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-green-400/20 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-sm font-bold" style={{color: '#01e153'}}>1</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">Análisis Personalizado</h4>
                <p className="text-green-300 text-sm">Revisaremos tus respuestas y crearemos una propuesta específica para tus necesidades.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-green-400/20 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-sm font-bold" style={{color: '#01e153'}}>2</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">Contacto Directo</h4>
                <p className="text-green-300 text-sm">Te contactaremos en las próximas 24-48 horas para agendar una reunión.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-green-400/20 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-sm font-bold" style={{color: '#01e153'}}>3</span>
              </div>
              <div>
                <h4 className="font-semibold text-white">Propuesta Detallada</h4>
                <p className="text-green-300 text-sm">Recibirás una propuesta con activaciones específicas para tus proyectos.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="bg-black/80 text-white rounded-xl p-6 max-w-lg mx-auto tech-border"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="font-semibold mb-4 text-center">¿Tienes alguna pregunta urgente?</h3>
          <div className="space-y-2 text-sm text-center">
            <p><i className="fas fa-envelope mr-2" style={{color: '#01e153'}}></i> contacto@mazelab.cl</p>
            <p><i className="fas fa-phone mr-2" style={{color: '#01e153'}}></i> +56 9 1234 5678</p>
            <p><i className="fab fa-whatsapp mr-2" style={{color: '#01e153'}}></i> WhatsApp: +56 9 1234 5678</p>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex justify-center space-x-4 pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.a
            href="#"
            className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors duration-200 tech-border"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="link-instagram"
          >
            <i className="fab fa-instagram" style={{color: '#01e153'}}></i>
          </motion.a>
          
          <motion.a
            href="#"
            className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors duration-200 tech-border"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="link-linkedin"
          >
            <i className="fab fa-linkedin" style={{color: '#01e153'}}></i>
          </motion.a>
          
          <motion.a
            href="#"
            className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-zinc-700 transition-colors duration-200 tech-border"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid="link-facebook"
          >
            <i className="fab fa-facebook" style={{color: '#01e153'}}></i>
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}