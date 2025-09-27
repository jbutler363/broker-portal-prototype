import React from 'react';
import { Shield, Users, Upload, Target, CheckCircle, Plus } from 'lucide-react';

interface HeaderProps {
  onUploadClick: () => void;
  currentProspect?: any;
  workflowStep?: number;
  onRequestQuote: () => void;
  onNewProspect: () => void;
}

export default function Header({ onUploadClick, currentProspect, workflowStep = 1, onRequestQuote, onNewProspect }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">CompScience Broker Portal</h1>
              <p className="text-sm text-gray-600">Prospecting & Risk Analysis Platform</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onNewProspect}
              className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-white border border-blue-600 rounded-md hover:bg-blue-50 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Prospect
            </button>
            
            <button
              onClick={onRequestQuote}
              disabled={!currentProspect}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Request Quote
            </button>
            
            <button
              onClick={onUploadClick}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Documents
            </button>
            
            <div className="flex items-center text-sm text-gray-500">
              <Users className="h-4 w-4 mr-1" />
              <span>Broker Portal</span>
            </div>
            
            <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">BP</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}