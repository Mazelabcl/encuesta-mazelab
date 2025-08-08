import { motion } from "framer-motion";

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <div className="p-8 sm:p-12">
        <div className="text-center">
          {/* Hero Icon */}
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-[var(--mazelab-primary)] to-purple-600 rounded-full flex items-center justify-center mb-6 animate-float">
            <i className="fas fa-rocket text-white text-2xl"></i>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Welcome to MazeLab's 2025 Needs Diagnosis
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto leading-relaxed">
            Let's discover how we can transform your next event with cutting-edge technology activations. This journey takes just 5 minutes.
          </p>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[var(--mazelab-accent)]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-clock text-[var(--mazelab-accent)]"></i>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">5 Minutes</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Quick assessment</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[var(--mazelab-primary)]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-lightbulb text-[var(--mazelab-primary)]"></i>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Personalized</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Tailored insights</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-shield-alt text-purple-600"></i>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Confidential</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Secure process</p>
            </div>
          </div>

          <button 
            onClick={onNext}
            className="bg-[var(--mazelab-primary)] hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[var(--mazelab-primary)]/20"
          >
            Let's Get Started
            <i className="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
