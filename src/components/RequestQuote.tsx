import React, { useState } from 'react';
import { DollarSign, FileText, CheckCircle, AlertTriangle, ArrowRight, Download, Send, Calculator } from 'lucide-react';

interface RequestQuoteProps {
  prospect: any;
  workflowStep: number;
}

export default function RequestQuote({ prospect, workflowStep }: RequestQuoteProps) {
  const [quoteRequested, setQuoteRequested] = useState(false);
  const [submissionComplete, setSubmissionComplete] = useState(false);

  const submissionSummary = {
    riskScore: 7.2,
    currentPremium: '$156,800',
    projectedPremium: '$127,500',
    savings: '$29,300',
    savingsPercent: '19%',
    coverages: [
      { type: 'Workers Compensation', current: '$89,200', projected: '$71,400' },
      { type: 'General Liability', current: '$45,600', projected: '$38,100' },
      { type: 'Commercial Auto', current: '$22,000', projected: '$18,000' }
    ]
  };

  const submissionHighlights = [
    'PreVue engagement score: 87% (High customer commitment)',
    'Identified $347K in potential cost reductions through safety tools',
    'RTW program improvements could save additional $156K annually',
    'Advanced analytics show 23% reduction in predicted claims',
    'Policy review identified key areas for premium optimization'
  ];

  const handleRequestQuote = () => {
    setQuoteRequested(true);
    // Simulate quote processing
    setTimeout(() => {
      setSubmissionComplete(true);
    }, 3000);
  };

  if (!prospect) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
            <div>
              <h3 className="text-lg font-medium text-yellow-900">No Prospect Selected</h3>
              <p className="text-yellow-700">Please create a prospect first before requesting a quote.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show different content based on workflow completion
  const isWorkflowComplete = workflowStep >= 6;
  const hasMinimumData = workflowStep >= 2; // At least prospect setup and docs uploaded

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Request CompScience Quote</h2>
        <p className="text-gray-600">
          Generate comprehensive submission and quote request for {prospect.companyName}
        </p>
        {!isWorkflowComplete && (
          <div className="mt-2 p-3 bg-blue-50 rounded-lg">
            <p className="text-blue-700 text-sm">
              <strong>Note:</strong> You can request a quote at any time. Additional workflow steps will provide more comprehensive data for better pricing.
            </p>
          </div>
        )}
      </div>

      {/* Workflow Status */}
      {!isWorkflowComplete && (
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Submission Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <span className="text-sm text-gray-700">Prospect created</span>
              </div>
              {workflowStep >= 2 && (
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-gray-700">Documents uploaded</span>
                </div>
              )}
              {workflowStep >= 3 && (
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-gray-700">Risk analysis completed</span>
                </div>
              )}
            </div>
            <div className="space-y-3">
              {workflowStep >= 4 && (
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-gray-700">PreVue insights captured</span>
                </div>
              )}
              {workflowStep >= 5 && (
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-gray-700">Safety tools analysis completed</span>
                </div>
              )}
              {workflowStep < 6 && (
                <div className="text-sm text-gray-500">
                  Complete remaining steps for comprehensive analysis
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submission Summary */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          Submission Summary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <h4 className="text-2xl font-bold text-red-600">{submissionSummary.riskScore}/10</h4>
            <p className="text-sm text-red-700">Risk Score</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <h4 className="text-2xl font-bold text-gray-600">{submissionSummary.currentPremium}</h4>
            <p className="text-sm text-gray-700">Current Premium</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <h4 className="text-2xl font-bold text-green-600">{submissionSummary.projectedPremium}</h4>
            <p className="text-sm text-green-700">Projected Premium</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <h4 className="text-2xl font-bold text-blue-600">{submissionSummary.savingsPercent}</h4>
            <p className="text-sm text-blue-700">Savings</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h4 className="font-medium text-gray-900 mb-4">Coverage Breakdown</h4>
          <div className="space-y-3">
            {submissionSummary.coverages.map((coverage, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                <span className="font-medium text-gray-900">{coverage.type}</span>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">{coverage.current}</span>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                  <span className="font-medium text-green-600">{coverage.projected}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-300 flex justify-between">
            <span className="font-bold text-gray-900">Total Savings:</span>
            <span className="font-bold text-green-600">{submissionSummary.savings}</span>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-3">Submission Highlights</h4>
          <ul className="space-y-2">
            {submissionHighlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quote Request */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <DollarSign className="h-5 w-5 mr-2" />
          CompScience Quote Request
        </h3>

        {!quoteRequested ? (
          <div>
            <p className="text-gray-600 mb-6">
              Submit comprehensive submission package to CompScience underwriting team for formal quote generation. 
              This includes all collected data, risk assessments, and customer engagement insights.
            </p>

            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-blue-900 mb-2">Submission Package Includes:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-700">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Complete prospect profile and documentation
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Risk Navigator analysis and insights
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  PreVue customer engagement data
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Safety tools analysis and recommendations
                </div>
              </div>
            </div>

            <button
              onClick={handleRequestQuote}
              className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
            >
              <Send className="h-5 w-5 mr-2" />
              Submit Quote Request
            </button>
          </div>
        ) : !submissionComplete ? (
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-600 mr-3"></div>
              <span className="text-yellow-800">Processing submission and generating quote...</span>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center mb-4">
              <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
              <span className="text-green-900 font-medium">Quote Request Submitted Successfully</span>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <p className="text-green-700">
                Your comprehensive submission for {prospect.companyName} has been submitted to CompScience underwriting. 
                You will receive a formal quote within 24-48 hours.
              </p>
            </div>

            <div className="flex space-x-3">
              <button className="flex items-center px-4 py-2 bg-white text-green-600 border border-green-600 rounded-md hover:bg-green-50 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download Submission
              </button>
              <button className="flex items-center px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                <Calculator className="h-4 w-4 mr-2" />
                View Quote Calculator
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Workflow Complete */}
      {submissionComplete && (
        <div className="bg-green-50 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
            <h3 className="text-lg font-medium text-green-900">Submission Workflow Complete</h3>
          </div>
          
          <p className="text-green-700 mb-4">
            Congratulations! You've successfully completed the full broker submission workflow for {prospect.companyName}:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
            <div className="space-y-2">
              <div className="flex items-center text-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Prospect setup and qualification
              </div>
              <div className="flex items-center text-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Document upload and processing
              </div>
              <div className="flex items-center text-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Risk Navigator analysis completed
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center text-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                PreVue customer engagement captured
              </div>
              <div className="flex items-center text-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Safety tools analysis completed
              </div>
              <div className="flex items-center text-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Quote request submitted to underwriting
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <button className="flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
              Start New Submission
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
            <button className="flex items-center px-4 py-2 bg-white text-green-600 border border-green-600 rounded-md hover:bg-green-50 transition-colors">
              View All Submissions
            </button>
          </div>
        </div>
      )}
    </div>
  );
}