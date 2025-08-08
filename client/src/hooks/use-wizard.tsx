import { useState, useCallback } from "react";
import { WizardStep, WizardFormData, ContactInfo, CompanyProfile, ProjectRequirements, Preferences } from "@/types/wizard";

const WIZARD_STEPS: WizardStep[] = [
  'welcome',
  'contact', 
  'company-profile',
  'project-requirements',
  'preferences',
  'thank-you'
];

export function useWizard() {
  const [currentStep, setCurrentStep] = useState<WizardStep>('welcome');
  const [formData, setFormData] = useState<Partial<WizardFormData>>({});

  const currentStepIndex = WIZARD_STEPS.indexOf(currentStep);
  const totalSteps = WIZARD_STEPS.length;
  const progress = ((currentStepIndex + 1) / totalSteps) * 100;

  const nextStep = useCallback(() => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < WIZARD_STEPS.length) {
      setCurrentStep(WIZARD_STEPS[nextIndex]);
    }
  }, [currentStepIndex]);

  const previousStep = useCallback(() => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(WIZARD_STEPS[prevIndex]);
    }
  }, [currentStepIndex]);

  const goToStep = useCallback((step: WizardStep) => {
    setCurrentStep(step);
  }, []);

  const updateContactInfo = useCallback((data: Partial<ContactInfo>) => {
    setFormData(prev => ({
      ...prev,
      contactInfo: { ...prev.contactInfo, ...data } as ContactInfo
    }));
  }, []);

  const updateCompanyProfile = useCallback((data: Partial<CompanyProfile>) => {
    setFormData(prev => ({
      ...prev,
      companyProfile: { ...prev.companyProfile, ...data } as CompanyProfile
    }));
  }, []);

  const updateProjectRequirements = useCallback((data: Partial<ProjectRequirements>) => {
    setFormData(prev => ({
      ...prev,
      projectRequirements: { ...prev.projectRequirements, ...data } as ProjectRequirements
    }));
  }, []);

  const updatePreferences = useCallback((data: Partial<Preferences>) => {
    setFormData(prev => ({
      ...prev,
      preferences: { ...prev.preferences, ...data } as Preferences
    }));
  }, []);

  const canGoNext = useCallback(() => {
    return currentStepIndex < WIZARD_STEPS.length - 1;
  }, [currentStepIndex]);

  const canGoPrevious = useCallback(() => {
    return currentStepIndex > 0;
  }, [currentStepIndex]);

  return {
    currentStep,
    currentStepIndex: currentStepIndex + 1,
    totalSteps,
    progress,
    formData,
    nextStep,
    previousStep,
    goToStep,
    updateContactInfo,
    updateCompanyProfile,
    updateProjectRequirements,
    updatePreferences,
    canGoNext,
    canGoPrevious,
  };
}
