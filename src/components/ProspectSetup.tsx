import React, { useState } from 'react';
import { Building, Users, MapPin, Phone, Mail, Calendar, ArrowRight, CheckCircle, Upload, FileText, AlertTriangle, X } from 'lucide-react';

interface ProspectSetupProps {
  onProspectCreated: (prospectData: any) => void;
  onDocsUploaded: () => void;
  onRequestQuote: () => void;
  workflowStep: number;
}

const ProspectSetup: React.FC<ProspectSetupProps> = ({ onProspectCreated, onDocsUploaded, onRequestQuote, workflowStep }) => {
  const [formData, setFormData] = useState({
    companyName: 'Acme Manufacturing Corp',
    industry: 'Manufacturing',
    employeeCount: '450',
    location: 'Chicago, IL',
    contactName: 'Sarah Johnson',
    contactEmail: 'sarah.johnson@acmemanufacturing.com',
    contactPhone: '(312) 555-0123',
    renewalDate: '2024-12-31',
    currentCarrier: 'Liberty Mutual',
    annualPremium: '$156,800',
    website: 'https://www.acmemanufacturing.com',
    ein: '36-1234567',
    // Additional company identification fields
    dunsNumber: '123456789',
    naicsCode: '336111',
    sicCode: '3711',
    stateOfIncorporation: 'Delaware',
    companyType: 'Corporation',
    yearEstablished: '1985',
    annualRevenue: '$45,000,000',
    parentCompany: '',
    subsidiaries: '',
    businessAddress: '123 Industrial Blvd, Chicago, IL 60601',
    mailingAddress: '123 Industrial Blvd, Chicago, IL 60601',
    notes: 'Multi-location manufacturing company with warehouse and production facilities'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prospectCreated, setProspectCreated] = useState(false);
  const [files, setFiles] = useState<Array<{ name: string; type: string; status: 'processing' | 'success' | 'error'; message: string }>>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Auto-create prospect on component mount
  React.useEffect(() => {
    if (!prospectCreated) {
      const prospectData = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        status: 'active'
      };
      onProspectCreated(prospectData);
      setProspectCreated(true);
      
      // Auto-upload some demo files for better demo experience
      const demoFiles = [
        { name: 'Loss_Runs_2024.pdf', type: 'Loss Runs', status: 'success' as const, message: 'Document processed successfully. Data extracted and validated.' },
        { name: 'ACORD_Application.pdf', type: 'ACORD Forms', status: 'success' as const, message: 'Document processed successfully. Data extracted and validated.' },
        { name: 'Safety_Program_Overview.pdf', type: 'Safety Programs', status: 'success' as const, message: 'Document processed successfully. Data extracted and validated.' }
      ];
      setFiles(demoFiles);
    }
  }, [onProspectCreated, prospectCreated, formData]);

  const industries = [
    'Manufacturing',
    'Construction',
    'Healthcare',
    'Retail',
    'Transportation & Logistics',
    'Technology',
    'Food Service',
    'Professional Services',
    'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onProspectCreated({
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        status: 'active'
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const documentTypes = [
    { type: 'Loss Runs', description: '5-year loss history' },
    { type: 'ACORD Forms', description: 'Application forms' },
    { type: 'Supplementals', description: 'Additional questionnaires' },
    { type: 'Mod Sheet', description: 'Experience modification worksheet' },
    { type: 'Payroll Records', description: 'Employee classification data' },
    { type: 'Safety Programs', description: 'Current safety documentation' }
  ];

  const handleFileUpload = (fileList: FileList) => {
    const files = Array.from(fileList);
    const newFiles = files.map(file => ({
      name: file.name,
      type: getDocumentType(file.name),
      status: 'processing' as const,
      message: 'Processing document...'
    }));
    
    setFiles([...files, ...newFiles]);

    // Simulate file processing
    newFiles.forEach((file, index) => {
      setTimeout(() => {
        setFiles(prevFiles => {
          const updatedFiles = [...prevFiles];
          const fileIndex = updatedFiles.findIndex(f => f.name === file.name);
          
          if (Math.random() > 0.1) {
            updatedFiles[fileIndex] = {
              ...file,
              status: 'success',
              message: 'Document processed successfully. Data extracted and validated.'
            };
          } else {
            updatedFiles[fileIndex] = {
              ...file,
              status: 'error',
              message: 'Error: Unable to process document. Please check format.'
            };
          }
          
          return updatedFiles;
        });
      }, 2000 + index * 500);
    });
  };

  const getDocumentType = (fileName: string): string => {
    const name = fileName.toLowerCase();
    if (name.includes('loss') || name.includes('claim')) return 'Loss Runs';
    if (name.includes('acord')) return 'ACORD Forms';
    if (name.includes('mod') || name.includes('experience')) return 'Mod Sheet';
    if (name.includes('payroll')) return 'Payroll Records';
    if (name.includes('safety') || name.includes('program')) return 'Safety Programs';
    return 'Supplementals';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileUpload(files);
    }
  };

  const removeFile = (fileName: string) => {
    setFiles(files.filter(f => f.name !== fileName));
  };

  const canProceed = files.every(f => f.status !== 'processing');

  const isFormValid = formData.companyName && formData.industry;

  return (
    <div className="max-w-4xl mx-auto p-6 pb-24">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Prospect & Upload Documents</h2>
        <p className="text-gray-600">Set up your prospect and upload submission documents to begin analysis</p>
      </div>

      {/* Document Upload Section - At Top */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Upload Submission Documents</h3>
        <p className="text-gray-600 mb-4">
          Upload any available documents for {formData.companyName}. All documents are optional but recommended for better analysis.
        </p>
        
        {/* Document Types - Single Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
          {documentTypes.map((docType, index) => {
            const isUploaded = files.some(f => f.type === docType.type && f.status === 'success');
            return (
              <div key={index} className={`flex flex-col items-center p-2 rounded-lg border text-center ${
                isUploaded ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
              }`}>
                {isUploaded ? (
                  <CheckCircle className="h-4 w-4 text-green-600 mb-1" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-gray-400 mb-1"></div>
                )}
                <p className={`text-xs font-medium ${isUploaded ? 'text-green-900' : 'text-gray-900'}`}>
                  {docType.type}
                </p>
                <p className={`text-xs ${isUploaded ? 'text-green-700' : 'text-gray-600'}`}>
                  {docType.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors mb-4 drag-over ${
            isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
          <p className="text-sm font-medium text-gray-900 mb-1">Drop files here or click to browse</p>
          <p className="text-xs text-gray-600 mb-3">Supports PDF, Excel, CSV, and Word documents</p>
          <input
            type="file"
            multiple
            accept=".pdf,.xlsx,.xls,.csv,.txt,.doc,.docx"
            className="hidden"
            id="file-upload"
            onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
          />
          <label
            htmlFor="file-upload"
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors"
          >
            Select Files
          </label>
        </div>

        {/* Uploaded Files */}
        {files.length > 0 && (
          <div className="space-y-2 mb-4">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center">
                  <FileText className="h-4 w-4 text-gray-400 mr-2" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{file.name}</p>
                    <p className="text-xs text-gray-500">{file.type} • {file.message}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {file.status === 'processing' && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  )}
                  {file.status === 'success' && (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  )}
                  {file.status === 'error' && (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  <button
                    onClick={() => removeFile(file.name)}
                    className="ml-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}


        {/* Continue Button - Fixed at bottom */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div></div>
            <button
              onClick={onDocsUploaded}
              disabled={!canProceed}
              className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Continue to Risk Analysis
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
            <button
              onClick={onRequestQuote}
              className="flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>

      {/* Prospect Setup Form */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Company Information</h3>
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 text-sm">
            ✅ Prospect created successfully! You can edit the information below if needed.
          </p>
          {files.some(f => f.status === 'success') && (
            <p className="text-blue-700 text-sm mt-2">
              📄 Some fields below have been auto-populated from your uploaded documents.
            </p>
          )}
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name *
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter company name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Industry *
              </label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Employee Count
              </label>
              <input
                type="number"
                name="employeeCount"
                value={formData.employeeCount}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Number of employees"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="City, State"
              />
            </div>
          </div>

          {/* Company Identification Fields */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Company Identification</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  EIN (Tax ID)
                  {files.some(f => f.status === 'success') && (
                    <span className="text-blue-600 text-xs ml-1">📄 Auto-extracted</span>
                  )}
                </label>
                <input
                  type="text"
                  name="ein"
                  value={formData.ein}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    files.some(f => f.status === 'success') 
                      ? 'border-blue-300 bg-blue-50' 
                      : 'border-gray-300'
                  }`}
                  placeholder="12-3456789"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  DUNS Number
                </label>
                <input
                  type="text"
                  name="dunsNumber"
                  value={formData.dunsNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="123456789"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  NAICS Code
                </label>
                <input
                  type="text"
                  name="naicsCode"
                  value={formData.naicsCode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="336111"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  SIC Code
                </label>
                <input
                  type="text"
                  name="sicCode"
                  value={formData.sicCode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="3711"
                />
              </div>
            </div>
          </div>

          {/* Company Details */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Company Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Type
                </label>
                <select
                  name="companyType"
                  value={formData.companyType}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select type</option>
                  <option value="Corporation">Corporation</option>
                  <option value="LLC">LLC</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Sole Proprietorship">Sole Proprietorship</option>
                  <option value="Non-Profit">Non-Profit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State of Incorporation
                </label>
                <input
                  type="text"
                  name="stateOfIncorporation"
                  value={formData.stateOfIncorporation}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Delaware"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year Established
                </label>
                <input
                  type="number"
                  name="yearEstablished"
                  value={formData.yearEstablished}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1985"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Annual Revenue
                </label>
                <input
                  type="text"
                  name="annualRevenue"
                  value={formData.annualRevenue}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="$45,000,000"
                />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Address Information</h4>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Business Address
                </label>
                <textarea
                  name="businessAddress"
                  value={formData.businessAddress}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="123 Industrial Blvd, Chicago, IL 60601"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mailing Address
                </label>
                <textarea
                  name="mailingAddress"
                  value={formData.mailingAddress}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="123 Industrial Blvd, Chicago, IL 60601"
                />
              </div>
            </div>
          </div>

          {/* Corporate Structure */}
          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Corporate Structure</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Company
                </label>
                <input
                  type="text"
                  name="parentCompany"
                  value={formData.parentCompany}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Parent company name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subsidiaries
                </label>
                <input
                  type="text"
                  name="subsidiaries"
                  value={formData.subsidiaries}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="List of subsidiaries"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Name
              </label>
              <input
                type="text"
                name="contactName"
                value={formData.contactName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Primary contact name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="contact@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="(555) 123-4567"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Renewal Date
              </label>
              <input
                type="date"
                name="renewalDate"
                value={formData.renewalDate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                  appearance: 'none',
                  // Chrome-specific fixes
                  background: 'white',
                  color: 'inherit'
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Carrier
                {files.some(f => f.status === 'success') && (
                  <span className="text-blue-600 text-xs ml-1">📄 Auto-extracted</span>
                )}
              </label>
              <input
                type="text"
                name="currentCarrier"
                value={formData.currentCarrier}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  files.some(f => f.status === 'success') 
                    ? 'border-blue-300 bg-blue-50' 
                    : 'border-gray-300'
                }`}
                placeholder="Current insurance carrier"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Annual Premium
                {files.some(f => f.status === 'success') && (
                  <span className="text-blue-600 text-xs ml-1">📄 Auto-extracted</span>
                )}
              </label>
              <input
                type="text"
                name="annualPremium"
                value={formData.annualPremium}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  files.some(f => f.status === 'success') 
                    ? 'border-blue-300 bg-blue-50' 
                    : 'border-gray-300'
                }`}
                placeholder="$0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Additional notes about this prospect..."
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating Prospect...
                </>
              ) : (
                <>
                  Update Prospect
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProspectSetup;