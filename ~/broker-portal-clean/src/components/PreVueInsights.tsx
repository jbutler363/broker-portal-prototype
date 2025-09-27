import React from 'react';

interface PreVueInsightsProps {
  onRequestQuote: () => void;
}

export default function PreVueInsights({ onRequestQuote }: PreVueInsightsProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">PreVue Assessment</h1>
          <p className="text-gray-600 mb-8">Comprehensive risk assessment and analysis.</p>
          
          <div className="text-center py-8">
            <p className="text-gray-500">PreVue assessment coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
