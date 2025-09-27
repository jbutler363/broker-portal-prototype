import React, { useState } from 'react';
import RiskNavigator from './components/RiskNavigator';

export default function App() {
  const handleRequestQuote = () => {
    console.log('Request Quote clicked');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <RiskNavigator onRequestQuote={handleRequestQuote} />
    </div>
  );
}
