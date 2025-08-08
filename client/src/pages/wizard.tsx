import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { WizardHeader } from "@/components/wizard/wizard-header";
import { ProgressBar } from "@/components/wizard/progress-bar";
import { WelcomeStep } from "@/components/wizard/welcome-step";
import { ContactStep } from "@/components/wizard/contact-step";
import { CompanyProfileStep } from "@/components/wizard/company-profile-step";
import { ProjectRequirementsStep } from "@/components/wizard/project-requirements-step";
import { PreferencesStep } from "@/components/wizard/preferences-step";
import { ThankYouStep } from "@/components/wizard/thank-you-step";
import { useWizard } from "@/hooks/use-wizard";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { WizardStep } from "@/types/wizard";

export default function Wizard() {
  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    progress,
    formData,
    nextStep,
    previousStep,
    updateContactInfo,
    updateCompanyProfile,
    updateProjectRequirements,
    updatePreferences,
    canGoNext,
    canGoPrevious,
  } = useWizard();

  const { toast } = useToast();

  const submitFormMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/form-submission", data);
    },
    onSuccess: () => {
      toast({
        title: "Assessment Completed!",
        description: "Your submission has been received. We'll be in touch soon.",
      });
      nextStep();
    },
    onError: (error: any) => {
      toast({
        title: "Submission Failed",
        description: error.message || "There was an error submitting your assessment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFinalSubmit = () => {
    if (formData.contactInfo && formData.companyProfile && formData.projectRequirements && formData.preferences) {
      submitFormMutation.mutate(formData);
    } else {
      toast({
        title: "Incomplete Form",
        description: "Please complete all required sections before submitting.",
        variant: "destructive",
      });
    }
  };

  const getStepName = (step: WizardStep): string => {
    const stepNames = {
      'welcome': 'Welcome',
      'contact': 'Contact',
      'company-profile': 'Profile',
      'project-requirements': 'Requirements',
      'preferences': 'Preferences',
      'thank-you': 'Complete'
    };
    return stepNames[step];
  };

  const handleNext = () => {
    if (currentStep === 'preferences') {
      handleFinalSubmit();
    } else {
      nextStep();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[var(--mazelab-dark)]">
      <WizardHeader />
      
      {currentStep !== 'welcome' && currentStep !== 'thank-you' && (
        <ProgressBar 
          currentStep={currentStepIndex}
          totalSteps={totalSteps}
          progress={progress}
          stepName={getStepName(currentStep)}
        />
      )}

      <main className="flex-1 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {currentStep === 'welcome' && (
              <WelcomeStep key="welcome" onNext={nextStep} />
            )}
            
            {currentStep === 'contact' && (
              <ContactStep
                key="contact"
                data={formData.contactInfo || {}}
                onNext={handleNext}
                onPrevious={previousStep}
                onUpdate={updateContactInfo}
              />
            )}
            
            {currentStep === 'company-profile' && (
              <CompanyProfileStep
                key="company-profile"
                data={formData.companyProfile || {}}
                onNext={handleNext}
                onPrevious={previousStep}
                onUpdate={updateCompanyProfile}
              />
            )}
            
            {currentStep === 'project-requirements' && (
              <ProjectRequirementsStep
                key="project-requirements"
                data={formData.projectRequirements || {}}
                onNext={handleNext}
                onPrevious={previousStep}
                onUpdate={updateProjectRequirements}
              />
            )}
            
            {currentStep === 'preferences' && (
              <PreferencesStep
                key="preferences"
                data={formData.preferences || {}}
                onNext={handleNext}
                onPrevious={previousStep}
                onUpdate={updatePreferences}
              />
            )}
            
            {currentStep === 'thank-you' && (
              <ThankYouStep key="thank-you" />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 sm:mb-0">
              <div className="w-6 h-6 bg-[var(--mazelab-primary)] rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">M</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-300">© 2025 MazeLab. All rights reserved.</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-[var(--mazelab-primary)] transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-[var(--mazelab-primary)] transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
