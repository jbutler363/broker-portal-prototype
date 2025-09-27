import React, { useState } from 'react';
import { Eye, Camera, MapPin, Send, CheckCircle, AlertTriangle, ArrowRight, Link, Users, FileText, Target, Building, Factory, Truck } from 'lucide-react';

interface PreVueInsightsProps {
  prospect: any;
  onPreVueComplete: () => void;
  onRequestQuote: () => void;
  workflowStep: number;
}

export default function PreVueInsights({ prospect, onPreVueComplete, onRequestQuote, workflowStep }: PreVueInsightsProps) {
  const [linkSent, setLinkSent] = useState(false);
  const [customerResponse, setCustomerResponse] = useState(false);
  const [activeTab, setActiveTab] = useState('warehouse');

  const handleSendLink = () => {
    setLinkSent(true);
    setCustomerResponse(true);
  };

  const handleCompletePreVue = () => {
    onPreVueComplete();
  };

  const siteData = {
    warehouse: {
      name: 'Warehouse',
      icon: Building,
      photosReceived: 4,
      photosRequested: 4,
      photos: [
        {
          id: 1,
          url: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Workers lifting heavy boxes without proper form',
          riskType: 'Ergonomic Risk'
        },
        {
          id: 2,
          url: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Improper lifting technique observed',
          riskType: 'Ergonomic Risk'
        },
        {
          id: 3,
          url: 'https://images.pexels.com/photos/4481932/pexels-photo-4481932.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Loading dock safety concerns',
          riskType: 'Fall Hazard'
        },
        {
          id: 4,
          url: 'https://images.pexels.com/photos/4481260/pexels-photo-4481260.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Warehouse aisle congestion',
          riskType: 'Struck-by Risk'
        }
      ],
      findings: [
        {
          id: 1,
          location: 'Warehouse - Loading Dock',
          riskType: 'Ergonomic Risk',
          severity: 'High',
          description: 'Workers lifting heavy boxes without proper form',
          photoCount: 2,
          insight: 'Consistent pattern across multiple photos suggests systemic issue',
          recommendation: 'Ergonomics training and lifting assistance equipment'
        },
        {
          id: 2,
          location: 'Warehouse - Storage Aisles',
          riskType: 'Fall Hazard',
          severity: 'Medium',
          description: 'Uneven surfaces and congested walkways',
          photoCount: 2,
          insight: 'Multiple areas showing similar hazards',
          recommendation: 'Improve housekeeping and walkway marking'
        }
      ]
    },
    manufacturing: {
      name: 'Manufacturing Floor',
      icon: Factory,
      photosReceived: 2,
      photosRequested: 3,
      photos: [
        {
          id: 1,
          url: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Inconsistent safety glasses usage',
          riskType: 'PPE Compliance'
        },
        {
          id: 2,
          url: 'https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Machine operation without guards',
          riskType: 'Machine Safety'
        }
      ],
      findings: [
        {
          id: 1,
          location: 'Manufacturing Floor - Station 3',
          riskType: 'PPE Compliance',
          severity: 'Medium',
          description: 'Inconsistent safety glasses usage',
          photoCount: 2,
          insight: 'Mixed compliance - some workers following protocol, others not',
          recommendation: 'Targeted PPE enforcement and reminder signage'
        }
      ]
    },
    parking: {
      name: 'Parking & Vehicle Areas',
      icon: Truck,
      photosReceived: 1,
      photosRequested: 3,
      photos: [
        {
          id: 1,
          url: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=400',
          caption: 'Backing vehicles without spotters',
          riskType: 'Vehicle Safety'
        }
      ],
      findings: [
        {
          id: 1,
          location: 'Parking Lot - Vehicle Area',
          riskType: 'Vehicle Safety',
          severity: 'High',
          description: 'Backing vehicles without spotters',
          photoCount: 1,
          insight: 'Critical safety protocol not being followed',
          recommendation: 'Immediate spotter training and backup alarm check'
        }
      ]
    }
  };

  const engagementMetrics = {
    photosRequested: 10,
    photosReceived: 7,
    locationsDocumented: 3,
    riskAreasIdentified: 4,
    participationRate: '70%'
  };

  const limitations = [
    'Sample size provides directional insights, not comprehensive analysis',
    'May not capture all risk areas or represent typical conditions',
    'Seasonal, time-of-day, or operational variations not reflected',
    'Employee behavior may be modified due to photo awareness'
  ];

  const nextSteps = [
    {
      action: 'Targeted Risk Assessment',
      description: 'Focus on the 4 identified high-risk areas for deeper evaluation',
      timeline: 'Immediate'
    },
    {
      action: 'Expanded Documentation',
      description: 'Consider ongoing photo documentation for trend analysis',
      timeline: '30 days'
    },
    {
      action: 'Safety Technology Deployment',
      description: 'Deploy CompScience monitoring in identified high-risk zones',
      timeline: '60 days'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'bg-red-100 text-red-800';
      case 'Medium':
        return 'bg-orange-100 text-orange-800';
      case 'Low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskTypeColor = (riskType: string) => {
    switch (riskType) {
      case 'Ergonomic Risk':
        return 'bg-red-100 text-red-800';
      case 'Fall Hazard':
        return 'bg-orange-100 text-orange-800';
      case 'PPE Compliance':
        return 'bg-blue-100 text-blue-800';
      case 'Vehicle Safety':
        return 'bg-purple-100 text-purple-800';
      case 'Machine Safety':
        return 'bg-yellow-100 text-yellow-800';
      case 'Struck-by Risk':
        return 'bg-pink-100 text-pink-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!prospect) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-yellow-900">No Prospect Selected</h3>
              <p className="text-yellow-700">Please create a prospect first before accessing PreVue Insights.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 pb-24">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">PreVue Assessment</h2>
        <p className="text-gray-600">Customer engagement and visual risk identification for {prospect.companyName}</p>
      </div>

      {/* Send PreVue Link */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <Eye className="h-5 w-5 mr-2" />
          Send PreVue Link
        </h3>

        {!linkSent ? (
          <div>
            <p className="text-gray-600 mb-6">
              Send a PreVue link to {prospect.companyName} to capture 10 photos of their workplace. 
              This creates engagement while providing directional risk insights to support your recommendations.
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-gray-900 mb-2">PreVue Request Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-700">Recipient:</span>
                  <span className="ml-2 text-gray-900">{prospect.contactName}</span>
                </div>
                <div>
                  <span className="text-gray-700">Email:</span>
                  <span className="ml-2 text-gray-900">{prospect.contactEmail || 'contact@company.com'}</span>
                </div>
                <div>
                  <span className="text-gray-700">Photos Requested:</span>
                  <span className="ml-2 text-gray-900">10 workplace photos</span>
                </div>
                <div>
                  <span className="text-gray-700">Access Duration:</span>
                  <span className="ml-2 text-gray-900">30 days</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleSendLink}
                className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                <Send className="h-5 w-5 mr-2" />
                Send PreVue Link
              </button>
              <button className="flex items-center px-4 py-3 bg-white text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                <Link className="h-4 w-4 mr-2" />
                Copy Link
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center mb-4">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
              <span className="text-green-900 font-medium">PreVue Link Sent Successfully</span>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <p className="text-green-700">
                PreVue link sent to {prospect.contactName} at {prospect.contactEmail || 'contact@company.com'}. 
                They can now capture 10 workplace photos using their mobile device.
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-green-900 font-medium">Photos Received</span>
              </div>
              <p className="text-green-700 text-sm">
                {prospect.companyName} submitted {engagementMetrics.photosReceived} photos from {engagementMetrics.locationsDocumented} locations.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* PreVue Results */}
      {(customerResponse || linkSent) && (
        <>
          {/* Risk Summary */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Risk Summary Overview
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Red Flags */}
              <div className="bg-red-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-red-900 mb-4 flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Red Flags Identified
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-red-900">Systemic Ergonomic Issues</p>
                      <p className="text-xs text-red-700">Multiple photos show improper lifting techniques across warehouse operations</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-red-900">Critical Vehicle Safety Gap</p>
                      <p className="text-xs text-red-700">Backing vehicles without spotters - immediate injury risk</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-red-900">Inconsistent PPE Compliance</p>
                      <p className="text-xs text-red-700">Mixed safety glasses usage suggests enforcement challenges</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-red-900">Housekeeping Concerns</p>
                      <p className="text-xs text-red-700">Congested walkways and uneven surfaces create fall hazards</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Positive Signals */}
              <div className="bg-green-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Positive Signals
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-green-900">Strong Customer Engagement</p>
                      <p className="text-xs text-green-700">70% participation rate shows commitment to safety improvement</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-green-900">Comprehensive Coverage</p>
                      <p className="text-xs text-green-700">Photos span all major risk areas - warehouse, manufacturing, and vehicle operations</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-green-900">Some PPE Compliance</p>
                      <p className="text-xs text-green-700">Partial compliance indicates existing safety awareness and training foundation</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-green-900">Organized Operations</p>
                      <p className="text-xs text-green-700">Warehouse shows structured layout and equipment organization</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-green-900">Transparency & Cooperation</p>
                      <p className="text-xs text-green-700">Willingness to document real workplace conditions shows openness to change</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary Assessment */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Overall Assessment</h4>
              <p className="text-blue-800 text-sm">
                <strong>High engagement, clear risks, strong improvement potential.</strong> {prospect.companyName} demonstrates 
                excellent cooperation and transparency, with identifiable risk patterns that can be addressed through targeted 
                safety technology deployment. The combination of systemic ergonomic issues and vehicle safety gaps presents 
                significant opportunity for CompScience solutions to deliver measurable impact.
              </p>
            </div>
          </div>

          {/* Engagement Summary */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Customer Engagement Summary
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-blue-600">{engagementMetrics.photosReceived}/{engagementMetrics.photosRequested}</h4>
                <p className="text-sm text-blue-700">Photos Submitted</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-green-600">{engagementMetrics.participationRate}</h4>
                <p className="text-sm text-green-700">Participation Rate</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-purple-600">{engagementMetrics.locationsDocumented}</h4>
                <p className="text-sm text-purple-700">Locations Covered</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-orange-600">{engagementMetrics.riskAreasIdentified}</h4>
                <p className="text-sm text-orange-700">Risk Areas Found</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <h4 className="text-2xl font-bold text-gray-600">High</h4>
                <p className="text-sm text-gray-700">Engagement Level</p>
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">Engagement Success</h4>
              <p className="text-green-700 text-sm">
                {prospect.companyName} showed strong engagement with {engagementMetrics.participationRate} participation rate. 
                This level of cooperation indicates readiness for safety technology implementation and ongoing partnership.
              </p>
            </div>
          </div>

          {/* Site Tabs and Photos */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <Camera className="h-5 w-5 mr-2" />
              Visual Risk Documentation by Site
            </h3>

            {/* Site Tabs */}
            <div className="flex space-x-1 mb-6 border-b border-gray-200">
              {Object.entries(siteData).map(([key, site]) => {
                const Icon = site.icon;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                      activeTab === key
                        ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {site.name}
                    <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                      site.photosReceived === site.photosRequested
                        ? 'bg-green-100 text-green-800'
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {site.photosReceived}/{site.photosRequested}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Site Content */}
            {Object.entries(siteData).map(([key, site]) => {
              if (activeTab !== key) return null;

              return (
                <div key={key}>
                  {/* Photo Grid */}
                  <div className="mb-8">
                    <h4 className="text-md font-medium text-gray-900 mb-4">
                      Photos from {site.name} ({site.photosReceived} received)
                    </h4>
                    <div className={`grid gap-4 ${
                      site.photos.length === 1 ? 'grid-cols-1 max-w-md' :
                      site.photos.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                      'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    }`}>
                      {site.photos.map((photo) => (
                        <div key={photo.id} className="bg-gray-50 rounded-lg overflow-hidden">
                          <img
                            src={photo.url}
                            alt={photo.caption}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-3">
                            <p className="text-sm text-gray-700 mb-2">{photo.caption}</p>
                            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getRiskTypeColor(photo.riskType)}`}>
                              {photo.riskType}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risk Analysis for this Site */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-4">Risk Analysis - {site.name}</h4>
                    <div className="space-y-4">
                      {site.findings.map((finding) => (
                        <div key={finding.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-start">
                              <MapPin className="h-5 w-5 text-gray-400 mt-0.5 mr-3" />
                              <div>
                                <h5 className="font-medium text-gray-900">{finding.location}</h5>
                                <p className="text-sm text-gray-600">{finding.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(finding.severity)}`}>
                                {finding.severity} Risk
                              </span>
                              <span className="text-sm text-gray-500">{finding.photoCount} photos</span>
                            </div>
                          </div>
                          <div className="bg-gray-50 rounded-lg p-3 mb-3">
                            <h6 className="text-sm font-medium text-gray-900 mb-1">Key Insight:</h6>
                            <p className="text-sm text-gray-700">{finding.insight}</p>
                          </div>
                          <div className="flex items-start">
                            <Target className="h-4 w-4 text-blue-600 mt-0.5 mr-2" />
                            <div>
                              <h6 className="text-sm font-medium text-blue-900">Recommendation:</h6>
                              <p className="text-sm text-blue-700">{finding.recommendation}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Analysis Limitations */}
          <div className="bg-yellow-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-medium text-yellow-900 mb-4 flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Analysis Limitations
            </h3>
            <p className="text-yellow-700 mb-3">
              This assessment is based on a limited photo sample. Consider these limitations when interpreting results:
            </p>
            <ul className="space-y-2">
              {limitations.map((limitation, idx) => (
                <li key={idx} className="flex items-start text-sm text-yellow-700">
                  <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  {limitation}
                </li>
              ))}
            </ul>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Recommended Next Steps
            </h3>

            <div className="space-y-4">
              {nextSteps.map((step, idx) => (
                <div key={idx} className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-medium text-sm">{idx + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{step.action}</h4>
                    <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                      Timeline: {step.timeline}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Complete PreVue */}
          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-lg font-medium text-green-900">PreVue Assessment Complete</h3>
            </div>
            <p className="text-green-700 mb-4">
              {prospect.companyName} has completed their PreVue assessment with strong engagement. 
              The visual findings provide targeted areas for safety technology deployment and support your recommendations.
            </p>
            {/* Continue Button - Fixed at bottom */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
              <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div></div>
                <button
                  onClick={handleCompletePreVue}
                  className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
                >
                  Continue to Safety Tools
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
        </>
      )}

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div></div>
          <button
            onClick={handleCompletePreVue}
            className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
          >
            Continue to Safety Tools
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