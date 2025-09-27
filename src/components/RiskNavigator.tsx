import { useState } from 'react';
import { 
  BarChart3, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText, 
  Printer,
  FileX,
  Stethoscope,
  Timer,
  Calendar,
  TrendingUp,
  AlertCircle,
  Users
} from 'lucide-react';

interface RiskNavigatorProps {
  onRequestQuote: () => void;
}

export default function RiskNavigator({ onRequestQuote }: RiskNavigatorProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [emailTone, setEmailTone] = useState('professional');
  const [emailContext, setEmailContext] = useState('');
  const [emailAudience, setEmailAudience] = useState('cfo');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'PreVue Hazard Analysis App',
    'SafetyCenter App', 
    'Restaurant Compliance & Safety Reports',
    'Risk Reduction Program',
    '5G Mobile Field Cameras'
  ]);

  const handlePrint = () => {
    window.print();
  };

  const copyEmailToClipboard = () => {
    const emailText = generateEmail();
    navigator.clipboard.writeText(emailText);
  };

  const generateEmail = () => {
    const contextText = emailContext ? `\n\n${emailContext}\n` : '';

    const productsText = selectedProducts.length > 0 
      ? `\n\nRecommended Solutions:\n\n${selectedProducts.map(product => `• ${product}`).join('\n')}\n`
      : '';

    return `Dear Acme Manufacturing Corp Team,

I hope this email finds you well. Following our recent analysis of your risk profile, I wanted to share some key findings and recommendations that could significantly improve your risk management outcomes.

Our analysis revealed several key areas of concern:
• Rising Workers Comp Claims: Your current claim frequency is 23 claims this year, with back injuries representing 46% of total losses
• Vehicle Accident Trends: Auto liability claims are showing concerning patterns that could be addressed proactively
• Site Concentration Risk: Your Chicago facility shows higher risk scores (8.2/10) compared to other locations
• Return-to-Work Delays: Current average claim duration is 127 days, with 8 open claims currently being managed

How We Work:

We specialize in transforming reactive risk management into proactive prevention. Our AI-powered platform analyzes your data to identify patterns and predict potential issues before they become costly claims. We focus on early intervention, behavioral analytics, and predictive modeling to help companies like yours reduce claims frequency and severity.${contextText}${productsText}

I'd love to schedule a brief call to discuss how these solutions can be tailored to your specific needs and timeline.

Best regards,
Your Insurance Partner`;
  };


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


            {/* Business Profile Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Company Info and News */}
              <div className="space-y-6">
                  {/* Company Information */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h5 className="text-lg font-medium text-gray-900 mb-4">Company Information</h5>
                    <div className="space-y-4">
                <div>
                        <h6 className="font-semibold text-gray-900 text-lg">Acme Manufacturing Corp</h6>
                        <p className="text-sm text-gray-600">Manufacturing - Metal Fabrication</p>
                      </div>
                      <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">NAICS Code:</span>
                          <span className="font-medium">332710</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SIC Code:</span>
                          <span className="font-medium">3441</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Industry:</span>
                          <span className="font-medium">Manufacturing - Metal Fabrication</span>
                    </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Website:</span>
                          <span className="font-medium text-blue-600">https://www.acmemanufacturing.com</span>
                    </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">LinkedIn:</span>
                          <span className="font-medium text-blue-600">linkedin.com/company/acme-manufacturing-corp</span>
                    </div>
                  </div>
                      <div className="mt-4">
                        <h6 className="font-semibold text-gray-900 mb-2">Company Overview</h6>
                        <p className="text-sm text-gray-700">
                          Acme Manufacturing Corp is a leading precision metal fabrication company specializing in custom CNC machining, welding, and assembly for automotive, aerospace, and defense industries. Founded in 1987, the company operates multiple facilities and serves Fortune 500 clients with ISO 9001:2015 and AS9100D certifications.
                        </p>
                </div>
                </div>
              </div>

                  {/* Recent News */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="text-lg font-medium text-gray-900 flex items-center">
                        <BarChart3 className="h-5 w-5 mr-2" />
                        Recent News, OSHA Citations, Awards, etc.
                      </h5>
                      <button
                        onClick={() => {
                          const companyName = "Acme Manufacturing Corp";
                          const oshaUrl = `https://www.osha.gov/ords/imis/establishment.search?p_logger=1&establishment=${encodeURIComponent(companyName)}`;
                          window.open(oshaUrl, '_blank');
                        }}
                        className="flex items-center px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors"
                      >
                        <AlertTriangle className="h-4 w-4 mr-1.5" />
                        Search OSHA Records
                      </button>
                    </div>
                    <div className="space-y-4">
                      {[
                        { 
                          type: 'Company Expansion', 
                          title: 'Acme Manufacturing Expands Operations with New Detroit Facility', 
                          date: '2024-03-15', 
                          severity: 'Low',
                          description: 'Company announces major expansion with new 50,000 sq ft facility'
                        },
                        { 
                          type: 'OSHA Citation', 
                          title: 'OSHA Cites Acme Manufacturing for Safety Violations at Chicago Plant', 
                          date: '2024-03-08', 
                          severity: 'High',
                          description: 'OSHA issued citation for inadequate fall protection measures'
                        },
                        { 
                          type: 'Safety Award', 
                          title: 'Acme Manufacturing Receives National Safety Excellence Award', 
                          date: '2024-02-28', 
                          severity: 'Low',
                          description: 'Recognized for outstanding safety record and zero incidents in 2023'
                        },
                        { 
                          type: 'Press Hit', 
                          title: 'Precision Metal Fabrication Leader Acme Wins Defense Contract', 
                          date: '2024-02-28', 
                          severity: 'Low',
                          description: 'Featured in Manufacturing Today for $2.5M defense contract win'
                        },
                        { 
                          type: 'Safety Update', 
                          title: 'Acme Manufacturing Implements Advanced Safety Protocols', 
                          date: '2024-02-10', 
                          severity: 'Low',
                          description: 'Company rolls out new safety training program across all facilities'
                      }
                    ].map((article, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              article.type === 'OSHA Citation' ? 'bg-red-100 text-red-800' :
                              article.type === 'Company Expansion' ? 'bg-green-100 text-green-800' :
                              article.type === 'Safety Award' ? 'bg-blue-100 text-blue-800' :
                              article.type === 'Press Hit' ? 'bg-purple-100 text-purple-800' :
                              'bg-yellow-100 text-yellow-800'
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

                  {/* Google Ratings */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                      Google Ratings
                  </h5>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">Overall Rating</p>
                          <p className="text-xs text-gray-600">Based on 47 reviews</p>
                  </div>
                        <div className="text-right">
                    <div className="flex items-center">
                            <span className="text-2xl font-bold text-gray-900">4.2</span>
                            <span className="text-yellow-400 ml-1">★★★★☆</span>
                      </div>
                          <p className="text-xs text-gray-500">Last updated: 2024-03-20</p>
                      </div>
                    </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Customer Service</span>
                    <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">4.5</span>
                            <span className="text-yellow-400">★★★★★</span>
                      </div>
                      </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Product Quality</span>
                          <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">4.1</span>
                            <span className="text-yellow-400">★★★★☆</span>
                    </div>
                  </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Delivery Time</span>
                    <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">3.8</span>
                            <span className="text-yellow-400">★★★★☆</span>
                      </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Glassdoor Ratings */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Glassdoor Ratings
                    </h5>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">Overall Rating</p>
                          <p className="text-xs text-gray-600">Based on 23 employee reviews</p>
                        </div>
                        <div className="text-right">
                    <div className="flex items-center">
                            <span className="text-2xl font-bold text-gray-900">3.8</span>
                            <span className="text-yellow-400 ml-1">★★★★☆</span>
                      </div>
                          <p className="text-xs text-gray-500">Last updated: 2024-03-15</p>
                      </div>
                    </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Work-Life Balance</span>
                          <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">4.2</span>
                            <span className="text-yellow-400">★★★★☆</span>
                  </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Culture & Values</span>
                    <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">3.9</span>
                            <span className="text-yellow-400">★★★★☆</span>
                      </div>
                      </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Career Opportunities</span>
                          <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">3.5</span>
                            <span className="text-yellow-400">★★★☆☆</span>
                    </div>
                  </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Management</span>
                    <div className="flex items-center">
                            <span className="text-gray-900 font-medium mr-2">3.6</span>
                            <span className="text-yellow-400">★★★☆☆</span>
                      </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Key Metrics, Geographic Footprint, Class Codes */}
                <div className="space-y-6">
                  {/* Key Metrics */}
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h5 className="text-lg font-medium text-gray-900 mb-4">Key Metrics</h5>
                    <div className="space-y-4">
                      {/* Titles Row */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Annual Payroll</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Annual Revenue</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Total Employees (Estimate)</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Current Premium Estimate</p>
                        </div>
                      </div>
                      {/* Values Row */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="text-center flex items-center justify-center">
                          <p className="text-xl font-bold text-gray-900">$18.2M</p>
                        </div>
                        <div className="text-center flex items-center justify-center">
                          <p className="text-xl font-bold text-gray-900">$45.8M</p>
                        </div>
                        <div className="text-center flex items-center justify-center">
                          <p className="text-xl font-bold text-gray-900">450</p>
                        </div>
                        <div className="text-center flex items-center justify-center">
                          <p className="text-xl font-bold text-gray-900">$2.4M</p>
                        </div>
                      </div>
                    </div>
            </div>
            
                  {/* Geographic Footprint */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h5 className="text-lg font-medium text-gray-900 mb-4">Geographic Footprint</h5>
                <div className="space-y-3">
                  {[
                        { location: 'Chicago Main Plant', city: 'Chicago, IL', employees: 280, type: 'Manufacturing' },
                        { location: 'Milwaukee Facility', city: 'Milwaukee, WI', employees: 120, type: 'Manufacturing' },
                        { location: 'Detroit Service Center', city: 'Detroit, MI', employees: 50, type: 'Service/Warehouse' }
                      ].map((site, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                          <div>
                            <p className="font-medium text-gray-900">{site.location}</p>
                            <p className="text-sm text-gray-600">{site.city}</p>
                        </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{site.employees} employees</p>
                            <p className="text-xs text-gray-500">{site.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

                  {/* Class Codes */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h5 className="text-lg font-medium text-gray-900 mb-4">Class Codes</h5>
                    <div className="space-y-2">
                      {[
                        { code: '3632 Machine Shop', amount: '$12.4M', percentage: '68%' },
                        { code: '8810 Clerical Office', amount: '$2.1M', percentage: '12%' },
                        { code: '7380 Drivers', amount: '$1.8M', percentage: '10%' },
                        { code: '8742 Outside Sales', amount: '$1.2M', percentage: '7%' },
                        { code: '7219 Warehouse', amount: '$0.7M', percentage: '3%' }
                      ].map((classCode, idx) => (
                        <div key={idx} className="flex justify-between items-center py-1">
                          <span className="text-sm text-gray-900">{classCode.code}</span>
                          <div className="text-right">
                            <span className="text-sm font-semibold text-gray-900">{classCode.amount}</span>
                            <span className="text-xs text-gray-500 ml-2">({classCode.percentage})</span>
                        </div>
                      </div>
                      ))}
                        </div>
                        </div>
                      </div>
                      </div>
                    </div>
        )}

        {activeSection === 'talking-points' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Draft Email</h3>
            <p className="text-gray-600 mb-8">Generate a personalized email explaining our findings and recommended solutions.</p>

            <div className="space-y-8">
              {/* Audience Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Audience</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'cfo', label: 'CFO' },
                    { id: 'ceo', label: 'CEO' },
                    { id: 'risk-manager', label: 'Risk Manager' },
                    { id: 'safety-director', label: 'Safety Director' },
                    { id: 'plant-manager', label: 'Plant Manager' },
                    { id: 'broker', label: 'Broker' },
                    { id: 'prospect', label: 'Prospect' }
                  ].map((audience) => (
                    <button
                      key={audience.id}
                      onClick={() => setEmailAudience(audience.id)}
                      className={`px-4 py-2 text-sm rounded-md transition-colors ${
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

              {/* Tone Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Tone</label>
                <div className="flex flex-wrap gap-2">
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
                      className={`px-4 py-2 text-sm rounded-md transition-colors ${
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

              {/* Products Selection */}
                        <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">Select Products to Include</label>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Standard Products */}
                        <div>
                    <h6 className="text-lg font-medium text-gray-900 mb-4">Standard Products</h6>
                    <div className="space-y-3">
                      {[
                        { name: 'PreVue Hazard Analysis App', description: 'AI-powered hazard identification and analysis' },
                        { name: 'SafetyCenter App', description: 'Claims, Action Plans, and Video Clips' },
                        { name: 'Restaurant Compliance & Safety Reports', description: 'OSHA, Food Safety, Security, etc.' },
                        { name: 'Risk Reduction Program', description: '2 Full Risk Assessments' },
                        { name: '5G Mobile Field Cameras', description: 'High-speed mobile field monitoring' }
                      ].map((product, idx) => (
                        <label key={idx} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.name)}
                            onChange={() => toggleProduct(product.name)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-600">{product.description}</div>
                        </div>
                        </label>
                      ))}
              </div>
            </div>

                  {/* Add-ons & Perks */}
                  <div>
                    <h6 className="text-lg font-medium text-gray-900 mb-4">Add-ons & Perks</h6>
                    <div className="space-y-3">
                      {[
                        { name: 'Advanced Safety Analytics', description: 'On-demand and scheduled risk reports' },
                        { name: 'Cash Management', description: 'Partnered solution integrating with PAS' },
                        { name: 'Liability & Security Alerts', description: 'Real-time alerts for liability and security risks' },
                        { name: 'Safety Policy Review', description: 'Comprehensive policy analysis and compliance review' },
                        { name: 'Return to Work Plans', description: 'Comprehensive return-to-work planning and management' },
                        { name: 'Safe Work Plans App (JSAs)', description: 'Generate Job Safety Analyses in minutes' }
                      ].map((product, idx) => (
                        <label key={idx} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.name)}
                            onChange={() => toggleProduct(product.name)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-600">{product.description}</div>
                          </div>
                        </label>
                      ))}
                </div>
                      </div>
                    </div>
                  </div>
                  
              {/* Personal Context */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Add Personal Context</label>
                <textarea
                  value={emailContext}
                  onChange={(e) => setEmailContext(e.target.value)}
                  placeholder="Add any relevant context, common ground, or personal connections to make the email more relatable (e.g., 'Hope you enjoyed the Cubs game last weekend!', 'How are the kids doing?', 'That dinner at Morton's was fantastic...', 'I hope your vacation went well...', etc.)"
                  className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                />
                  </div>
                  
              {/* Email Preview */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-lg font-medium text-gray-900">Email Preview</h4>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        const emailText = generateEmail();
                        navigator.clipboard.writeText(emailText);
                      }}
                      className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Generate Email
                    </button>
                    <button
                      onClick={copyEmailToClipboard}
                      className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
                    >
                      Copy Email
                    </button>
                      </div>
                      </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">
                    {generateEmail()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'claims' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic Claims Insights</h3>
            <p className="text-gray-600 mb-8">Top 5 claims, claims by site, site-level scoring.</p>

            {/* Key Claims Statistics */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <BarChart3 className="h-5 w-5 mr-2 text-gray-700" />
                <h4 className="text-lg font-medium text-gray-900">Key Claims Statistics</h4>
              </div>
              
              {/* Time Period Filters */}
              <div className="flex space-x-2 mb-6">
                {['This Quarter', 'Last Quarter', 'This Year', 'Last Year', 'Last 3 Years'].map((period) => (
                  <button
                    key={period}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      period === 'This Quarter'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {period}
                  </button>
                ))}
                </div>

              {/* Statistics Cards - 2x3 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Open Claims */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-blue-600">Open Claims</p>
                      <p className="text-2xl font-bold text-blue-900">8</p>
                      <p className="text-sm text-blue-600">Currently being managed</p>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-full">
                      <FileX className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </div>
                  
                {/* Medical Only Claims */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-green-600">Medical Only Claims</p>
                      <p className="text-2xl font-bold text-green-900">3</p>
                      <p className="text-sm text-green-600">60% of total claims</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                      <Stethoscope className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </div>
                  
                {/* Lost Time Claims */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-yellow-600">Lost Time Claims</p>
                      <p className="text-2xl font-bold text-yellow-900">2</p>
                      <p className="text-sm text-yellow-600">40% of total claims</p>
                    </div>
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <Timer className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </div>

                {/* Resolved < 90 Days */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-purple-600">Resolved &lt; 90 Days</p>
                      <p className="text-2xl font-bold text-purple-900">2</p>
                      <p className="text-sm text-purple-600">40% of claims</p>
                    </div>
                    <div className="bg-purple-100 p-3 rounded-full">
                      <Calendar className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </div>

                {/* 90-180 Days */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-orange-600">90-180 Days</p>
                      <p className="text-2xl font-bold text-orange-900">2</p>
                      <p className="text-sm text-orange-600">40% of claims</p>
                    </div>
                    <div className="bg-orange-100 p-3 rounded-full">
                      <TrendingUp className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </div>

                {/* > 180 Days */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-red-600">&gt; 180 Days</p>
                      <p className="text-2xl font-bold text-red-900">1</p>
                      <p className="text-sm text-red-600">20% of claims</p>
                    </div>
                    <div className="bg-red-100 p-3 rounded-full">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                  </div>
                </div>
                  </div>
                </div>

            {/* Top 5 Claims and Cause of Loss Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Top 5 Claims by Severity */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <BarChart3 className="h-5 w-5 mr-2 text-gray-700" />
                  <h4 className="text-lg font-medium text-gray-900">Top 5 Claims by Severity</h4>
              </div>
                <div className="space-y-3">
                  {[
                    { id: 'CLM-2024-0847', amount: '$125,000', description: 'Workers Comp - Back Injury', location: 'Chicago Main Plant', date: '2024-03-15' },
                    { id: 'CLM-2024-0923', amount: '$89,500', description: 'General Liability - Slip & Fall', location: 'Milwaukee Facility', date: '2024-02-28' },
                    { id: 'CLM-2024-0781', amount: '$67,200', description: 'Workers Comp - Hand Injury', location: 'Chicago Main Plant', date: '2024-01-22' },
                    { id: 'CLM-2024-1056', amount: '$45,800', description: 'Auto Liability - Vehicle Accident', location: 'Detroit Service Center', date: '2024-04-03' },
                    { id: 'CLM-2024-0912', amount: '$32,100', description: 'Workers Comp - Eye Injury', location: 'Milwaukee Facility', date: '2024-02-14' }
                  ].map((claim, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium text-gray-900">{claim.id}</div>
                        <div className="text-lg font-bold text-red-600">{claim.amount}</div>
            </div>
                      <div className="text-sm text-gray-700 mb-1">{claim.description}</div>
                      <div className="text-xs text-gray-500">{claim.location} • {claim.date}</div>
          </div>
                  ))}
                  </div>
              </div>

              {/* Cause of Loss Breakdown */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <BarChart3 className="h-5 w-5 mr-2 text-gray-700" />
                  <h4 className="text-lg font-medium text-gray-900">Cause of Loss Breakdown</h4>
                </div>
                <div className="space-y-4">
                  {[
                    { 
                      category: 'Back Injuries', 
                      severity: 'High', 
                      trend: 'Increasing', 
                      frequency: 8, 
                      total: '$185,400', 
                      percentage: 46,
                      severityColor: 'bg-red-100 text-red-800',
                      trendColor: 'bg-red-100 text-red-800'
                    },
                    { 
                      category: 'Slip & Fall', 
                      severity: 'Medium', 
                      trend: 'Stable', 
                      frequency: 5, 
                      total: '$89,500', 
                      percentage: 22,
                      severityColor: 'bg-yellow-100 text-yellow-800',
                      trendColor: 'bg-yellow-100 text-yellow-800'
                    },
                    { 
                      category: 'Hand Injuries', 
                      severity: 'Medium', 
                      trend: 'Decreasing', 
                      frequency: 6, 
                      total: '$67,200', 
                      percentage: 17,
                      severityColor: 'bg-yellow-100 text-yellow-800',
                      trendColor: 'bg-green-100 text-green-800'
                    },
                    { 
                      category: 'Vehicle Accidents', 
                      severity: 'High', 
                      trend: 'Stable', 
                      frequency: 3, 
                      total: '$45,800', 
                      percentage: 11,
                      severityColor: 'bg-red-100 text-red-800',
                      trendColor: 'bg-yellow-100 text-yellow-800'
                    },
                    { 
                      category: 'Eye Injuries', 
                      severity: 'Low', 
                      trend: 'Decreasing', 
                      frequency: 2, 
                      total: '$32,100', 
                      percentage: 8,
                      severityColor: 'bg-green-100 text-green-800',
                      trendColor: 'bg-green-100 text-green-800'
                    }
                  ].map((loss, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium text-gray-900">{loss.category}</div>
                        <div className="flex space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${loss.severityColor}`}>
                            {loss.severity}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${loss.trendColor}`}>
                            {loss.trend}
                          </span>
                      </div>
                </div>
                      <div className="text-sm text-gray-600 mb-2">
                        Frequency: {loss.frequency} claims Total: {loss.total}
              </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${loss.percentage}%` }}
                        ></div>
            </div>
                      <div className="text-xs text-gray-500">{loss.percentage}% of total losses</div>
              </div>
                  ))}
              </div>
            </div>
          </div>

            {/* Site-Level Risk Scoring and Claims by Job Title */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Site-Level Risk Scoring */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <BarChart3 className="h-5 w-5 mr-2 text-gray-700" />
                  <h4 className="text-lg font-medium text-gray-900">Site-Level Risk Scoring</h4>
                </div>
                <div className="space-y-4">
                  {[
                    { 
                      site: 'Chicago Main Plant', 
                      score: '8.2/10', 
                      frequency: 'High', 
                      severity: 'High', 
                      trend: 'Increasing', 
                      claims: 12, 
                      total: '$234,500',
                      scoreColor: 'bg-red-100 text-red-800',
                      frequencyColor: 'text-red-600',
                      severityColor: 'text-red-600',
                      trendColor: 'text-red-600'
                    },
                    { 
                      site: 'Milwaukee Facility', 
                      score: '6.8/10', 
                      frequency: 'Medium', 
                      severity: 'Medium', 
                      trend: 'Stable', 
                      claims: 8, 
                      total: '$121,600',
                      scoreColor: 'bg-yellow-100 text-yellow-800',
                      frequencyColor: 'text-yellow-600',
                      severityColor: 'text-yellow-600',
                      trendColor: 'text-yellow-600'
                    },
                    { 
                      site: 'Detroit Service Center', 
                      score: '4.1/10', 
                      frequency: 'Low', 
                      severity: 'Low', 
                      trend: 'Decreasing', 
                      claims: 3, 
                      total: '$45,800',
                      scoreColor: 'bg-green-100 text-green-800',
                      frequencyColor: 'text-green-600',
                      severityColor: 'text-green-600',
                      trendColor: 'text-green-600'
                    }
                  ].map((site, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-center mb-3">
                        <div className="font-medium text-gray-900">{site.site}</div>
                        <span className={`px-2 py-1 rounded text-sm font-medium ${site.scoreColor}`}>
                          {site.score}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <div className="text-xs text-gray-500">Frequency</div>
                          <div className={`text-sm font-medium ${site.frequencyColor}`}>{site.frequency}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Severity</div>
                          <div className={`text-sm font-medium ${site.severityColor}`}>{site.severity}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Trend</div>
                          <div className={`text-sm font-medium ${site.trendColor}`}>{site.trend}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Claims</div>
                          <div className="text-sm font-medium text-gray-900">{site.claims}</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        Total Incurred: <span className="font-semibold text-red-600">{site.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Claims by Job Title */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <BarChart3 className="h-5 w-5 mr-2 text-gray-700" />
                  <h4 className="text-lg font-medium text-gray-900">Claims by Job Title</h4>
                </div>
                <div className="space-y-3">
                  {[
                    { title: 'Machine Operators', claims: 8, amount: '$145,200', percentage: '35%' },
                    { title: 'Maintenance Technicians', claims: 5, amount: '$98,500', percentage: '24%' },
                    { title: 'Production Supervisors', claims: 3, amount: '$67,800', percentage: '16%' },
                    { title: 'Warehouse Workers', claims: 4, amount: '$52,300', percentage: '13%' },
                    { title: 'Quality Inspectors', claims: 2, amount: '$38,200', percentage: '9%' },
                    { title: 'Administrative Staff', claims: 1, amount: '$12,100', percentage: '3%' }
                  ].map((job, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-center mb-2">
                        <div className="font-medium text-gray-900">{job.title}</div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-gray-900">{job.claims} claims</div>
                          <div className="text-xs text-gray-500">{job.percentage}</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        Total Incurred: <span className="font-semibold text-red-600">{job.amount}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: job.percentage }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Claims Overview by Year */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
              <div className="flex items-center mb-6">
                <BarChart3 className="h-5 w-5 mr-2 text-gray-700" />
                <h4 className="text-lg font-medium text-gray-900">Claims Overview by Year</h4>
              </div>
              
              {/* Claims Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">YEAR</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">TOTAL INCURRED</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">TOTAL PAID</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">TOTAL COUNT</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">OPEN COUNT</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">LITIGATED COUNT</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-700">AVG. CLAIM SIZE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { year: '2024', incurred: '$402,100', paid: '$156,800', count: '23', open: '8', litigated: '3', avgSize: '$17,483' },
                      { year: '2023', incurred: '$387,200', paid: '$387,200', count: '19', open: '0', litigated: '1', avgSize: '$20,379' },
                      { year: '2022', incurred: '$298,500', paid: '$298,500', count: '15', open: '0', litigated: '0', avgSize: '$19,900' },
                      { year: '2021', incurred: '$234,800', paid: '$234,800', count: '12', open: '0', litigated: '0', avgSize: '$19,567' },
                      { year: '2020', incurred: '$189,300', paid: '$189,300', count: '9', open: '0', litigated: '0', avgSize: '$21,033' }
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-100">
                        <td className="py-3 px-4 font-medium text-gray-900">{row.year}</td>
                        <td className="py-3 px-4 text-right font-semibold text-red-600">{row.incurred}</td>
                        <td className="py-3 px-4 text-right font-semibold text-green-600">{row.paid}</td>
                        <td className="py-3 px-4 text-right text-gray-900">{row.count}</td>
                        <td className="py-3 px-4 text-right font-semibold text-red-600">{row.open}</td>
                        <td className="py-3 px-4 text-right font-semibold text-red-600">{row.litigated}</td>
                        <td className="py-3 px-4 text-right font-semibold text-blue-600">{row.avgSize}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                        </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-blue-600">5-Year Total Incurred</p>
                      <p className="text-2xl font-bold text-blue-900">$1.51M</p>
                        </div>
                    <div className="bg-blue-100 p-3 rounded-full">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                      </div>
                </div>
              </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-green-600">Average Claims/Year</p>
                      <p className="text-2xl font-bold text-green-900">15.6</p>
                    </div>
                    <div className="bg-green-100 p-3 rounded-full">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  </div>
                  
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-yellow-600">Current Open Claims</p>
                      <p className="text-2xl font-bold text-yellow-900">8</p>
                    </div>
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <AlertTriangle className="h-6 w-6 text-yellow-600" />
                    </div>
                    </div>
                  </div>
                </div>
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
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Safety Culture Indicators</h3>
            <p className="text-gray-600 mb-8">Signals from supplementals, OSHA, RTW programs, safety policies.</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Safety Programs & Training */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-6">
                  <FileText className="h-5 w-5 mr-2 text-gray-700" />
                  <h4 className="text-lg font-medium text-gray-900">Safety Programs & Training</h4>
                </div>
                <div className="space-y-4">
                  {[
                    { 
                      program: 'Safety Training Program', 
                      status: 'Active', 
                      frequency: 'Quarterly', 
                      updated: '2024-03-15', 
                      indicator: 'Pass',
                      indicatorColor: 'bg-green-100 text-green-800'
                    },
                    { 
                      program: 'New Employee Orientation', 
                      status: 'Active', 
                      frequency: 'Monthly', 
                      updated: '2024-04-01', 
                      indicator: 'Pass',
                      indicatorColor: 'bg-green-100 text-green-800'
                    },
                    { 
                      program: 'Hazard Communication', 
                      status: 'Active', 
                      frequency: 'Annual', 
                      updated: '2024-01-10', 
                      indicator: 'Pass',
                      indicatorColor: 'bg-green-100 text-green-800'
                    },
                    { 
                      program: 'Lockout/Tagout Procedures', 
                      status: 'Active', 
                      frequency: 'Annual', 
                      updated: '2024-02-20', 
                      indicator: 'Pass',
                      indicatorColor: 'bg-green-100 text-green-800'
                    },
                    { 
                      program: 'Emergency Response Plan', 
                      status: 'Active', 
                      frequency: 'Annual', 
                      updated: '2024-01-05', 
                      indicator: 'Pass',
                      indicatorColor: 'bg-green-100 text-green-800'
                    }
                  ].map((program, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium text-gray-900">{program.program}</div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${program.indicatorColor}`}>
                          {program.indicator}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Status:</span>
                          <span className="ml-2 font-medium text-gray-900">{program.status}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Frequency:</span>
                          <span className="ml-2 font-medium text-gray-900">{program.frequency}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-gray-600">Updated:</span>
                          <span className="ml-2 font-medium text-gray-900">{program.updated}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* OSHA & Compliance History */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-6">
                  <AlertTriangle className="h-5 w-5 mr-2 text-gray-700" />
                  <h4 className="text-lg font-medium text-gray-900">OSHA & Compliance History</h4>
                </div>
                <div className="space-y-6">
                  {/* Clean OSHA Record */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                      <div>
                        <div className="font-medium text-green-900">Clean OSHA Record</div>
                        <div className="text-sm text-green-700">No citations in the past 3 years</div>
                      </div>
                    </div>
                  </div>

                  {/* Compliance Metrics */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">OSHA Citations (3 years)</span>
                      <span className="font-semibold text-gray-900">0</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Safety Violations</span>
                      <span className="font-semibold text-gray-900">0</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Compliance Score</span>
                      <span className="font-semibold text-green-600">100%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-4">
            {activeSection === 'overview' && (
          <button
                onClick={() => setActiveSection('talking-points')}
                className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
          >
                Continue to Talking Points & Solutions →
          </button>
            )}
            {activeSection === 'talking-points' && (
              <button
                onClick={() => setActiveSection('claims')}
                className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
              >
                Continue to Claims Insights →
              </button>
            )}
            {activeSection === 'claims' && (
              <button
                onClick={() => setActiveSection('benchmarking')}
                className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
              >
                Continue to Benchmarking →
              </button>
            )}
            {activeSection === 'benchmarking' && (
              <button
                onClick={() => setActiveSection('safety-culture')}
                className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
              >
                Continue to Safety Culture →
              </button>
            )}
            {activeSection === 'safety-culture' && (
              <button
                onClick={onRequestQuote}
                className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
              >
                Continue to Request Quote →
              </button>
            )}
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
