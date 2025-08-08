import { WizardStep } from "@/types/wizard";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  progress: number;
  stepName: string;
}

export function ProgressBar({ currentStep, totalSteps, progress, stepName }: ProgressBarProps) {
  const steps = [
    { number: 1, name: 'Welcome' },
    { number: 2, name: 'Contact' },
    { number: 3, name: 'Profile' },
    { number: 4, name: 'Requirements' },
    { number: 5, name: 'Preferences' },
    { number: 6, name: 'Complete' },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
            Step {currentStep} of {totalSteps}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {stepName}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            className="bg-[var(--mazelab-primary)] h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Step Indicators */}
        <div className="flex justify-between mt-4">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step.number <= currentStep 
                  ? 'bg-[var(--mazelab-primary)] text-white' 
                  : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
              }`}>
                {step.number}
              </div>
              <span className={`text-xs mt-1 ${
                step.number <= currentStep 
                  ? 'text-gray-600 dark:text-gray-300' 
                  : 'text-gray-500 dark:text-gray-400'
              }`}>
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
