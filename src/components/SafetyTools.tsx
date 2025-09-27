import React, { useState } from 'react';
import { Shield, FileText, BarChart3, CheckCircle, ArrowRight, AlertTriangle, TrendingUp, Users, Clock, Download } from 'lucide-react';

interface SafetyToolsProps {
  prospect: any;
  onToolsComplete: () => void;
  onRequestQuote: () => void;
  workflowStep: number;
}

export default function SafetyTools({ prospect, onToolsComplete, onRequestQuote, workflowStep }: SafetyToolsProps) {
  const [activeTab, setActiveTab] = useState('rtw');
  const [rtwComplete, setRtwComplete] = useState(false);
  const [analyticsComplete, setAnalyticsComplete] = useState(false);
  const [policyComplete, setPolicyComplete] = useState(false);

  const safetyTools = [
    {
      id: 'rtw',
      title: 'Return to Work Program',
      description: 'Comprehensive RTW analysis and recommendations',
      status: rtwComplete ? 'complete' : 'pending',
      icon: Users
    },
    {
      id: 'analytics',
      title: 'Advanced Safety Analytics',
      description: 'Predictive analytics and risk modeling',
      status: analyticsComplete ? 'complete' : 'pending',
      icon: BarChart3
    },
    {
      id: 'policy',
      title: 'Safety Policy Review',
      description: 'Policy compliance and optimization review',
      status: policyComplete ? 'complete' : 'pending',
      icon: FileText
    },
    {
      id: 'claims-triage',
      title: 'Claims Triage',
      description: 'Monitor injured worker care & communication tone',
      status: 'available',
      icon: Shield
    }
  ];

  const rtwAnalysis = {
    currentScore: 72,
    industryAverage: 85,
    recommendations: [
      'Implement modified duty program for ergonomic injuries',
      'Establish clear communication protocols with healthcare providers',
      'Create supervisor training program for RTW coordination',
      'Develop job accommodation assessment process'
    ],
    potentialSavings: '$156,000',
    implementationTime: '60-90 days'
  };

  const analyticsInsights = {
    riskScore: 7.2,
    predictedClaims: 23,
    costReduction: '$347,000',
    keyFactors: [
      'Ergonomic risks in warehouse operations',
      'Fall hazards in manufacturing areas',
      'Vehicle safety in loading zones'
    ]
  };

  const policyReview = {
    overallScore: 78,
    policies: [
      { name: 'Safety Program', score: 85, status: 'Good' },
      { name: 'RTW Policy', score: 72, status: 'Needs Improvement' },
      { name: 'Incident Reporting', score: 90, status: 'Excellent' },
      { name: 'Training Requirements', score: 65, status: 'Needs Improvement' }
    ]
  };

  const handleCompleteRTW = () => {
    setRtwComplete(true);
    if (analyticsComplete && policyComplete) {
      onToolsComplete();
    }
  };

  const handleCompleteAnalytics = () => {
    setAnalyticsComplete(true);
    if (rtwComplete && policyComplete) {
      onToolsComplete();
    }
  };

  const handleCompletePolicy = () => {
    setPolicyComplete(true);
    if (rtwComplete && analyticsComplete) {
      onToolsComplete();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  if (!prospect) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-yellow-900">No Prospect Selected</h3>
              <p className="text-yellow-700">Please create a prospect first before accessing Safety Tools.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 pb-24">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Safety Tools</h2>
        <p className="text-gray-600">
          Comprehensive safety analysis including RTW programs, advanced analytics, and policy review for {prospect.companyName}
        </p>
      </div>

      {/* Tool Selection */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Safety Analysis Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {safetyTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTab(tool.id)}
                className={`p-6 rounded-lg border-2 transition-colors text-left ${
                  activeTab === tool.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`h-6 w-6 ${activeTab === tool.id ? 'text-blue-600' : 'text-gray-600'}`} />
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(tool.status)}`}>
                    {tool.status === 'complete' ? 'Complete' : 'Pending'}
                  </span>
                </div>
                <h4 className={`font-medium mb-2 ${activeTab === tool.id ? 'text-blue-900' : 'text-gray-900'}`}>
                  {tool.title}
                </h4>
                <p className={`text-sm ${activeTab === tool.id ? 'text-blue-700' : 'text-gray-600'}`}>
                  {tool.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool Content */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
        {activeTab === 'rtw' && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Return to Work Program Analysis
            </h3>

            {/* RTW Policy Upload Section */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-gray-900 mb-4">Upload Current RTW Policy</h4>
              <p className="text-gray-600 mb-4">
                Upload your current Return to Work policy for comprehensive analysis and gap identification.
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4">
                <FileText className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-2">Drop RTW policy here or click to browse</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  id="rtw-policy-upload"
                />
                <label
                  htmlFor="rtw-policy-upload"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors"
                >
                  Select RTW Policy
                </label>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">No policy? We can generate one for you.</span>
                <button className="text-sm text-blue-600 hover:text-blue-800 transition-colors">
                  Generate RTW Policy for {prospect.industry}
                </button>
              </div>
            </div>

            {/* Policy Analysis Results */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-gray-900 mb-4">Policy Analysis Results</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-orange-600">68%</h5>
                  <p className="text-sm text-orange-700">Policy Completeness</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-red-600">7</h5>
                  <p className="text-sm text-red-700">Gaps Identified</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-green-600">$89K</h5>
                  <p className="text-sm text-green-700">Potential Savings</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <h5 className="font-medium text-red-900">Critical Gap: Modified Duty Program</h5>
                  <p className="text-sm text-red-700">No structured modified duty options for ergonomic injuries. Impact: $34K in extended claim costs.</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h5 className="font-medium text-orange-900">Gap: Communication Protocols</h5>
                  <p className="text-sm text-orange-700">Unclear communication process between HR, supervisors, and healthcare providers. Impact: $28K in delays.</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h5 className="font-medium text-yellow-900">Improvement: Supervisor Training</h5>
                  <p className="text-sm text-yellow-700">No formal training program for supervisors on RTW coordination. Impact: $27K in inefficiencies.</p>
                </div>
              </div>

              <div className="mt-6 flex space-x-3">
                <button className="flex items-center px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                  <Download className="h-4 w-4 mr-2" />
                  Download Analysis Report
                </button>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Generate Improved Policy
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-red-600">{rtwAnalysis.currentScore}</h4>
                <p className="text-sm text-red-700">Current RTW Score</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-gray-600">{rtwAnalysis.industryAverage}</h4>
                <p className="text-sm text-gray-700">Industry Average</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-green-600">{rtwAnalysis.potentialSavings}</h4>
                <p className="text-sm text-green-700">Potential Savings</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Key Recommendations</h4>
              <ul className="space-y-2">
                {rtwAnalysis.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            {!rtwComplete && (
              <button
                onClick={handleCompleteRTW}
                className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Complete RTW Analysis
              </button>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Advanced Safety Analytics</h3>
            <p className="text-gray-600 mb-8">AI-powered safety insights and predictive analytics for proactive risk management.</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* What It Is */}
              <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
                <h4 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  What It Is
                </h4>
                <p className="text-blue-800 mb-4">
                  Advanced Safety Analytics is a comprehensive AI-powered platform that transforms your safety data into actionable insights. 
                  It combines machine learning algorithms with industry best practices to provide predictive analytics, real-time monitoring, 
                  and automated reporting capabilities.
                </p>
                <ul className="text-blue-800 space-y-2">
                  <li>• AI-powered risk prediction and trend analysis</li>
                  <li>• Real-time safety performance monitoring</li>
                  <li>• Automated compliance reporting and alerts</li>
                  <li>• Customizable dashboards and KPI tracking</li>
                  <li>• Integration with existing safety management systems</li>
                </ul>
              </div>

              {/* Who It's For */}
              <div className="bg-green-50 rounded-lg border border-green-200 p-6">
                <h4 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Who It's For
                </h4>
                <p className="text-green-800 mb-4">
                  Designed for organizations committed to proactive safety management and continuous improvement in their safety programs.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-900">Safety Directors & Managers</div>
                      <div className="text-sm text-green-700">Need comprehensive safety insights and reporting</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-900">Risk Management Teams</div>
                      <div className="text-sm text-green-700">Require predictive analytics for risk mitigation</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-900">Executive Leadership</div>
                      <div className="text-sm text-green-700">Want high-level safety performance visibility</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-900">Compliance Officers</div>
                      <div className="text-sm text-green-700">Need automated compliance monitoring and reporting</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Key Benefits
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 flex items-center">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                    <div className="text-center">
                      <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Predictive Insights</h5>
                      <p className="text-sm text-gray-600">Identify potential safety issues before they become incidents</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Clock className="h-6 w-6 text-green-600" />
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Real-Time Monitoring</h5>
                      <p className="text-sm text-gray-600">24/7 safety performance tracking and instant alerts</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <FileText className="h-6 w-6 text-purple-600" />
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Automated Reporting</h5>
                      <p className="text-sm text-gray-600">Generate comprehensive reports automatically</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <AlertTriangle className="h-6 w-6 text-yellow-600" />
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Risk Reduction</h5>
                      <p className="text-sm text-gray-600">Proactively address safety risks and prevent incidents</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="h-6 w-6 text-red-600" />
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Compliance Assurance</h5>
                      <p className="text-sm text-gray-600">Stay ahead of regulatory requirements and standards</p>
                    </div>
                    <div className="text-center">
                      <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="h-6 w-6 text-indigo-600" />
                      </div>
                      <h5 className="font-semibold text-gray-900 mb-2">Cost Savings</h5>
                      <p className="text-sm text-gray-600">Reduce incidents, claims, and associated costs</p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-1 flex items-center justify-center">
                  <div className="bg-white rounded-lg border border-gray-200 p-4 w-full max-w-xs">
                    <div className="aspect-square rounded-lg flex items-center justify-center mb-4">
                      <img 
                        src="/CompScience VMS Image.png" 
                        alt="CompScience VMS"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    </div>
                    <div className="text-center">
                      <h6 className="font-medium text-gray-900 mb-1">CompScience VMS</h6>
                      <p className="text-xs text-gray-600 mb-2">Plug-and-Play Video Management System with AI Analytics</p>
                      <a 
                        href="https://drive.google.com/file/d/1rXJ4slMeGQQ2OqMZLr93jnLft1oTJFEW/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                      >
                        Learn More
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipment Form */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Enter Shipping Details
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Name</label>
                  <input
                    type="text"
                    placeholder="Enter contact name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Address</label>
                  <textarea
                    rows={3}
                    placeholder="Enter complete shipping address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end">
                <button className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                  <FileText className="h-4 w-4 mr-2" />
                  Ship Device
                </button>
              </div>
            </div>

            {/* Resources Section */}
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Resources
              </h4>
              <div className="space-y-3">
                <a 
                  href="https://www.compscience.com/portal/?fileId=3424#" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors group"
                >
                  <div className="flex items-center">
                    <BarChart3 className="h-5 w-5 text-blue-600 mr-3" />
                    <div>
                      <div className="font-medium text-gray-900 group-hover:text-blue-900">Learn More about ASA for Construction</div>
                      <div className="text-sm text-gray-600">Comprehensive resources and documentation</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'policy' && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Safety Policy Review
            </h3>

            {/* Policy Upload Section */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-gray-900 mb-4">Upload Safety Policies</h4>
              <p className="text-gray-600 mb-4">
                Upload your current safety policies for comprehensive analysis, compliance checking, and improvement recommendations.
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4">
                <FileText className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-2">Drop safety policies here or click to browse</p>
                <p className="text-xs text-gray-500 mb-3">Supports PDF, Word documents, and text files</p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden"
                  id="safety-policy-upload"
                />
                <label
                  htmlFor="safety-policy-upload"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors"
                >
                  Select Safety Policies
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Common Policy Types:</h5>
                  <ul className="space-y-1">
                    <li>• General Safety Program</li>
                    <li>• Hazard Communication</li>
                    <li>• Personal Protective Equipment</li>
                    <li>• Lockout/Tagout</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Analysis Includes:</h5>
                  <ul className="space-y-1">
                    <li>• OSHA/ISO compliance checking</li>
                    <li>• Gap identification</li>
                    <li>• Risk mapping</li>
                    <li>• Clarity & readability scoring</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Comprehensive Policy Analysis Results */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-gray-900 mb-6">Comprehensive Policy Analysis</h4>
              
              {/* Analysis Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-blue-600">12</h5>
                  <p className="text-sm text-blue-700">Policies Analyzed</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-green-600">87%</h5>
                  <p className="text-sm text-green-700">OSHA Compliance</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-orange-600">23</h5>
                  <p className="text-sm text-orange-700">Gaps Identified</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-purple-600">6.8</h5>
                  <p className="text-sm text-purple-700">Readability Score</p>
                </div>
              </div>

              {/* Detailed Analysis Sections */}
              <div className="space-y-6">
                {/* Compliance & Gaps */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Compliance & Gap Analysis
                  </h5>
                  <div className="space-y-3">
                    <div className="flex items-start justify-between p-3 bg-red-50 rounded">
                      <div>
                        <p className="font-medium text-red-900">Missing: Confined Space Entry Procedures</p>
                        <p className="text-sm text-red-700">OSHA 1910.146 requirement not addressed</p>
                      </div>
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">Critical</span>
                    </div>
                    <div className="flex items-start justify-between p-3 bg-orange-50 rounded">
                      <div>
                        <p className="font-medium text-orange-900">Incomplete: Hazard Communication Program</p>
                        <p className="text-sm text-orange-700">Missing SDS management procedures</p>
                      </div>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">High</span>
                    </div>
                  </div>
                </div>

                {/* Risk Mapping */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    <BarChart3 className="h-5 w-5 text-blue-600 mr-2" />
                    Risk Coverage Mapping
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h6 className="text-sm font-medium text-gray-900 mb-2">Well Covered Risks:</h6>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Slip, trip, fall prevention (95% coverage)</li>
                        <li>• PPE requirements (92% coverage)</li>
                        <li>• Emergency procedures (88% coverage)</li>
                      </ul>
                    </div>
                    <div>
                      <h6 className="text-sm font-medium text-gray-900 mb-2">Weak Coverage Areas:</h6>
                      <ul className="text-sm text-red-700 space-y-1">
                        <li>• Ergonomic hazards (34% coverage)</li>
                        <li>• Vehicle/forklift safety (45% coverage)</li>
                        <li>• Chemical handling (52% coverage)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Clarity & Readability */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    <FileText className="h-5 w-5 text-purple-600 mr-2" />
                    Clarity & Readability Analysis
                  </h5>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Average reading level</span>
                      <span className="text-sm font-medium text-orange-600">Grade 12 (Too complex)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Vague language instances</span>
                      <span className="text-sm font-medium text-red-600">47 found</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Missing checklists/SOPs</span>
                      <span className="text-sm font-medium text-orange-600">8 procedures</span>
                    </div>
                  </div>
                </div>

                {/* Industry Benchmarking */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                    Industry Benchmarking
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-orange-600">72%</p>
                      <p className="text-sm text-gray-600">vs. Manufacturing Average</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-red-600">58%</p>
                      <p className="text-sm text-gray-600">vs. Best in Class</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">15th</p>
                      <p className="text-sm text-gray-600">Percentile Ranking</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex space-x-3">
                <button className="flex items-center px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                  <Download className="h-4 w-4 mr-2" />
                  Download Full Analysis
                </button>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Generate Improved Policies
                </button>
                <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  Enable Policy Q&A System
                </button>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
              <h4 className={`text-3xl font-bold ${getScoreColor(policyReview.overallScore)}`}>
                {policyReview.overallScore}/100
              </h4>
              <p className="text-sm text-gray-700">Overall Policy Score</p>
            </div>

            <div className="space-y-4 mb-6">
              {policyReview.policies.map((policy, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h5 className="font-medium text-gray-900">{policy.name}</h5>
                    <p className="text-sm text-gray-600">{policy.status}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${getScoreColor(policy.score)}`}>{policy.score}</p>
                    <p className="text-xs text-gray-500">Score</p>
                  </div>
                </div>
              ))}
            </div>

            {!policyComplete && (
              <button
                onClick={handleCompletePolicy}
                className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Complete Policy Review
              </button>
            )}
          </div>
        )}

        {activeTab === 'claims-triage' && (
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Claims Triage
            </h3>

            {/* Product Overview */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-blue-900 mb-3">AI-Powered Claims Monitoring & Communication Analysis</h4>
              <p className="text-blue-700 mb-4">
                Monitor whether injured workers are receiving appropriate care and analyze communication tone 
                between adjusters and claimants to identify potential issues before they escalate.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-blue-900 mb-2">Care Monitoring</h5>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Track treatment authorization delays</li>
                    <li>• Monitor medical appointment scheduling</li>
                    <li>• Identify gaps in care coordination</li>
                    <li>• Alert on extended treatment delays</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-blue-900 mb-2">Communication Analysis</h5>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Analyze adjuster-claimant communication tone</li>
                    <li>• Detect empathetic vs. combative language</li>
                    <li>• Monitor claimant satisfaction indicators</li>
                    <li>• Predict escalation risk</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* TPA Integration Requirements */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-gray-900 mb-4">TPA Integration Required</h4>
              <p className="text-gray-600 mb-4">
                Claims Triage requires integration with your Third Party Administrator (TPA) to access 
                claims data, adjuster notes, and communication records for analysis.
              </p>
              
              <div className="bg-yellow-50 rounded-lg p-4 mb-4">
                <h5 className="font-medium text-yellow-900 mb-2">Integration Requirements</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-yellow-700">Data Access:</span>
                    <ul className="text-yellow-700 mt-1 space-y-1 ml-4">
                      <li>• Claims notes and communications</li>
                      <li>• Medical authorization records</li>
                      <li>• Treatment timelines</li>
                      <li>• Adjuster interaction logs</li>
                    </ul>
                  </div>
                  <div>
                    <span className="text-yellow-700">Supported TPAs:</span>
                    <ul className="text-yellow-700 mt-1 space-y-1 ml-4">
                      <li>• Sedgwick</li>
                      <li>• Gallagher Bassett</li>
                      <li>• Crawford & Company</li>
                      <li>• Custom API integrations</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-medium text-gray-900 mb-2">Current TPA</h5>
                <p className="text-gray-600 text-sm mb-3">
                  {prospect.companyName} is currently working with: <strong>Sedgwick Claims Management</strong>
                </p>
                <p className="text-gray-600 text-sm">
                  Integration setup typically takes 2-3 weeks and includes secure API configuration, 
                  data mapping, and testing phases.
                </p>
              </div>
            </div>

            {/* Sample Analytics Dashboard */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-gray-900 mb-4">Sample Analytics Dashboard</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-red-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-red-600">23</h5>
                  <p className="text-sm text-red-700">High-Risk Claims</p>
                  <p className="text-xs text-red-600">Combative tone detected</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-orange-600">4.2 days</h5>
                  <p className="text-sm text-orange-700">Avg Care Delay</p>
                  <p className="text-xs text-orange-600">Above industry benchmark</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <h5 className="text-2xl font-bold text-green-600">87%</h5>
                  <p className="text-sm text-green-700">Empathy Score</p>
                  <p className="text-xs text-green-600">Recent improvement</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <h5 className="font-medium text-red-900">Alert: Escalation Risk</h5>
                  <p className="text-sm text-red-700">Claim #CLM-2024-0847 showing combative language patterns. Claimant satisfaction declining.</p>
                  <p className="text-xs text-red-600 mt-1">Recommended: Supervisor intervention within 24 hours</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h5 className="font-medium text-orange-900">Care Delay Warning</h5>
                  <p className="text-sm text-orange-700">Medical authorization pending for 6 days. Claimant expressing frustration.</p>
                  <p className="text-xs text-orange-600 mt-1">Recommended: Expedite authorization process</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h5 className="font-medium text-green-900">Positive Trend</h5>
                  <p className="text-sm text-green-700">Adjuster empathy scores improved 23% this month following training.</p>
                  <p className="text-xs text-green-600 mt-1">Impact: 15% reduction in claim escalations</p>
                </div>
              </div>
            </div>

            {/* Benefits & ROI */}
            <div className="bg-green-50 rounded-lg p-6 mb-6">
              <h4 className="font-medium text-green-900 mb-3">Expected Benefits</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-green-900 mb-2">Cost Reduction</h5>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• 25-35% reduction in claim escalations</li>
                    <li>• 15-20% decrease in legal involvement</li>
                    <li>• 10-15% reduction in claim duration</li>
                    <li>• Improved claimant satisfaction scores</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-medium text-green-900 mb-2">Operational Benefits</h5>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• Early intervention on problem claims</li>
                    <li>• Improved adjuster performance</li>
                    <li>• Better care coordination</li>
                    <li>• Reduced administrative burden</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-100 rounded-lg">
                <p className="text-green-800 text-sm">
                  <strong>Projected Annual Savings:</strong> $340,000 - $520,000 based on current claim volume and patterns
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="flex justify-center">
              <button className="flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors">
                Learn More
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Continue Button - Fixed at bottom */}
      {rtwComplete && analyticsComplete && policyComplete && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div></div>
            <button
              onClick={onToolsComplete}
              className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
            >
              Continue to Quote Request
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
            <button
              onClick={onRequestQuote}
              className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
            >
              Request Quote
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div></div>
          <button
            onClick={onToolsComplete}
            className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
          >
            Continue to Quote Request
            <ArrowRight className="h-4 w-4 ml-2" />
          </button>
          <button
            onClick={onRequestQuote}
            className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
          >
            Request Quote
          </button>
        </div>
      </div>
    </div>
  );
}