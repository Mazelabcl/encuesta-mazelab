import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WelcomeStep from "./WelcomeStep";
import ContactStep from "./ContactStep";
import CompanyProfileStep from "./CompanyProfileStep";
import ProjectRequirementsStep from "./ProjectRequirementsStep";
import PeakMonthsStep from "./PeakMonthsStep";
import ActivationTypeStep from "./ActivationTypeStep";
import PreferencesStep from "./PreferencesStep";
import ThankYouStep from "./ThankYouStep";

export interface FormData {
  // Contact Info
  nombre: string;
  empresa: string;
  email: string;
  celular: string;
  // Company Profile
  companyFocus: string[];
  companySize: string[];
  // Project Requirements
  clientSectors: string[];
  monthlyProjects: string;
  budgetRange: string;
  peakMonths: string[];
  activationType: string[];
  // Preferences
  painPoints: string[];
  providerPriorities: string[];
  upcomingProjects: string;
  switchReasons: string[];
  communicationChannel: string;
  bestTimeToContact: string;
  newsletter: string;
}

const initialFormData: FormData = {
  nombre: "",
  empresa: "",
  email: "",
  celular: "",
  companyFocus: [],
  companySize: [],
  clientSectors: [],
  monthlyProjects: "",
  budgetRange: "",
  peakMonths: [],
  activationType: [],
  painPoints: [],
  providerPriorities: [],
  upcomingProjects: "",
  switchReasons: [],
  communicationChannel: "",
  bestTimeToContact: "",
  newsletter: "",
};

export default function FormWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const totalSteps = 7;

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const progress = currentStep === 0 ? 0 : (currentStep / totalSteps) * 100;

  const stepVariants = {
    enter: { x: 300, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -300, opacity: 0 }
  };

  return (
    <div className="min-h-screen tech-bg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        {currentStep > 0 && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-green-400">Progreso</span>
              <span className="text-sm font-medium text-white">
                {currentStep} de {totalSteps}
              </span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2 tech-border">
              <motion.div
                className="progress-bar h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-black/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden tech-border">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
            >
              {currentStep === 0 && (
                <WelcomeStep
                  onNext={nextStep}
                  data-testid="welcome-step"
                />
              )}
              {currentStep === 1 && (
                <ContactStep
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  data-testid="contact-step"
                />
              )}
              {currentStep === 2 && (
                <CompanyProfileStep
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  data-testid="company-profile-step"
                />
              )}
              {currentStep === 3 && (
                <ProjectRequirementsStep
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  data-testid="project-requirements-step"
                />
              )}
              {currentStep === 4 && (
                <PeakMonthsStep
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  data-testid="peak-months-step"
                />
              )}
              {currentStep === 5 && (
                <ActivationTypeStep
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  data-testid="activation-type-step"
                />
              )}
              {currentStep === 6 && (
                <PreferencesStep
                  formData={formData}
                  updateFormData={updateFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  data-testid="preferences-step"
                />
              )}
              {currentStep === 7 && (
                <ThankYouStep
                  data-testid="thank-you-step"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}