import React, { useState } from 'react';
import { Building, MapPin, Users, DollarSign, FileText, AlertTriangle, TrendingUp, BarChart3 } from 'lucide-react';

interface BusinessInsightsProps {
  prospect?: any;
}

export default function BusinessInsights({ prospect }: BusinessInsightsProps) {
  const [activeSection, setActiveSection] = useState('profile');

  // Default data for demo
  const businessProfile = {
    companyName: 'Acme Manufacturing Corp',
    industry: 'Manufacturing - Metal Fabrication',
    naicsCode: '332710',
    sicCode: '3441',
    description: 'Custom metal fabrication and machining services for automotive and aerospace industries',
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

  const claimsInsights = {
    topClaims: [
      {
        id: 'CLM-2023-0847',
        site: 'Chicago Main Plant',
        type: 'Laceration - Hand',
        incurred: '$89,400',
        date: '2023-08-15',
        description: 'Machine operator hand injury during maintenance',
        status: 'Open'
      },
      {
        id: 'CLM-2023-0623',
        site: 'Milwaukee Facility',
        type: 'Back Strain',
        incurred: '$67,200',
        date: '2023-06-12',
        description: 'Lifting heavy materials without assistance',
        status: 'Closed'
      },
      {
        id: 'CLM-2023-0445',
        site: 'Chicago Main Plant',
        type: 'Slip and Fall',
        incurred: '$54,800',
        date: '2023-04-20',
        description: 'Wet floor in production area',
        status: 'Closed'
      },
      {
        id: 'CLM-2023-0289',
        site: 'Detroit Service Center',
        type: 'Vehicle Accident',
        incurred: '$43,600',
        date: '2023-03-08',
        description: 'Forklift collision in warehouse',
        status: 'Open'
      },
      {
        id: 'CLM-2023-0156',
        site: 'Milwaukee Facility',
        type: 'Eye Injury',
        incurred: '$38,900',
        date: '2023-02-14',
        description: 'Metal fragment in eye - PPE not worn',
        status: 'Closed'
      }
    ],
    
    siteScoring: [
      {
        site: 'Chicago Main Plant',
        employees: 280,
        claimsCount: 8,
        totalIncurred: '$287,400',
        frequency: 2.86,
        severity: '$35,925',
        riskScore: 8.2,
        trend: 'increasing'
      },
      {
        site: 'Milwaukee Facility',
        employees: 120,
        claimsCount: 4,
        totalIncurred: '$156,800',
        frequency: 3.33,
        severity: '$39,200',
        riskScore: 7.8,
        trend: 'stable'
      },
      {
        site: 'Detroit Service Center',
        employees: 50,
        claimsCount: 2,
        totalIncurred: '$67,200',
        frequency: 4.0,
        severity: '$33,600',
        riskScore: 6.4,
        trend: 'decreasing'
      }
    ]
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 8) return 'text-red-600 bg-red-50';
    if (score >= 6) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'decreasing':
        return <TrendingUp className="h-4 w-4 text-green-500 transform rotate-180" />;
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Insights</h2>
        <p className="text-gray-600">
          Comprehensive business profile and claims analysis for underwriting and client conversations
        </p>
      </div>

      {/* Section Navigation */}
      <div className="flex space-x-1 mb-8 border-b border-gray-200">
        <button
          onClick={() => setActiveSection('profile')}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
            activeSection === 'profile'
              ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Building className="h-4 w-4 inline mr-2" />
          Business Profile Summary
        </button>
        <button
          onClick={() => setActiveSection('claims')}
          className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
            activeSection === 'claims'
              ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          <BarChart3 className="h-4 w-4 inline mr-2" />
          Claims Insights
        </button>
      </div>

      {/* Business Profile Summary */}
      {activeSection === 'profile' && (
        <div className="space-y-6">
          {/* Company Overview */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Company Overview</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Basic Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Company:</span>
                    <span className="font-medium">{businessProfile.companyName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Industry:</span>
                    <span className="font-medium">{businessProfile.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">NAICS Code:</span>
                    <span className="font-medium">{businessProfile.naicsCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">SIC Code:</span>
                    <span className="font-medium">{businessProfile.sicCode}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Size Metrics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Annual Payroll:</span>
                    <span className="font-medium">{businessProfile.annualPayroll}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Annual Revenue:</span>
                    <span className="font-medium">{businessProfile.annualRevenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Employee Count:</span>
                    <span className="font-medium">{businessProfile.employeeCount}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-2">Operations Description</h4>
              <p className="text-gray-700 text-sm">{businessProfile.description}</p>
              <p className="text-gray-600 text-sm mt-2">
                <strong>Key Operations:</strong> {businessProfile.operations}
              </p>
            </div>
          </div>

          {/* Geographic Footprint */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Geographic Footprint</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {businessProfile.locations.map((location, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                    <h4 className="font-medium text-gray-900">{location.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{location.address}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">{location.type}</span>
                    <span className="font-medium">{location.employees} employees</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Class Codes */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Class Code Breakdown</h3>
            <div className="space-y-3">
              {businessProfile.classCodes.map((classCode, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <span className="font-medium text-gray-900">{classCode.code}</span>
                    <span className="text-gray-600 ml-2">- {classCode.description}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900">{classCode.payroll}</div>
                    <div className="text-sm text-gray-500">{classCode.percentage} of payroll</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Claims Insights */}
      {activeSection === 'claims' && (
        <div className="space-y-6">
          {/* Top 5 Claims */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Top 5 Claims by Severity</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 text-sm font-medium text-gray-900">Claim ID</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-900">Site</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-900">Type</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-900">Incurred</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-900">Date</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {claimsInsights.topClaims.map((claim, idx) => (
                    <tr key={idx} className="border-b border-gray-100">
                      <td className="py-3 text-sm font-medium text-blue-600">{claim.id}</td>
                      <td className="py-3 text-sm text-gray-900">{claim.site}</td>
                      <td className="py-3 text-sm text-gray-900">{claim.type}</td>
                      <td className="py-3 text-sm font-medium text-gray-900">{claim.incurred}</td>
                      <td className="py-3 text-sm text-gray-600">{claim.date}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          claim.status === 'Open' 
                            ? 'bg-orange-100 text-orange-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {claim.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Site-Level Risk Scoring */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Site-Level Risk Analysis</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {claimsInsights.siteScoring.map((site, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{site.site}</h4>
                    <div className="flex items-center">
                      {getTrendIcon(site.trend)}
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Employees:</span>
                      <span className="font-medium">{site.employees}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Claims:</span>
                      <span className="font-medium">{site.claimsCount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Incurred:</span>
                      <span className="font-medium">{site.totalIncurred}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Frequency:</span>
                      <span className="font-medium">{site.frequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Severity:</span>
                      <span className="font-medium">{site.severity}</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className={`inline-flex items-center px-3 py-2 rounded-lg ${getRiskScoreColor(site.riskScore)}`}>
                      <span className="text-sm font-medium">Risk Score: {site.riskScore}/10</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Claims Summary */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-medium text-blue-900 mb-3">Key Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Risk Concentrations:</h4>
                <ul className="space-y-1 text-blue-800">
                  <li>• Chicago Main Plant drives 62% of total losses</li>
                  <li>• Hand/finger injuries account for 34% of severity</li>
                  <li>• Manufacturing areas show highest frequency</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Recommendations:</h4>
                <ul className="space-y-1 text-blue-800">
                  <li>• Focus safety interventions on Chicago facility</li>
                  <li>• Implement machine guarding improvements</li>
                  <li>• Consider ergonomics training program</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}