import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText, 
  MapPin, 
  Users, 
  Shield,
  Printer
} from 'lucide-react';

interface RiskNavigatorProps {
  onRequestQuote: () => void;
}

export default function RiskNavigator({ onRequestQuote }: RiskNavigatorProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [activeSubSection, setActiveSubSection] = useState('business-profile');
  const [emailTone, setEmailTone] = useState('professional');
  const [emailContext, setEmailContext] = useState('');
  const [emailAudience, setEmailAudience] = useState('cfo');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const handlePrint = () => {
    window.print();
  };

  const copyEmailToClipboard = () => {
    const emailText = generateEmail();
    navigator.clipboard.writeText(emailText);
  };

  const generateEmail = () => {
    const greeting = emailAudience === 'cfo' ? 'Dear CFO' : 
                    emailAudience === 'ceo' ? 'Dear CEO' :
                    emailAudience === 'risk-manager' ? 'Dear Risk Manager' :
                    emailAudience === 'hr-director' ? 'Dear HR Director' :
                    'Dear Team';

    const toneText = emailTone === 'professional' ? 'professionally' :
                     emailTone === 'encouraging' ? 'with encouragement' :
                     emailTone === 'direct' ? 'directly' :
                     emailTone === 'conversational' ? 'in a conversational manner' :
                     'with a touch of humor';

    const contextText = emailContext ? `\n\nContext: ${emailContext}` : '';

    return `${greeting},

I hope this email finds you well. I wanted to reach out ${toneText} regarding your company's risk management and insurance needs.

${contextText}

Based on our analysis, we believe we can provide significant value to your organization through our comprehensive risk management solutions.

Best regards,
Your Insurance Partner`;
  };

  const standardProducts = [
    'General Liability',
    'Workers Compensation',
    'Commercial Auto',
    'Property Insurance',
    'Cyber Liability',
    'Employment Practices Liability'
  ];

  const addOnProducts = [
    'Umbrella Coverage',
    'Directors & Officers',
    'Professional Liability',
    'Crime Coverage',
    'Equipment Breakdown',
    'Business Interruption'
  ];

  const toggleProduct = (product: string) => {
    setSelectedProducts(prev => 
      prev.includes(product) 
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Risk Navigator</h1>
              <p className="text-gray-600 mt-1">Comprehensive risk analysis and insights</p>
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Business Profile' },
              { id: 'talking-points', label: 'Talking Points & Solutions' },
              { id: 'claims', label: 'Claims Insights' },
              { id: 'benchmarking', label: 'Benchmarking' },
              { id: 'safety-culture', label: 'Safety Culture' }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeSection === section.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Sections */}
        {activeSection === 'overview' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Business Profile</h3>
            <p className="text-gray-600 mb-6">Comprehensive business analysis and risk assessment.</p>
            
            <div className="text-center py-8">
              <p className="text-gray-500">Business profile analysis coming soon...</p>
            </div>
          </div>
        )}

        {activeSection === 'talking-points' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Talking Points & Solutions</h3>
            <p className="text-gray-600 mb-6">Personalized communication tools and solutions.</p>
            
            <div className="text-center py-8">
              <p className="text-gray-500">Talking points and solutions coming soon...</p>
            </div>
          </div>
        )}

        {activeSection === 'claims' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Claims Insights</h3>
            <p className="text-gray-600 mb-6">Comprehensive claims analysis and risk assessment.</p>
            
            <div className="text-center py-8">
              <p className="text-gray-500">Claims analysis coming soon...</p>
            </div>
          </div>
        )}

        {activeSection === 'benchmarking' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Benchmarking</h3>
            <p className="text-gray-600 mb-6">Industry comparisons and performance metrics.</p>
            
            <div className="text-center py-8">
              <p className="text-gray-500">Benchmarking analysis coming soon...</p>
            </div>
          </div>
        )}

        {activeSection === 'safety-culture' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Safety Culture</h3>
            <p className="text-gray-600 mb-6">Assessment of safety programs, training, and compliance.</p>
            
            <div className="text-center py-8">
              <p className="text-gray-500">Safety culture analysis coming soon...</p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveSection('overview')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← Back to Overview
            </button>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={onRequestQuote}
              className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
