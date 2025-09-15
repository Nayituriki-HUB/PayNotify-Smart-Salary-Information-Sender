import React, { useState, useRef } from 'react';
import { UploadIcon, TableCellsIcon, CheckCircleIcon } from './icons';

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

const BulkUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selectedFile: File | null) => {
    if (selectedFile) {
      setFile(selectedFile);
      setStatus('idle');
    }
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };
  
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleUpload = () => {
    if (!file) return;
    setStatus('uploading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFile(null); // Reset after successful upload
    }, 2000);
  };

  const renderStatus = () => {
    switch (status) {
      case 'uploading':
        return (
          <div className="flex items-center justify-center space-x-2 text-slate-600">
            <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Uploading...</span>
          </div>
        );
      case 'success':
        return (
            <div className="text-center text-green-600">
                <CheckCircleIcon className="h-12 w-12 mx-auto mb-2" />
                <h4 className="font-semibold">Upload Successful!</h4>
                <p className="text-sm">Your payslips are being processed.</p>
            </div>
        );
      default:
        return (
          <div 
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-300 ${isDragOver ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-white hover:border-blue-400'}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
          >
            <UploadIcon className="h-12 w-12 mx-auto text-slate-400 mb-4" />
            <h3 className="text-lg font-semibold text-slate-800">
              Drag & drop your CSV/Excel file here
            </h3>
            <p className="text-slate-500 mt-1">or</p>
            <button
              onClick={triggerFileSelect}
              className="mt-4 px-5 py-2 text-sm font-semibold text-blue-600 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
            >
              Browse Files
            </button>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files ? e.target.files[0] : null)}
              accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            />
          </div>
        );
    }
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Automate Your Payroll with Bulk Upload</h2>
          <p className="max-w-3xl mx-auto mt-4 text-lg text-slate-600">
            A powerful <span className="text-indigo-600 font-semibold">Pro feature</span> that saves you hours. Upload a single file, and we'll handle the secure distribution of individual payslips.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
          {/* Uploader */}
          <div className="lg:pr-8">
            <div className="mb-6">
                {renderStatus()}
            </div>
            {file && status === 'idle' && (
                <div className="space-y-4">
                    <div className="bg-slate-100 p-3 rounded-lg text-center">
                        <p className="text-sm font-medium text-slate-800 truncate">
                            Selected file: <span className="font-bold">{file.name}</span>
                        </p>
                    </div>
                    <button
                        onClick={handleUpload}
                        disabled={!file}
                        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        Upload Payslips
                    </button>
                </div>
            )}
          </div>

          {/* Format Guide */}
          <div className="bg-slate-100 p-6 rounded-lg border border-slate-200">
            <div className="flex items-center space-x-3 mb-4">
                <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-slate-200">
                    <TableCellsIcon className="h-6 w-6 text-slate-600" />
                </div>
                <h4 className="text-lg font-semibold text-slate-900">Required File Format</h4>
            </div>
            <p className="text-slate-600 text-sm mb-4">Ensure your CSV or Excel file has these columns for a successful upload:</p>
            <div className="text-sm font-mono bg-slate-800 text-slate-200 p-4 rounded-md overflow-x-auto">
                <code className="whitespace-pre">
                    employee_id,employee_email,gross_salary,deductions,bonus,net_salary<br/>
                    PN-001,emp1@example.com,5000,500,250,4750<br/>
                    PN-002,emp2@example.com,6000,600,0,5400<br/>
                    ...
                </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BulkUpload;
