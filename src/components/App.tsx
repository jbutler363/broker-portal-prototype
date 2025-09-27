import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ProspectSetup from './components/ProspectSetup';
import RiskNavigator from './components/RiskNavigator';
import PreVueInsights from './components/PreVueInsights';
import SafetyTools from './components/SafetyTools';
import RequestQuote from './components/RequestQuote';

export default function App() {
  const [activeTab, setActiveTab] = useState('prospect-upload');
  const [workflowStep, setWorkflowStep] = useState(1);
  const [currentProspect, setCurrentProspect] = useState({
    id: 1,
    companyName: 'Acme Manufacturing Corp',
    industry: 'Manufacturing',
    employeeCount: '450',
    location: 'Chicago, IL',
    contactName: 'Sarah Johnson',
    contactEmail: 'sarah.johnson@acmemanufacturing.com',
    contactPhone: '(312) 555-0123',
    renewalDate: '2024-12-31',
    currentCarrier: 'Liberty Mutual',
    annualPremium: '$156,800',
    website: 'https://www.acmemanufacturing.com',
    ein: '36-1234567',
    notes: 'Multi-location manufacturing company with warehouse and production facilities',
    createdAt: new Date().toISOString(),
    status: 'active'
  });
  const [uploadedDocs, setUploadedDocs] = useState(false);
  const [riskAnalysisComplete, setRiskAnalysisComplete] = useState(false);
  const [preVueComplete, setPreVueComplete] = useState(false);
  const [safetyToolsComplete, setSafetyToolsComplete] = useState(false);

  const handleProspectCreated = (prospectData: any) => {
    setCurrentProspect(prospectData);
    setWorkflowStep(1);
  };

  const handleDocsUploaded = () => {
    setUploadedDocs(true);
    setWorkflowStep(2);
    setActiveTab('risk-navigator');
  };

  const handleRiskAnalysisComplete = () => {
    setRiskAnalysisComplete(true);
    setWorkflowStep(3);
    setActiveTab('prevue-insights');
  };

  const handlePreVueComplete = () => {
    setPreVueComplete(true);
    setWorkflowStep(4);
    setActiveTab('safety-tools');
  };

  const handleSafetyToolsComplete = () => {
    setSafetyToolsComplete(true);
    setWorkflowStep(5);
    setActiveTab('request-quote');
  };

  const handleRequestQuote = () => {
    setActiveTab('request-quote');
  };

  const handleUploadClick = () => {
    setActiveTab('prospect-upload');
  };

  const handleNewProspect = () => {
    setCurrentProspect(null);
    setUploadedDocs(false);
    setRiskAnalysisComplete(false);
    setPreVueComplete(false);
    setSafetyToolsComplete(false);
    setWorkflowStep(1);
    setActiveTab('prospect-upload');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'prospect-upload':
        return (
          <ProspectSetup 
            onProspectCreated={handleProspectCreated}
            onDocsUploaded={handleDocsUploaded}
            workflowStep={1}
          />
        );
      case 'risk-navigator':
        return (
          <RiskNavigator 
            prospect={currentProspect}
            uploadedDocs={uploadedDocs}
            onAnalysisComplete={handleRiskAnalysisComplete}
            workflowStep={workflowStep}
          />
        );
      case 'prevue-insights':
        return (
          <PreVueInsights
            prospect={currentProspect}
            onPreVueComplete={handlePreVueComplete}
            workflowStep={workflowStep}
          />
        );
      case 'safety-tools':
        return (
          <SafetyTools 
            prospect={currentProspect}
            onToolsComplete={handleSafetyToolsComplete}
            workflowStep={workflowStep}
          />
        );
      case 'request-quote':
        return (
          <RequestQuote 
            prospect={currentProspect}
            workflowStep={workflowStep}
          />
        );
      default:
        return (
          <ProspectSetup 
            onProspectCreated={handleProspectCreated}
            onDocsUploaded={handleDocsUploaded}
            workflowStep={1}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onUploadClick={handleUploadClick}
        currentProspect={currentProspect}
        workflowStep={workflowStep}
        onRequestQuote={handleRequestQuote}
        onNewProspect={handleNewProspect}
      />
      <Navigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        workflowStep={workflowStep}
        currentProspect={currentProspect}
        onRequestQuote={handleRequestQuote}
      />
      <main className="bg-gray-50">
        {renderContent()}
      </main>
    </div>
  );
}