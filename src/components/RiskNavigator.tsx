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

            {/* Sub Navigation */}
            <div className="mb-8">
              <nav className="flex space-x-8">
                {[
                  { id: 'business-profile', label: 'Business Profile' },
                  { id: 'financial-metrics', label: 'Financial Metrics' },
                  { id: 'risk-assessment', label: 'Risk Assessment' }
                ].map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSubSection(section.id)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeSubSection === section.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Business Profile Content */}
            {activeSubSection === 'business-profile' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent News Articles */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Recent News, OSHA Citations, Awards, etc.
                  </h5>
                  <div className="space-y-4">
                    {[
                      { 
                        type: 'OSHA Citation', 
                        title: 'Safety Violation at Chicago Plant', 
                        date: '2024-03-15', 
                        severity: 'High',
                        description: 'OSHA issued citation for inadequate fall protection measures'
                      },
                      { 
                        type: 'Company Expansion', 
                        title: 'New Milwaukee Facility Opens', 
                        date: '2024-02-28', 
                        severity: 'Low',
                        description: 'Company announces expansion with 50 new jobs'
                      },
                      { 
                        type: 'Safety Award', 
                        title: 'Safety Excellence Recognition', 
                        date: '2024-01-22', 
                        severity: 'Low',
                        description: 'Received state safety award for zero incidents in 2023'
                      },
                      { 
                        type: 'Press Hit', 
                        title: 'Industry Leadership Article', 
                        date: '2024-01-15', 
                        severity: 'Low',
                        description: 'Featured in Manufacturing Today for innovation practices'
                      }
                    ].map((article, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            article.type === 'OSHA Citation' ? 'bg-red-100 text-red-800' :
                            article.type === 'Company Expansion' ? 'bg-green-100 text-green-800' :
                            article.type === 'Safety Award' ? 'bg-blue-100 text-blue-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {article.type}
                          </span>
                          <span className="text-sm text-gray-500">{article.date}</span>
                        </div>
                        <h6 className="font-medium text-gray-900 mb-1">{article.title}</h6>
                        <p className="text-sm text-gray-600">{article.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Key Metrics
                  </h5>
                  <div className="space-y-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-900">Revenue Growth</span>
                        <span className="text-2xl font-bold text-blue-600">+12.5%</span>
                      </div>
                      <p className="text-xs text-blue-700 mt-1">Year over year growth</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-900">Employee Count</span>
                        <span className="text-2xl font-bold text-green-600">320</span>
                      </div>
                      <p className="text-xs text-green-700 mt-1">Full-time employees</p>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-yellow-900">Safety Score</span>
                        <span className="text-2xl font-bold text-yellow-600">8.7/10</span>
                      </div>
                      <p className="text-xs text-yellow-700 mt-1">Industry benchmark</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-purple-900">Risk Rating</span>
                        <span className="text-2xl font-bold text-purple-600">Medium</span>
                      </div>
                      <p className="text-xs text-purple-700 mt-1">Overall risk assessment</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Financial Metrics Content */}
            {activeSubSection === 'financial-metrics' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h5 className="text-lg font-medium text-gray-900 mb-4">Financial Overview</h5>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Annual Revenue</span>
                      <span className="font-semibold">$18.2M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Payroll</span>
                      <span className="font-semibold">$12.8M</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Assets</span>
                      <span className="font-semibold">$25.4M</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h5 className="text-lg font-medium text-gray-900 mb-4">Risk Metrics</h5>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">EMR</span>
                      <span className="font-semibold">1.15</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Loss Ratio</span>
                      <span className="font-semibold">2.1%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Frequency</span>
                      <span className="font-semibold">0.8</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Risk Assessment Content */}
            {activeSubSection === 'risk-assessment' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h5 className="text-lg font-medium text-gray-900 mb-4">Risk Factors</h5>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Industry Risk</span>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">Medium</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Safety Record</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Good</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Financial Stability</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Strong</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h5 className="text-lg font-medium text-gray-900 mb-4">Recommendations</h5>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                      <span className="text-sm text-gray-700">Implement enhanced safety training program</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                      <span className="text-sm text-gray-700">Consider cyber liability coverage</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                      <span className="text-sm text-gray-700">Review workers compensation program</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === 'talking-points' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Talking Points & Solutions</h3>
            <p className="text-gray-600 mb-6">Personalized communication tools and solutions.</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Email Configuration */}
              <div className="space-y-6">
                {/* Audience Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Audience</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'cfo', label: 'CFO' },
                      { id: 'ceo', label: 'CEO' },
                      { id: 'risk-manager', label: 'Risk Manager' },
                      { id: 'hr-director', label: 'HR Director' }
                    ].map((audience) => (
                      <button
                        key={audience.id}
                        onClick={() => setEmailAudience(audience.id)}
                        className={`px-3 py-2 text-sm rounded-md transition-colors ${
                          emailAudience === audience.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {audience.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tone Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Tone</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'professional', label: 'Professional' },
                      { id: 'encouraging', label: 'Encouraging' },
                      { id: 'direct', label: 'Direct' },
                      { id: 'conversational', label: 'Conversational' },
                      { id: 'humorous', label: 'Humorous' }
                    ].map((tone) => (
                      <button
                        key={tone.id}
                        onClick={() => setEmailTone(tone.id)}
                        className={`px-3 py-2 text-sm rounded-md transition-colors ${
                          emailTone === tone.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {tone.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Personal Context */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Personal Context</label>
                  <textarea
                    value={emailContext}
                    onChange={(e) => setEmailContext(e.target.value)}
                    placeholder="e.g., 'Hope you enjoyed the Cubs game last night!', 'Looking forward to our dinner next week', 'Hope the kids are doing well'"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                  />
                </div>

                {/* Products */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Products</label>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <h6 className="text-sm font-medium text-gray-900 mb-2">Standard Products</h6>
                      <div className="grid grid-cols-2 gap-2">
                        {standardProducts.map((product) => (
                          <label key={product} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={selectedProducts.includes(product)}
                              onChange={() => toggleProduct(product)}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="ml-2 text-sm text-gray-700">{product}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h6 className="text-sm font-medium text-gray-900 mb-2">Add-ons</h6>
                      <div className="grid grid-cols-2 gap-2">
                        {addOnProducts.map((product) => (
                          <label key={product} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={selectedProducts.includes(product)}
                              onChange={() => toggleProduct(product)}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <span className="ml-2 text-sm text-gray-700">{product}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Preview */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-lg font-medium text-gray-900">Email Preview</h4>
                  <div className="flex space-x-2">
                    <button
                      onClick={copyEmailToClipboard}
                      className="px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Copy Email
                    </button>
                    <button
                      onClick={() => {
                        const emailText = generateEmail();
                        navigator.clipboard.writeText(emailText);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Generate Email
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono">
                    {generateEmail()}
                  </pre>
                </div>
              </div>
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
