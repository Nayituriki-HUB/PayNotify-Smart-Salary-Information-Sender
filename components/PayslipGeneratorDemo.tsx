import React, { useState, useMemo } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DocumentTextIcon } from './icons';

const PayslipGeneratorDemo: React.FC = () => {
  const [employeeName, setEmployeeName] = useState('Jane Doe');
  const [grossSalary, setGrossSalary] = useState(5000);
  const [deductions, setDeductions] = useState(500);
  const [bonus, setBonus] = useState(250);

  const netSalary = useMemo(() => {
    return grossSalary + bonus - deductions;
  }, [grossSalary, bonus, deductions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleGeneratePdf = () => {
    const doc = new jsPDF();
    const today = new Date();
    const period = `${today.toLocaleString('default', { month: 'long' })} ${today.getFullYear()}`;
    const generationDate = today.toLocaleDateString('en-US');
    const pageHeight = doc.internal.pageSize.getHeight();

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('PayNotify', 14, 22);
    
    doc.setFontSize(14);
    doc.text('Payslip', 196, 22, { align: 'right' });
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated on: ${generationDate}`, 196, 27, { align: 'right' });

    doc.setDrawColor(200);
    doc.line(14, 32, 196, 32);

    // Employee Details
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('Employee Name:', 14, 45);
    doc.setFont('helvetica', 'bold');
    doc.text(employeeName, 55, 45);
    
    doc.setFont('helvetica', 'normal');
    doc.text('Pay Period:', 14, 51);
    doc.setFont('helvetica', 'bold');
    doc.text(period, 55, 51);

    // Earnings Table
    autoTable(doc, {
      startY: 61,
      head: [['Earnings', 'Amount']],
      body: [
        ['Gross Salary', formatCurrency(grossSalary)],
        ['Bonus', formatCurrency(bonus)],
      ],
      theme: 'striped',
      headStyles: { fillColor: [22, 163, 74] },
    });

    // Deductions Table
    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 10,
      head: [['Deductions', 'Amount']],
      body: [
          ['Taxes & Others', formatCurrency(deductions)],
      ],
      theme: 'striped',
      headStyles: { fillColor: [220, 38, 38] },
    });
    
    // Net Salary Section
    let finalY = (doc as any).lastAutoTable.finalY;
    
    finalY += 10;
    doc.setDrawColor(200);
    doc.setLineDash([1, 1], 0);
    doc.line(14, finalY, 196, finalY);
    doc.setLineDash([], 0);

    finalY += 10;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Net Salary:', 14, finalY);
    doc.text(formatCurrency(netSalary), 196, finalY, { align: 'right' });

    // Footer
    const footerY = pageHeight - 15;
    doc.setDrawColor(200);
    doc.line(14, footerY - 5, 196, footerY - 5);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(150);
    doc.text(
      `© ${today.getFullYear()} PayNotify. This is a computer-generated document.`,
      doc.internal.pageSize.getWidth() / 2,
      footerY,
      { align: 'center' }
    );

    doc.save(`Payslip_Sample_${employeeName.replace(' ', '_')}.pdf`);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Generate a Sample Payslip Instantly</h2>
          <p className="max-w-3xl mx-auto mt-4 text-lg text-slate-600">
            Experience the power of our payslip generator. Adjust the values below to see a live preview and download a professional PDF.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form Controls */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Payslip Details</h3>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="employeeName" className="block text-sm font-medium text-slate-700">Employee Name</label>
                <input type="text" id="employeeName" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              </div>
              <div>
                <label htmlFor="grossSalary" className="block text-sm font-medium text-slate-700">Gross Salary ($)</label>
                <input type="number" id="grossSalary" value={grossSalary} onChange={(e) => setGrossSalary(Number(e.target.value))} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              </div>
              <div>
                <label htmlFor="bonus" className="block text-sm font-medium text-slate-700">Bonus ($)</label>
                <input type="number" id="bonus" value={bonus} onChange={(e) => setBonus(Number(e.target.value))} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              </div>
              <div>
                <label htmlFor="deductions" className="block text-sm font-medium text-slate-700">Deductions ($)</label>
                <input type="number" id="deductions" value={deductions} onChange={(e) => setDeductions(Number(e.target.value))} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
              </div>
            </div>

            <button
              onClick={handleGeneratePdf}
              className="mt-8 w-full flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg text-lg"
            >
              <DocumentTextIcon className="h-6 w-6 mr-2" />
              Generate & Download PDF
            </button>
          </div>

          {/* Live Preview */}
          <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                <h3 className="text-xl font-bold text-slate-900">PayNotify</h3>
                <span className="text-lg font-semibold text-slate-600">Payslip</span>
            </div>
            <div className="mt-4 space-y-1 text-slate-700">
                <p><span className="font-semibold">Employee:</span> {employeeName}</p>
                <p><span className="font-semibold">Pay Period:</span> {new Date().toLocaleString('default', { month: 'long' })} {new Date().getFullYear()}</p>
            </div>
            <div className="mt-6">
                <h4 className="font-bold text-slate-800 mb-2">Earnings</h4>
                <div className="flow-root rounded-md bg-green-50 p-3">
                    <div className="flex justify-between py-1 text-green-800">
                        <span>Gross Salary</span>
                        <span className="font-mono">{formatCurrency(grossSalary)}</span>
                    </div>
                    <div className="flex justify-between py-1 text-green-800">
                        <span>Bonus</span>
                        <span className="font-mono">{formatCurrency(bonus)}</span>
                    </div>
                </div>
            </div>
             <div className="mt-4">
                <h4 className="font-bold text-slate-800 mb-2">Deductions</h4>
                <div className="flow-root rounded-md bg-red-50 p-3">
                    <div className="flex justify-between py-1 text-red-800">
                        <span>Taxes & Others</span>
                        <span className="font-mono">{formatCurrency(deductions)}</span>
                    </div>
                </div>
            </div>
            <div className="mt-6 pt-4 border-t-2 border-dashed border-slate-300">
                <div className="flex justify-between items-center text-xl font-bold text-slate-900">
                    <span>Net Salary</span>
                    <span className="font-mono">{formatCurrency(netSalary)}</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PayslipGeneratorDemo;