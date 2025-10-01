import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StepIndicator from './components/StepIndicator';
import Step1Introduction from './components/Step1Introduction';
import Step2ProfileForm from './components/Step2ProfileForm';
import Step3Loading from './components/Step3Loading';
import Step4Results from './components/Step4Results';
import { ThemedBackground } from './components/ThemedBackground';
import { UserProfile, EligibilityResults } from './services/types';
import { getEligibility } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState(1);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [results, setResults] = useState<EligibilityResults | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [welcomeName, setWelcomeName] = useState<string | null>(null);

  useEffect(() => {
    // Check for a personalized name in the URL for a special welcome.
    const params = new URLSearchParams(window.location.search);
    const name = params.get('for');
    if (name) {
      setWelcomeName(name);
    }
  }, []);

  const totalSteps = 3; // Introduction doesn't count as a step in the indicator

  const handleStart = () => {
    setStep(2);
  };

  const handleSubmitProfile = async (profile: UserProfile) => {
    setUserProfile(profile);
    setStep(3);
    setError(null);
    try {
      const eligibilityResults = await getEligibility(profile);
      setResults(eligibilityResults);
      setStep(4);
    } catch (err) {
      console.error("Error getting eligibility:", err);
      setError("Sorry, we couldn't fetch your results at this time. Please try again later.");
      setStep(4);
    }
  };

  const handleReset = () => {
    setStep(1);
    setUserProfile(null);
    setResults(null);
    setError(null);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1Introduction onStart={handleStart} name={welcomeName} />;
      case 2:
        return <Step2ProfileForm onSubmit={handleSubmitProfile} />;
      case 3:
        return <Step3Loading />;
      case 4:
        return <Step4Results results={results} userProfile={userProfile} error={error} onReset={handleReset} />;
      default:
        return <Step1Introduction onStart={handleStart} name={welcomeName} />;
    }
  };

  return (
    <>
      <ThemedBackground step={step} />
      <div className="relative z-10 flex flex-col min-h-screen font-sans bg-transparent text-slate-800">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
                {step > 1 && step < 4 && <div className="mb-8"><StepIndicator currentStep={step-1} totalSteps={totalSteps} /></div>}
                <div className="bg-brand-surface/80 backdrop-blur-sm p-6 sm:p-10 rounded-2xl shadow-lg border border-slate-200/50">
                    {renderStep()}
                </div>
            </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;