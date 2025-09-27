import React, { useState } from 'react';
import ProspectSetup from './components/ProspectSetup';
import RiskNavigator from './components/RiskNavigator';
import PreVueInsights from './components/PreVueInsights';
import SafetyTools from './components/SafetyTools';
import RequestQuote from './components/RequestQuote';

export default function App() {
  const [currentStep, setCurrentStep] = useState('prospect');
  const [prospectData, setProspectData] = useState(null);

  const handleProspectComplete = (data: any) => {
    setProspectData(data);
    setCurrentStep('risk-navigator');
  };

  const handleRequestQuote = () => {
    setCurrentStep('request-quote');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'prospect':
        return <ProspectSetup onComplete={handleProspectComplete} onRequestQuote={handleRequestQuote} />;
      case 'risk-navigator':
        return <RiskNavigator onRequestQuote={handleRequestQuote} />;
      case 'prevue':
        return <PreVueInsights onRequestQuote={handleRequestQuote} />;
      case 'safety-tools':
        return <SafetyTools onRequestQuote={handleRequestQuote} />;
      case 'request-quote':
        return <RequestQuote />;
      default:
        return <ProspectSetup onComplete={handleProspectComplete} onRequestQuote={handleRequestQuote} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentStep()}
    </div>
  );
}
