
import React from 'react';

interface StepProps {
  title: string;
  stepId: string;
  activeStep: string;
  setActiveStep: (stepId: string) => void;
  children: React.ReactNode;
}

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
  </svg>
);


export const Step: React.FC<StepProps> = ({ title, stepId, activeStep, setActiveStep, children }) => {
  const isOpen = activeStep === stepId;

  const handleToggle = () => {
    setActiveStep(isOpen ? '' : stepId);
  };

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={handleToggle}
        className="w-full flex justify-between items-center py-4 text-left"
        aria-expanded={isOpen}
      >
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <ChevronDownIcon className={`w-6 h-6 text-pink-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="pb-6 pt-2">
          {children}
        </div>
      </div>
    </div>
  );
};
