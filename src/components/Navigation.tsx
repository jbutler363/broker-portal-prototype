import React from 'react';
import { 
  Upload, 
  Search, 
  Brain, 
  Wrench, 
  FileText, 
  TrendingUp, 
  Truck, 
  Shield, 
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  workflowStep: number;
  currentProspect: any;
  onRequestQuote: () => void;
}

export default function Navigation({ activeTab, onTabChange, workflowStep, currentProspect, onRequestQuote }: NavigationProps) {
  const tabs = [
    { 
      id: 'prospect-upload',
      label: 'Prospect & Upload', 
      icon: Upload,
      step: 1
    },
    { 
      id: 'risk-navigator',
      label: 'Risk Navigator', 
      icon: Search,
      step: 2
    },
    { 
      id: 'prevue-insights',
      label: 'PreVue Assessment', 
      icon: Brain,
      step: 3
    },
    { 
      id: 'safety-tools',
      label: 'Safety Tools', 
      icon: Wrench,
      step: 4
    },
    { 
      id: 'request-quote',
      label: 'Request Quote', 
      icon: FileText,
      step: 5
    },
  ];

  const handleQuoteRequest = () => {
    onRequestQuote();
    onTabChange('request-quote');
  };

  const getTabStatus = (tab: any) => {
    if (tab.step < workflowStep) return 'completed';
    if (tab.step === workflowStep) return 'current';
    return 'upcoming';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'current':
        return <Clock className="h-4 w-4 text-blue-600" />;
      case 'upcoming':
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
      default:
        return null;
    }
  };

  const getTabClasses = (tab: any, status: string) => {
    const baseClasses = "flex items-center py-4 px-1 border-b-2 text-sm font-medium transition-colors relative";
    
    if (activeTab === tab.id) {
      return `${baseClasses} border-blue-500 text-blue-600`;
    }
    
    switch (status) {
      case 'completed':
        return `${baseClasses} border-transparent text-green-600 hover:text-green-700 hover:border-green-300`;
      case 'current':
        return `${baseClasses} border-transparent text-blue-600 hover:text-blue-700 hover:border-blue-300`;
      case 'upcoming':
        return `${baseClasses} border-transparent text-gray-400 cursor-not-allowed`;
      default:
        return `${baseClasses} border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300`;
    }
  };

  const isTabClickable = (tab: any, status: string) => {
    // Always allow clicking any tab
    return true;
  };

  return (
    <nav className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Navigation Tabs */}
        <div className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const status = getTabStatus(tab);
            const isClickable = isTabClickable(tab, status);
            
            return (
              <button
                key={tab.id}
                onClick={() => isClickable && onTabChange(tab.id)}
                className={getTabClasses(tab, status)}
                disabled={!isClickable}
                title={tab.description}
              >
                <div className="flex items-center">
                  <Icon className="h-4 w-4 mr-2" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Current Prospect Info */}
        {currentProspect && (
          <div className="py-2 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-gray-600">
                <span className="font-medium">Current Prospect:</span>
                <span className="ml-2 text-gray-900">{currentProspect.companyName}</span>
                <span className="ml-4 text-gray-500">Industry: {currentProspect.industry}</span>
              </div>
              <div className="text-gray-500">
                {tabs.find(t => t.step === workflowStep)?.description}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}