import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface ThankYouStepProps {
  onDownloadPDF?: () => void;
  onScheduleCall?: () => void;
}

export function ThankYouStep({ onDownloadPDF, onScheduleCall }: ThankYouStepProps) {
  const handleDownloadPDF = () => {
    // TODO: Implement PDF generation
    console.log("Download PDF requested");
    onDownloadPDF?.();
  };

  const handleScheduleCall = () => {
    // TODO: Implement calendar scheduling
    console.log("Schedule call requested");
    onScheduleCall?.();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <div className="p-8 sm:p-12">
        <div className="text-center">
          {/* Success Icon */}
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-[var(--mazelab-accent)] to-green-600 rounded-full flex items-center justify-center mb-6">
            <i className="fas fa-check text-white text-2xl"></i>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Thank you for your time!
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto leading-relaxed">
            We've received your assessment and will prepare personalized technology recommendations for your upcoming events.
          </p>

          {/* Next Steps */}
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-display font-semibold text-gray-900 dark:text-white mb-4">What happens next?</h3>
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-[var(--mazelab-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Analysis & Recommendations</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Our team will analyze your requirements and prepare tailored solutions (24-48 hours)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-[var(--mazelab-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Personalized Consultation</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">We'll reach out to discuss our recommendations and answer your questions</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-[var(--mazelab-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Custom Proposal</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Receive a detailed proposal with pricing and implementation timeline</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-[var(--mazelab-primary)]/5 border border-[var(--mazelab-primary)]/20 rounded-xl p-6 mb-8">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-3">Need immediate assistance?</h3>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <a href="mailto:hello@mazelab.com" className="flex items-center text-[var(--mazelab-primary)] hover:text-indigo-700 transition-colors">
                <i className="fas fa-envelope mr-2"></i>
                hello@mazelab.com
              </a>
              <a href="tel:+1234567890" className="flex items-center text-[var(--mazelab-primary)] hover:text-indigo-700 transition-colors">
                <i className="fas fa-phone mr-2"></i>
                +1 (234) 567-8900
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline"
              onClick={handleDownloadPDF}
              className="bg-white border-2 border-[var(--mazelab-primary)] text-[var(--mazelab-primary)] hover:bg-[var(--mazelab-primary)] hover:text-white font-semibold py-3 px-6 rounded-lg transition-all"
            >
              <i className="fas fa-download mr-2"></i>
              Download Summary
            </Button>
            <Button 
              onClick={handleScheduleCall}
              className="bg-[var(--mazelab-primary)] hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <i className="fas fa-calendar mr-2"></i>
              Schedule Call
            </Button>
          </div>

          {/* Social Links */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">Follow us for the latest in event technology</p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-[var(--mazelab-primary)] transition-colors">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-[var(--mazelab-primary)] transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-[var(--mazelab-primary)] transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
