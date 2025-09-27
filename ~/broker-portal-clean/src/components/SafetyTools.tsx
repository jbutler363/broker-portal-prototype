import React from 'react';

interface SafetyToolsProps {
  onRequestQuote: () => void;
}

export default function SafetyTools({ onRequestQuote }: SafetyToolsProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Safety Tools</h1>
          <p className="text-gray-600 mb-8">Safety assessment and compliance tools.</p>
          
          <div className="text-center py-8">
            <p className="text-gray-500">Safety tools coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
