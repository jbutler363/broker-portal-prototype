import { useState } from 'react';
import { Building, MapPin, Users, DollarSign, FileText, AlertTriangle, CheckCircle, ArrowRight, BarChart3, Shield, Clock } from 'lucide-react';

interface RiskNavigatorProps {
  prospect: any;
  uploadedDocs: boolean;
  onAnalysisComplete: () => void;
  onRequestQuote: () => void;
  workflowStep: number;
}

export default function RiskNavigator({ prospect, uploadedDocs, onAnalysisComplete, onRequestQuote, workflowStep }: RiskNavigatorProps) {
  const [profileComplete, setProfileComplete] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');
  const [claimsTimeFilter, setClaimsTimeFilter] = useState('this-year');
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['PreVue Hazard Analysis App', 'SafetyCenter App', 'Restaurant Compliance & Safety Reports', 'Risk Reduction Program', '5G Mobile Field Cameras']);
  const [emailTone, setEmailTone] = useState<'professional' | 'encouraging' | 'direct' | 'conversational' | 'humorous'>('professional');
  const [emailContext, setEmailContext] = useState('');
  const [emailAudience, setEmailAudience] = useState<'cfo' | 'ceo' | 'risk-manager' | 'safety-director' | 'plant-manager' | 'broker-partner' | 'prospect'>('cfo');

  // Business profile data
  const businessProfile = {
    companyName: 'Acme Manufacturing Corp',
    industry: 'Manufacturing - Metal Fabrication',
    naicsCode: '332710',
    sicCode: '3441',
    description: 'Acme Manufacturing Corp is a leading precision metal fabrication company specializing in custom CNC machining, welding, and assembly services for the automotive, aerospace, and defense industries. Founded in 1987, the company has grown from a small machine shop to a multi-facility operation serving Fortune 500 clients across North America. The company operates state-of-the-art manufacturing facilities equipped with advanced CNC machines, robotic welding systems, and quality control laboratories. Acme Manufacturing has established itself as a trusted partner for complex, high-tolerance components used in critical applications, including aircraft landing gear, automotive transmission systems, and industrial machinery. The company maintains ISO 9001:2015 certification and AS9100D aerospace quality standards, with a strong focus on lean manufacturing principles and continuous improvement initiatives.',
    operations: 'CNC machining, welding, assembly, quality control, shipping/receiving',
    
    // Key metrics
    annualPayroll: '$18.2M',
    annualRevenue: '$45.8M',
    employeeCount: 450,
    
    // Geographic footprint
    locations: [
      { name: 'Chicago Main Plant', address: 'Chicago, IL', employees: 280, type: 'Manufacturing' },
      { name: 'Milwaukee Facility', address: 'Milwaukee, WI', employees: 120, type: 'Manufacturing' },
      { name: 'Detroit Service Center', address: 'Detroit, MI', employees: 50, type: 'Service/Warehouse' }
    ],
    
    // Class codes
    classCodes: [
      { code: '3632', description: 'Machine Shop', payroll: '$12.4M', percentage: '68%' },
      { code: '8810', description: 'Clerical Office', payroll: '$2.1M', percentage: '12%' },
      { code: '7380', description: 'Drivers', payroll: '$1.8M', percentage: '10%' },
      { code: '8742', description: 'Outside Sales', payroll: '$1.2M', percentage: '7%' },
      { code: '7219', description: 'Warehouse', payroll: '$0.7M', percentage: '3%' }
    ]
  };

  const handleCompleteProfile = () => {
    setProfileComplete(true);
    onAnalysisComplete();
  };

  const generateEmail = () => {
    const companyName = businessProfile.companyName;
    const getGreetingWithContext = () => {
      const context = emailContext.trim();
      
      if (!context) {
        switch (emailTone) {
          case 'professional': return `Dear ${companyName} Team,`;
          case 'encouraging': return `Hello ${companyName} Team,`;
          case 'direct': return `${companyName} Team,`;
          case 'conversational': return `Hi ${companyName} Team,`;
          case 'humorous': return `Hey ${companyName} Team,`;
          default: return `Dear ${companyName} Team,`;
        }
      }
      
      // Weave context into the greeting based on tone
      switch (emailTone) {
        case 'professional': return `Dear ${companyName} Team,\n\n${context}`;
        case 'encouraging': return `Hello ${companyName} Team,\n\n${context}`;
        case 'direct': return `${companyName} Team,\n\n${context}`;
        case 'conversational': return `Hi ${companyName} Team,\n\n${context}`;
        case 'humorous': return `Hey ${companyName} Team,\n\n${context}`;
        default: return `Dear ${companyName} Team,\n\n${context}`;
      }
    };
    
    const greeting = getGreetingWithContext();
    
    const getIntro = () => {
      switch (emailTone) {
        case 'professional': return `I hope this email finds you well. Following our recent analysis of your risk profile, I wanted to share some key findings and recommendations that could significantly improve your risk management outcomes.`;
        case 'encouraging': return `I'm excited to share some great insights from our analysis of your risk profile. We've identified several opportunities that could really make a positive impact on your safety and claims performance.`;
        case 'direct': return `I've completed the analysis of your risk profile. Here are the key findings and recommendations that will improve your risk management outcomes.`;
        case 'conversational': return `Hope you're doing well! I just finished analyzing your risk profile and found some really interesting insights that could help improve your safety and claims performance.`;
        case 'humorous': return `Well, I've been digging through your risk data and found some interesting stuff! Let me share what I discovered - it's actually pretty eye-opening.`;
        default: return `I hope this email finds you well. Following our recent analysis of your risk profile, I wanted to share some key findings and recommendations that could significantly improve your risk management outcomes.`;
      }
    };
    
    const intro = getIntro();

    const getFindings = () => {
      switch (emailTone) {
        case 'professional': return `Our analysis revealed several key areas of concern:\n\n• Rising Workers Comp Claims: Your current claim frequency is 23 claims this year, with back injuries representing 46% of total losses\n• Vehicle Accident Trends: Auto liability claims are showing concerning patterns that could be addressed proactively\n• Site Concentration Risk: Your Chicago facility shows higher risk scores (8.2/10) compared to other locations\n• Return-to-Work Delays: Current average claim duration is 127 days, with 8 open claims currently being managed`;
        case 'encouraging': return `Here are the key opportunities we identified:\n\n• Workers Comp Claims: You've had 23 claims this year, but we can help reduce this significantly - especially those back injuries (46% of losses)\n• Vehicle Safety: We've spotted some patterns in your auto claims that we can definitely help prevent\n• Site Optimization: Your Chicago location shows higher risk scores, but this is totally addressable\n• Claims Efficiency: You currently have 8 open claims averaging 127 days - we can help streamline this process`;
        case 'direct': return `Key findings:\n\n• Workers Comp: 23 claims this year, 46% are back injuries\n• Vehicle Accidents: Patterns identified that need attention\n• Site Risk: Chicago facility scores 8.2/10 (higher than others)\n• Claims Duration: 8 open claims averaging 127 days`;
        case 'conversational': return `Here's what we discovered:\n\n• Workers Comp Claims: You've had 23 claims this year, with back injuries being your biggest issue (46% of losses)\n• Vehicle Accidents: We're seeing some patterns in your auto claims that we could help prevent\n• Site Risks: Your Chicago location is showing higher risk scores than your other facilities\n• Claims Management: You currently have 8 open claims averaging 127 days`;
        case 'humorous': return `So here's what I found (and it's not all bad news!):\n\n• Workers Comp Claims: 23 this year - and guess what? 46% are back injuries (probably from all that heavy lifting!)\n• Vehicle Accidents: Your drivers seem to have a "pattern" - we can definitely help break that cycle\n• Site Risks: Your Chicago location is the "problem child" with an 8.2/10 risk score\n• Claims Management: 8 open claims hanging around for 127 days on average (that's a long time to wait for closure!)`;
        default: return `Our analysis revealed several key areas of concern:\n\n• Rising Workers Comp Claims: Your current claim frequency is 23 claims this year, with back injuries representing 46% of total losses\n• Vehicle Accident Trends: Auto liability claims are showing concerning patterns that could be addressed proactively\n• Site Concentration Risk: Your Chicago facility shows higher risk scores (8.2/10) compared to other locations\n• Return-to-Work Delays: Current average claim duration is 127 days, with 8 open claims currently being managed`;
      }
    };
    
    const findings = getFindings();

    const getHowWeWork = () => {
      switch (emailTone) {
        case 'professional': return `How We Work:\n\nWe specialize in transforming reactive risk management into proactive prevention. Our AI-powered platform analyzes your data to identify patterns and predict potential issues before they become costly claims. We focus on early intervention, behavioral analytics, and predictive modeling to help companies like yours reduce claims frequency and severity.`;
        case 'encouraging': return `How We Can Help:\n\nWe're here to turn your risk management from reactive to proactive! Our AI platform is designed to spot problems before they become expensive claims. We use behavioral analytics and predictive modeling to help companies like yours catch issues early and prevent costly incidents.`;
        case 'direct': return `Our Solution:\n\nWe transform reactive risk management into proactive prevention. Our AI platform identifies patterns and predicts issues before they become costly claims. We use early intervention, behavioral analytics, and predictive modeling to reduce claims frequency and severity.`;
        case 'conversational': return `How We Help:\n\nWe're all about turning your risk management from reactive to proactive. Our AI platform spots problems before they become expensive claims. We use behavioral analytics and predictive modeling to help companies like yours catch issues early and prevent costly incidents.`;
        case 'humorous': return `Here's the cool part - How We Help:\n\nWe're basically the "crystal ball" of risk management! Our AI platform is like having a fortune teller for your safety issues - it spots problems before they become expensive headaches. We use behavioral analytics and predictive modeling to help companies like yours catch issues early and prevent costly incidents.`;
        default: return `How We Work:\n\nWe specialize in transforming reactive risk management into proactive prevention. Our AI-powered platform analyzes your data to identify patterns and predict potential issues before they become costly claims. We focus on early intervention, behavioral analytics, and predictive modeling to help companies like yours reduce claims frequency and severity.`;
      }
    };
    
    const howWeWork = getHowWeWork();

    const productRecommendations = selectedProducts.map(product => {
      const productInfo = {
        'PreVue Risk Assessment Platform': {
              professional: '• PreVue Risk Assessment Platform: Our AI-powered platform identifies high-risk behaviors before incidents occur, reducing claim frequency by 30%',
              encouraging: '• PreVue Risk Assessment Platform: Our AI platform is fantastic at spotting risky behaviors before they become accidents, helping you cut claims by 30%',
              direct: '• PreVue Risk Assessment Platform: AI identifies high-risk behaviors before incidents. Reduces claim frequency by 30%',
              conversational: '• PreVue Risk Assessment Platform: Our AI spots risky behaviors before they become accidents, cutting your claims by 30%',
              humorous: '• PreVue Risk Assessment Platform: Our AI is like a safety fortune teller - it spots risky behaviors before they become expensive accidents, cutting your claims by 30%'
        },
        'Fleet Safety Analytics Suite': {
              professional: '• Fleet Safety Analytics Suite: Real-time driver behavior monitoring with predictive analytics to prevent accidents before they happen',
              encouraging: '• Fleet Safety Analytics Suite: We monitor your drivers in real-time and can predict accidents before they happen - it\'s really impressive!',
              direct: '• Fleet Safety Analytics Suite: Real-time driver monitoring with predictive analytics prevents accidents',
              conversational: '• Fleet Safety Analytics Suite: We monitor your drivers in real-time and predict accidents before they happen',
              humorous: '• Fleet Safety Analytics Suite: We watch your drivers like a hawk and predict accidents before they happen (it\'s like having a crystal ball for your fleet!)'
        },
        'Risk Navigator Dashboard': {
              professional: '• Risk Navigator Dashboard: Centralized risk visibility across all locations with automated alerts for concentration risks',
              encouraging: '• Risk Navigator Dashboard: You\'ll love having a single view of all your locations with smart alerts when risks start piling up',
              direct: '• Risk Navigator Dashboard: Centralized risk visibility with automated concentration risk alerts',
              conversational: '• Risk Navigator Dashboard: Get a single view of all your locations with smart alerts when risks pile up',
              humorous: '• Risk Navigator Dashboard: It\'s like having a risk radar for all your locations - it\'ll alert you when trouble\'s brewing!'
        },
        'Claims Acceleration Engine': {
              professional: '• Claims Acceleration Engine: AI-driven case management that streamlines RTW processes and reduces claim duration by 40%',
              encouraging: '• Claims Acceleration Engine: Our AI speeds up your claims process and gets people back to work 40% faster - it\'s a game changer!',
              direct: '• Claims Acceleration Engine: AI-driven case management streamlines RTW and reduces claim duration by 40%',
              conversational: '• Claims Acceleration Engine: Our AI speeds up your claims process and gets people back to work 40% faster',
              humorous: '• Claims Acceleration Engine: Our AI is like a claims speed demon - it gets people back to work 40% faster!'
        },
        'Safety Culture Intelligence': {
              professional: '• Safety Culture Intelligence: Behavioral analytics platform that measures and improves safety culture through data-driven insights',
              encouraging: '• Safety Culture Intelligence: We measure and improve your safety culture using data and behavioral insights - it\'s amazing what we can discover!',
              direct: '• Safety Culture Intelligence: Behavioral analytics measures and improves safety culture through data insights',
              conversational: '• Safety Culture Intelligence: We measure and improve your safety culture using data and behavioral insights',
              humorous: '• Safety Culture Intelligence: We\'re basically safety culture detectives - we use data to figure out what makes your team tick!'
            },
            'Workers Compensation Analytics': {
              professional: '• Workers Compensation Analytics: Advanced WC claims analysis and prevention strategies to reduce costs and improve outcomes',
              encouraging: '• Workers Compensation Analytics: We help you understand and prevent WC claims before they happen - it\'s incredible what we can predict!',
              direct: '• Workers Compensation Analytics: Advanced WC analysis reduces costs and improves outcomes',
              conversational: '• Workers Compensation Analytics: We help you understand and prevent WC claims before they happen',
              humorous: '• Workers Compensation Analytics: We\'re like WC claim fortune tellers - we predict and prevent expensive claims!'
            },
            'Environmental Risk Assessment': {
              professional: '• Environmental Risk Assessment: Comprehensive environmental liability monitoring and compliance management',
              encouraging: '• Environmental Risk Assessment: We help you stay ahead of environmental risks and compliance requirements - it\'s peace of mind!',
              direct: '• Environmental Risk Assessment: Environmental liability monitoring and compliance management',
              conversational: '• Environmental Risk Assessment: We help you stay ahead of environmental risks and compliance',
              humorous: '• Environmental Risk Assessment: We\'re your environmental risk detectives - keeping you compliant and protected!'
            },
            'Cyber Risk Management': {
              professional: '• Cyber Risk Management: Cybersecurity risk assessment and mitigation strategies to protect against digital threats',
              encouraging: '• Cyber Risk Management: We help protect your digital assets and prevent cyber incidents - it\'s essential in today\'s world!',
              direct: '• Cyber Risk Management: Cybersecurity assessment and mitigation against digital threats',
              conversational: '• Cyber Risk Management: We help protect your digital assets and prevent cyber incidents',
              humorous: '• Cyber Risk Management: We\'re your digital bodyguards - protecting you from cyber villains!'
            },
            'Property Risk Intelligence': {
              professional: '• Property Risk Intelligence: Property risk analysis and loss prevention strategies to protect physical assets',
              encouraging: '• Property Risk Intelligence: We help protect your physical assets and prevent property losses - it\'s like having a security expert!',
              direct: '• Property Risk Intelligence: Property risk analysis and loss prevention for physical assets',
              conversational: '• Property Risk Intelligence: We help protect your physical assets and prevent property losses',
              humorous: '• Property Risk Intelligence: We\'re your property protection squad - keeping your assets safe!'
            },
            'General Liability Analytics': {
              professional: '• General Liability Analytics: GL risk assessment and claims optimization to reduce liability exposure',
              encouraging: '• General Liability Analytics: We help you understand and reduce your liability exposure - it\'s like having a risk expert on your team!',
              direct: '• General Liability Analytics: GL risk assessment and claims optimization',
              conversational: '• General Liability Analytics: We help you understand and reduce your liability exposure',
              humorous: '• General Liability Analytics: We\'re your liability risk busters - keeping you protected!'
        }
      };
      return productInfo[product]?.[emailTone] || '';
    }).filter(Boolean).join('\n');

    const getClosing = () => {
      switch (emailTone) {
        case 'professional': return `I would welcome the opportunity to discuss these recommendations in more detail and show you how our solutions can be tailored to your specific needs. Please let me know if you would be available for a brief call next week.\n\nBest regards,\n[Your Name]`;
        case 'encouraging': return `I'm excited about the potential impact these solutions could have for your team. I'd love to show you how we can tailor our approach to your specific needs. Are you available for a brief call next week to discuss?\n\nLooking forward to working together,\n[Your Name]`;
        case 'direct': return `I recommend we discuss these solutions in detail. Our solutions can be customized for your specific needs. Are you available for a call next week?\n\nRegards,\n[Your Name]`;
        case 'conversational': return `I'd love to show you how these solutions could work for your specific situation. Are you free for a quick call next week to discuss?\n\nThanks!\n[Your Name]`;
        case 'humorous': return `I think you'll find these solutions pretty interesting! I'd love to show you how we can make this work for your specific situation. Are you free for a quick chat next week?\n\nCheers!\n[Your Name]`;
        default: return `I would welcome the opportunity to discuss these recommendations in more detail and show you how our solutions can be tailored to your specific needs. Please let me know if you would be available for a brief call next week.\n\nBest regards,\n[Your Name]`;
      }
    };
    
    const closing = getClosing();

    return `${greeting}\n\n${intro}\n\n${findings}\n\n${howWeWork}\n\nRecommended Solutions:\n\n${productRecommendations}\n\n${closing}`;
  };

  if (!prospect) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-yellow-900">No Prospect Selected</h3>
              <p className="text-yellow-700">Please create a prospect first before accessing Business Profile.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const sections = [
    { id: 'profile', label: 'Business Profile', icon: Building },
    { id: 'talking-points', label: 'Talking Points and Solutions', icon: FileText },
    { id: 'claims', label: 'Claims Insights', icon: BarChart3 },
    { id: 'benchmarking', label: 'Benchmarking', icon: BarChart3 },
    { id: 'safety-culture', label: 'Safety Culture', icon: Shield }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 pb-24">
      <div className="mb-8 flex justify-between items-start">
        <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Risk Navigator</h2>
        <p className="text-gray-600">Comprehensive business analysis and risk insights</p>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <FileText className="h-4 w-4 mr-2" />
          Print
        </button>
      </div>

      {/* Section Navigation */}
      <div className="flex space-x-1 mb-8 border-b border-gray-200">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeSection === section.id
                  ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="h-4 w-4 inline mr-2" />
              {section.label}
            </button>
          );
        })}
      </div>

      {/* Section Content */}
      <div>
        {activeSection === 'profile' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <div className="flex items-center mb-6">
              <Building className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{businessProfile.companyName}</h3>
                <p className="text-gray-600">{businessProfile.industry}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Company Overview */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Company Overview
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">NAICS Code:</span>
                      <span className="font-medium">{businessProfile.naicsCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SIC Code:</span>
                      <span className="font-medium">{businessProfile.sicCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Industry:</span>
                      <span className="font-medium">{businessProfile.industry}</span>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Description:</p>
                      <p className="font-medium text-gray-900">{businessProfile.description}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">Website:</p>
                      <a 
                        href="https://www.acmemanufacturing.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 hover:text-blue-800 underline"
                      >
                        https://www.acmemanufacturing.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Recent News Articles */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Recent News, OSHA Citations, Awards, etc.
                  </h4>
                  <div className="space-y-3">
                    {[
                      {
                        title: "Acme Manufacturing Expands Operations with New Detroit Facility",
                        source: "Manufacturing Today",
                        date: "2024-03-15",
                        url: "https://manufacturingtoday.com/acme-expansion",
                        type: "Company Expansion"
                      },
                      {
                        title: "OSHA Cites Acme Manufacturing for Safety Violations at Chicago Plant",
                        source: "OSHA News",
                        date: "2024-03-08",
                        url: "https://osha.gov/news/acme-citations",
                        type: "OSHA Citation"
                      },
                      {
                        title: "Acme Manufacturing Receives National Safety Excellence Award",
                        source: "National Safety Council",
                        date: "2024-02-28",
                        url: "https://nsc.org/safety-awards/acme-excellence",
                        type: "Safety Award"
                      },
                      {
                        title: "Precision Metal Fabrication Leader Acme Wins Defense Contract",
                        source: "Aerospace Weekly",
                        date: "2024-02-28",
                        url: "https://aerospaceweekly.com/acme-defense-contract",
                        type: "Press Hit"
                      },
                      {
                        title: "Acme Manufacturing Implements Advanced Safety Protocols",
                        source: "Industrial Safety News",
                        date: "2024-02-10",
                        url: "https://industrialsafety.com/acme-safety-protocols",
                        type: "Press Hit"
                      },
                      {
                        title: "Acme Manufacturing Opens Second Detroit Facility, Creates 150 Jobs",
                        source: "Detroit Business Journal",
                        date: "2024-01-22",
                        url: "https://detroitbusiness.com/acme-second-facility",
                        type: "Company Expansion"
                      },
                      {
                        title: "OSHA Investigation at Acme Manufacturing Results in $45,000 Fine",
                        source: "Workplace Safety News",
                        date: "2024-01-15",
                        url: "https://workplacesafety.com/acme-osha-fine",
                        type: "OSHA Citation"
                      },
                      {
                        title: "Acme Manufacturing Named 'Safety Champion' by Industry Association",
                        source: "Manufacturing Excellence",
                        date: "2024-01-08",
                        url: "https://manufacturingexcellence.com/acme-safety-champion",
                        type: "Safety Award"
                      }
                    ].map((article, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium text-gray-900 text-sm leading-tight">{article.title}</h5>
                          <span className="text-xs text-gray-500 ml-2 flex-shrink-0">{article.date}</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">{article.source}</span>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            article.type === 'OSHA Citation' ? 'bg-red-100 text-red-800' :
                            article.type === 'Safety Award' ? 'bg-green-100 text-green-800' :
                            article.type === 'Company Expansion' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {article.type}
                          </span>
                        </div>
                        <div className="flex items-center justify-end">
                          <a 
                            href={article.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Read more →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Key Metrics */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <DollarSign className="h-5 w-5 mr-2" />
                    Key Metrics
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div className="text-center flex-1">
                        <h5 className="text-2xl font-bold text-green-600">{businessProfile.annualPayroll}</h5>
                        <p className="text-sm text-green-700">Annual Payroll</p>
                      </div>
                      <div className="text-center flex-1">
                        <h5 className="text-2xl font-bold text-blue-600">{businessProfile.annualRevenue}</h5>
                        <p className="text-sm text-blue-700">Annual Revenue</p>
                      </div>
                      <div className="text-center flex-1">
                        <h5 className="text-2xl font-bold text-purple-600">{businessProfile.employeeCount}</h5>
                        <p className="text-sm text-purple-700">Total Employees</p>
                    </div>
                  </div>
                </div>
              </div>

                {/* Geographic Footprint */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Geographic Footprint
                  </h4>
                  <div className="space-y-3">
                    {businessProfile.locations.map((location, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-gray-900">{location.name}</h5>
                          <span className="text-sm text-gray-500">{location.type}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{location.address}</p>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-sm font-medium text-gray-900">{location.employees} employees</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Class Codes */}
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Class Codes
                  </h4>
                  <div className="space-y-2">
                    {businessProfile.classCodes.map((classCode, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-900">{classCode.code}</span>
                          <span className="text-sm text-gray-600 ml-2">{classCode.description}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-gray-900">{classCode.payroll}</div>
                          <div className="text-sm text-gray-600">{classCode.percentage}</div>
                        </div>
                      </div>
                    ))}
                  </div>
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

            {/* Time Filter */}
            <div className="mb-8">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setClaimsTimeFilter('this-quarter')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        claimsTimeFilter === 'this-quarter'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      This Quarter
                    </button>
                    <button
                      onClick={() => setClaimsTimeFilter('last-quarter')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        claimsTimeFilter === 'last-quarter'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Last Quarter
                    </button>
                    <button
                      onClick={() => setClaimsTimeFilter('this-year')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        claimsTimeFilter === 'this-year'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      This Year
                    </button>
                    <button
                      onClick={() => setClaimsTimeFilter('last-year')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        claimsTimeFilter === 'last-year'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Last Year
                    </button>
                    <button
                      onClick={() => setClaimsTimeFilter('last-3-years')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        claimsTimeFilter === 'last-3-years'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Last 3 Years
                    </button>
                  </div>
                </div>

            {/* Key Claims Stats - 2x2 Grid */}
            <div className="mb-8">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Key Claims Statistics</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Total Open Claims */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Clock className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-blue-900">Total Open Claims</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {claimsTimeFilter === 'this-quarter' ? '8' :
                           claimsTimeFilter === 'last-quarter' ? '12' :
                           claimsTimeFilter === 'this-year' ? '8' :
                           claimsTimeFilter === 'last-year' ? '15' : '6'}
                        </p>
                        <p className="text-xs text-blue-700">Currently being managed</p>
                      </div>
                    </div>
                  </div>

                  {/* Claims by Type */}
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <FileText className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-900">Medical Only Claims</p>
                        <p className="text-2xl font-bold text-green-600">
                          {claimsTimeFilter === 'this-quarter' ? '3' :
                           claimsTimeFilter === 'last-quarter' ? '4' :
                           claimsTimeFilter === 'this-year' ? '12' :
                           claimsTimeFilter === 'last-year' ? '8' : '28'}
                        </p>
                        <p className="text-xs text-green-700">
                          {claimsTimeFilter === 'this-quarter' ? '60% of total claims' :
                           claimsTimeFilter === 'last-quarter' ? '50% of total claims' :
                           claimsTimeFilter === 'this-year' ? '52% of total claims' :
                           claimsTimeFilter === 'last-year' ? '42% of total claims' : '51% of total claims'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Lost Time Claims */}
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <AlertTriangle className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-yellow-900">Lost Time Claims</p>
                        <p className="text-2xl font-bold text-yellow-600">
                          {claimsTimeFilter === 'this-quarter' ? '2' :
                           claimsTimeFilter === 'last-quarter' ? '4' :
                           claimsTimeFilter === 'this-year' ? '11' :
                           claimsTimeFilter === 'last-year' ? '11' : '27'}
                        </p>
                        <p className="text-xs text-yellow-700">
                          {claimsTimeFilter === 'this-quarter' ? '40% of total claims' :
                           claimsTimeFilter === 'last-quarter' ? '50% of total claims' :
                           claimsTimeFilter === 'this-year' ? '48% of total claims' :
                           claimsTimeFilter === 'last-year' ? '58% of total claims' : '49% of total claims'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Resolution Timeframes */}
                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="ml-3">
                          <p className="text-sm font-medium text-purple-900">Resolved &lt; 90 Days</p>
                        <p className="text-2xl font-bold text-purple-600">
                          {claimsTimeFilter === 'this-quarter' ? '2' :
                           claimsTimeFilter === 'last-quarter' ? '3' :
                           claimsTimeFilter === 'this-year' ? '8' :
                           claimsTimeFilter === 'last-year' ? '12' : '22'}
                        </p>
                        <p className="text-xs text-purple-700">
                          {claimsTimeFilter === 'this-quarter' ? '40% of claims' :
                           claimsTimeFilter === 'last-quarter' ? '38% of claims' :
                           claimsTimeFilter === 'this-year' ? '35% of claims' :
                           claimsTimeFilter === 'last-year' ? '63% of claims' : '40% of claims'}
                        </p>
                      </div>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Top 5 Claims */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Top 5 Claims by Severity
                </h5>
                <div className="space-y-3">
                  {[
                    { id: 'CLM-2024-0847', type: 'Workers Comp - Back Injury', amount: '$125,000', site: 'Chicago Main Plant', date: '2024-03-15' },
                    { id: 'CLM-2024-0923', type: 'General Liability - Slip & Fall', amount: '$89,500', site: 'Milwaukee Facility', date: '2024-02-28' },
                    { id: 'CLM-2024-0781', type: 'Workers Comp - Hand Injury', amount: '$67,200', site: 'Chicago Main Plant', date: '2024-01-22' },
                    { id: 'CLM-2024-1056', type: 'Auto Liability - Vehicle Accident', amount: '$45,800', site: 'Detroit Service Center', date: '2024-04-03' },
                    { id: 'CLM-2024-0912', type: 'Workers Comp - Eye Injury', amount: '$32,100', site: 'Milwaukee Facility', date: '2024-02-14' }
                  ].map((claim, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">{claim.id}</span>
                          <span className="text-lg font-bold text-red-600">{claim.amount}</span>
                        </div>
                        <p className="text-sm text-gray-600">{claim.type}</p>
                        <p className="text-xs text-gray-500">{claim.site} • {claim.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cause of Loss Breakdown */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Cause of Loss Breakdown
                </h5>
                <div className="space-y-4">
                  {[
                    { cause: 'Back Injuries', frequency: 8, severity: 'High', totalIncurred: '$185,400', percentage: '46%', trend: 'Increasing' },
                    { cause: 'Slip & Fall', frequency: 5, severity: 'Medium', totalIncurred: '$89,500', percentage: '22%', trend: 'Stable' },
                    { cause: 'Hand Injuries', frequency: 6, severity: 'Medium', totalIncurred: '$67,200', percentage: '17%', trend: 'Decreasing' },
                    { cause: 'Vehicle Accidents', frequency: 3, severity: 'High', totalIncurred: '$45,800', percentage: '11%', trend: 'Stable' },
                    { cause: 'Eye Injuries', frequency: 2, severity: 'Low', totalIncurred: '$32,100', percentage: '8%', trend: 'Decreasing' }
                  ].map((cause, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="font-medium text-gray-900">{cause.cause}</h6>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            cause.severity === 'High' ? 'bg-red-100 text-red-800' :
                            cause.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {cause.severity}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            cause.trend === 'Increasing' ? 'bg-red-100 text-red-800' :
                            cause.trend === 'Stable' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {cause.trend}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                        <div>
                          <span className="text-gray-500">Frequency:</span>
                          <span className="ml-1 font-medium text-gray-900">{cause.frequency} claims</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Total:</span>
                          <span className="ml-1 font-medium text-gray-900">{cause.totalIncurred}</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{width: `${cause.percentage}`}}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{cause.percentage} of total losses</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Site Level and Job Title - Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Site-Level Risk Scoring */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Site-Level Risk Scoring
                </h5>
                <div className="space-y-4">
                  {[
                    { site: 'Chicago Main Plant', riskScore: 8.2, employees: 180, claims: 12, totalIncurred: '$285,400' },
                    { site: 'Milwaukee Facility', riskScore: 6.8, employees: 95, claims: 8, totalIncurred: '$156,200' },
                    { site: 'Detroit Service Center', riskScore: 5.4, employees: 45, claims: 3, totalIncurred: '$67,800' }
                  ].map((site, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="font-medium text-gray-900">{site.site}</h6>
                        <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                            site.riskScore >= 8 ? 'bg-red-100 text-red-800' :
                            site.riskScore >= 6 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          Risk Score: {site.riskScore}/10
                        </span>
                      </div>
                        </div>
                      <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                        <div>
                          <span className="text-gray-500">Employees:</span>
                          <span className="ml-1 font-medium text-gray-900">{site.employees}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Claims:</span>
                          <span className="ml-1 font-medium text-gray-900">{site.claims}</span>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <span className="text-sm text-gray-600">Total Incurred: </span>
                        <span className="font-medium text-gray-900">{site.totalIncurred}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Loss by Job Title */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Loss by Job Title
                </h5>
                <div className="space-y-4">
                  {[
                    { jobTitle: 'Machine Operators', frequency: 12, severity: 'High', totalIncurred: '$185,400', percentage: '46%', trend: 'Increasing' },
                    { jobTitle: 'Maintenance Technicians', frequency: 8, severity: 'Medium', totalIncurred: '$89,500', percentage: '22%', trend: 'Stable' },
                    { jobTitle: 'Material Handlers', frequency: 6, severity: 'Medium', totalIncurred: '$67,200', percentage: '17%', trend: 'Decreasing' },
                    { jobTitle: 'Quality Inspectors', frequency: 4, severity: 'Low', totalIncurred: '$45,800', percentage: '11%', trend: 'Stable' },
                    { jobTitle: 'Supervisors', frequency: 2, severity: 'Low', totalIncurred: '$32,100', percentage: '8%', trend: 'Decreasing' }
                  ].map((job, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h6 className="font-medium text-gray-900">{job.jobTitle}</h6>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            job.severity === 'High' ? 'bg-red-100 text-red-800' :
                            job.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {job.severity}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            job.trend === 'Increasing' ? 'bg-red-100 text-red-800' :
                            job.trend === 'Stable' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {job.trend}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                        <div>
                          <span className="text-gray-500">Frequency:</span>
                          <span className="ml-1 font-medium text-gray-900">{job.frequency} claims</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Total:</span>
                          <span className="ml-1 font-medium text-gray-900">{job.totalIncurred}</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full" 
                          style={{width: `${job.percentage}`}}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{job.percentage} of total losses</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Claims Overview by Year */}
            <div className="mt-8">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Claims Overview by Year
                </h5>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Incurred</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Paid</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Count</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Open Count</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Litigated Count</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg. Claim Size</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {[
                        { year: '2024', incurred: '$402,100', paid: '$156,800', count: 23, open: 8, litigated: 3, avgSize: '$17,483' },
                        { year: '2023', incurred: '$387,200', paid: '$387,200', count: 19, open: 0, litigated: 1, avgSize: '$20,379' },
                        { year: '2022', incurred: '$298,500', paid: '$298,500', count: 15, open: 0, litigated: 0, avgSize: '$19,900' },
                        { year: '2021', incurred: '$234,800', paid: '$234,800', count: 12, open: 0, litigated: 0, avgSize: '$19,567' },
                        { year: '2020', incurred: '$189,300', paid: '$189,300', count: 9, open: 0, litigated: 0, avgSize: '$21,033' }
                      ].map((year, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{year.year}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className="font-medium text-red-600">{year.incurred}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className="font-medium text-green-600">{year.paid}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className="font-medium">{year.count}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className={`font-medium ${
                              year.open > 5 ? 'text-red-600' :
                              year.open > 2 ? 'text-yellow-600' :
                              'text-green-600'
                            }`}>{year.open}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className={`font-medium ${
                              year.litigated > 2 ? 'text-red-600' :
                              year.litigated > 0 ? 'text-yellow-600' :
                              'text-green-600'
                            }`}>{year.litigated}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <span className="font-medium text-blue-600">{year.avgSize}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Summary Statistics */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-blue-900">5-Year Total Incurred</p>
                        <p className="text-2xl font-bold text-blue-600">$1.51M</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-900">Average Claims/Year</p>
                        <p className="text-2xl font-bold text-green-600">15.6</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <AlertTriangle className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-yellow-900">Current Open Claims</p>
                        <p className="text-2xl font-bold text-yellow-600">8</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'benchmarking' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Claims Benchmarking</h3>
                <p className="text-gray-600">Peer comparison of loss rates vs. industry benchmarks.</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
                <div className="flex items-center">
                  <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                  <span className="text-sm font-medium text-yellow-800">Deprioritized</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Loss Rate Comparison */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Loss Rate Analysis
                </h5>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">Acme Manufacturing</span>
                      <span className="text-lg font-bold text-blue-600">2.1%</span>
                    </div>
                    <p className="text-sm text-gray-600">Loss Rate = $402,100 ÷ $18.2M Payroll</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="text-sm text-gray-700">Industry Average (NAICS 332710)</span>
                      <span className="font-medium text-green-600">3.2%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                      <span className="text-sm text-gray-700">Top Quartile</span>
                      <span className="font-medium text-yellow-600">1.8%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <span className="text-sm text-gray-700">Bottom Quartile</span>
                      <span className="font-medium text-red-600">4.7%</span>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <span className="font-medium text-green-900">34% Better than Industry Average</span>
                    </div>
                    <p className="text-sm text-green-700">Acme Manufacturing performs significantly better than industry peers</p>
                  </div>
                </div>
              </div>

              {/* Peer Comparison Chart */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Peer Comparison
                </h5>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Acme Manufacturing</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{width: '66%'}}></div>
                        </div>
                        <span className="text-sm font-medium text-green-600">2.1%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Industry Average</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{width: '100%'}}></div>
                        </div>
                        <span className="text-sm font-medium text-yellow-600">3.2%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Top Quartile</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{width: '56%'}}></div>
                        </div>
                        <span className="text-sm font-medium text-blue-600">1.8%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Bottom Quartile</span>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                          <div className="bg-red-500 h-2 rounded-full" style={{width: '147%'}}></div>
                        </div>
                        <span className="text-sm font-medium text-red-600">4.7%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'talking-points' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Draft Email</h3>
            <p className="text-gray-600 mb-6">Generate a personalized email explaining our findings and recommended solutions.</p>
            
            {/* Email Controls */}
            <div className="mb-6 space-y-4">
              {/* Audience Selector */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">Audience:</span>
                    <button
                    onClick={() => setEmailAudience('cfo')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'cfo'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                    CFO
                    </button>
                    <button
                    onClick={() => setEmailAudience('ceo')}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'ceo'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                    CEO
                  </button>
                  <button
                    onClick={() => setEmailAudience('risk-manager')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'risk-manager'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Risk Manager
                  </button>
                  <button
                    onClick={() => setEmailAudience('safety-director')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'safety-director'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Safety Director
                  </button>
                  <button
                    onClick={() => setEmailAudience('plant-manager')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'plant-manager'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Plant Manager
                  </button>
                  <button
                    onClick={() => setEmailAudience('broker-partner')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'broker-partner'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Broker
                  </button>
                  <button
                    onClick={() => setEmailAudience('prospect')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailAudience === 'prospect'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Prospect
                    </button>
                  </div>
                </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">Tone:</span>
                <button
                    onClick={() => setEmailTone('professional')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailTone === 'professional'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Professional
                  </button>
                  <button
                    onClick={() => setEmailTone('encouraging')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailTone === 'encouraging'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Encouraging
                  </button>
                  <button
                    onClick={() => setEmailTone('direct')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailTone === 'direct'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Direct
                  </button>
                  <button
                    onClick={() => setEmailTone('conversational')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailTone === 'conversational'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Conversational
                  </button>
                  <button
                    onClick={() => setEmailTone('humorous')}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      emailTone === 'humorous'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Humorous
                </button>
                </div>
              </div>

              {/* Product Selection */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-4">Select Products to Include:</h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Standard Products */}
                  <div>
                    <h5 className="text-sm font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">Standard Products</h5>
                    <div className="space-y-3">
                      {[
                        { id: 'PreVue Hazard Analysis App', name: 'PreVue Hazard Analysis App', description: 'AI-powered hazard identification and analysis' },
                        { id: 'SafetyCenter App', name: 'SafetyCenter App', description: 'Claims, Action Plans, and Video Clips' },
                        { id: 'Restaurant Compliance & Safety Reports', name: 'Restaurant Compliance & Safety Reports', description: 'OSHA, Food Safety, Security, etc.' },
                        { id: 'Risk Reduction Program', name: 'Risk Reduction Program', description: '2 Full Risk Assessments' },
                        { id: '5G Mobile Field Cameras', name: '5G Mobile Field Cameras', description: 'High-speed mobile field monitoring' }
                  ].map((product) => (
                    <label key={product.id} className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedProducts([...selectedProducts, product.id]);
                          } else {
                            setSelectedProducts(selectedProducts.filter(p => p !== product.id));
                          }
                        }}
                        className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-600">{product.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
                  
                  {/* Add-ons & Perks */}
                  <div>
                    <h5 className="text-sm font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">Add-ons & Perks</h5>
                    <div className="space-y-3">
                      {[
                        { id: 'Advanced Safety Analytics', name: 'Advanced Safety Analytics', description: 'On-demand and scheduled risk reports' },
                        { id: 'Cash Management', name: 'Cash Management', description: 'Partnered solution integrating with PAS' },
                        { id: 'Liability & Security Alerts', name: 'Liability & Security Alerts', description: 'Real-time alerts for liability and security risks' },
                        { id: 'Safety Policy Review', name: 'Safety Policy Review', description: 'Comprehensive policy analysis and compliance review' },
                        { id: 'Return to Work Plans', name: 'Return to Work Plans', description: 'Comprehensive return-to-work planning and management' },
                        { id: 'Safe Work Plans App', name: 'Safe Work Plans App (JSAs)', description: 'Generate Job Safety Analyses in minutes' }
                      ].map((product) => (
                        <label key={product.id} className="flex items-start space-x-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedProducts([...selectedProducts, product.id]);
                              } else {
                                setSelectedProducts(selectedProducts.filter(p => p !== product.id));
                              }
                            }}
                            className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            <div className="text-xs text-gray-600">{product.description}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Context Input */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Add Personal Context</h4>
              <textarea
                value={emailContext}
                onChange={(e) => setEmailContext(e.target.value)}
                placeholder="Add any relevant context, common ground, or personal connections to make the email more relatable (e.g., 'Hope you enjoyed the Cubs game last weekend!', 'How are the kids doing?', 'That dinner at Morton's was fantastic...', 'I hope your vacation went well...', etc.)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows={3}
              />
            </div>

            {/* Email Preview */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-medium text-gray-900">Email Preview</h4>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      // Force re-render by updating a dummy state
                      setEmailContext(emailContext + ' ');
                      setTimeout(() => setEmailContext(emailContext.trim()), 10);
                    }}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Email
                  </button>
                  <button
                    onClick={() => {
                      const emailText = generateEmail();
                      navigator.clipboard.writeText(emailText);
                      alert('Email copied to clipboard!');
                    }}
                    className="flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Copy Email
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-sm">
                <div className="whitespace-pre-wrap text-gray-800 break-words">{generateEmail()}</div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'safety-culture' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Safety Culture Indicators</h3>
            <p className="text-gray-600 mb-6">Signals from supplementals, OSHA, RTW programs, safety policies.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Safety Programs */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Safety Programs & Training
                </h5>
                <div className="space-y-4">
                  {[
                    { program: 'Safety Training Program', status: 'Active', frequency: 'Quarterly', score: 'Pass', lastUpdate: '2024-03-15' },
                    { program: 'New Employee Orientation', status: 'Active', frequency: 'Monthly', score: 'Pass', lastUpdate: '2024-04-01' },
                    { program: 'Hazard Communication', status: 'Active', frequency: 'Annual', score: 'Pass', lastUpdate: '2024-01-10' },
                    { program: 'Lockout/Tagout Procedures', status: 'Active', frequency: 'Annual', score: 'Pass', lastUpdate: '2024-02-20' },
                    { program: 'Emergency Response Plan', status: 'Active', frequency: 'Annual', score: 'Pass', lastUpdate: '2024-01-05' }
                  ].map((program, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-gray-900">{program.program}</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            program.score === 'Pass' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {program.score}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="mr-4">Status: {program.status}</span>
                          <span className="mr-4">Frequency: {program.frequency}</span>
                          <span>Updated: {program.lastUpdate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* OSHA & Compliance */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h5 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  OSHA & Compliance History
                </h5>
                <div className="space-y-4">
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <span className="font-medium text-green-900">Clean OSHA Record</span>
                    </div>
                    <p className="text-sm text-green-700">No citations in the past 3 years</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">OSHA Citations (3 years)</span>
                      <span className="font-medium text-green-600">0</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">Safety Violations</span>
                      <span className="font-medium text-green-600">0</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">Compliance Score</span>
                      <span className="font-medium text-green-600">100%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}


      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div></div>
            <button
              onClick={onAnalysisComplete}
            className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
            >
              Continue to PreVue Assessment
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
