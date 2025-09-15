import React, { useState } from 'react';
import { ShieldCheckIcon, PaperAirplaneIcon, CheckCircleIcon } from './icons';

type SendStatus = 'idle' | 'sending' | 'success';

const SecureDeliveryDemo: React.FC = () => {
    const [status, setStatus] = useState<SendStatus>('idle');
    const [recipient, setRecipient] = useState('employee@example.com');
    const [senderName, setSenderName] = useState('HR Department');
    const [subject, setSubject] = useState('Your Payslip for This Month');

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate encryption and email sending
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => setStatus('idle'), 4000); // Reset after a while
        }, 2500);
    };

    const renderContent = () => {
        if (status === 'sending') {
            return (
                <div className="text-center p-8 transition-all duration-300">
                    <svg className="animate-spin h-10 w-10 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <h3 className="mt-4 text-xl font-semibold text-slate-800">Processing Secure Delivery...</h3>
                    <p className="text-slate-600 mt-2">Encrypting PDF and dispatching via secure email gateway.</p>
                </div>
            );
        }

        if (status === 'success') {
            return (
                <div className="text-center p-8 transition-all duration-300">
                    <CheckCircleIcon className="h-12 w-12 text-green-500 mx-auto" />
                    <h3 className="mt-4 text-xl font-semibold text-slate-800">Secure Email Sent!</h3>
                    <p className="text-slate-600 mt-2">The encrypted payslip has been sent to <span className="font-medium text-slate-900">{recipient}</span>.</p>
                </div>
            );
        }

        return (
            <form onSubmit={handleSend} className="space-y-4 transition-all duration-300">
                <div>
                    <label htmlFor="recipient" className="block text-sm font-medium text-slate-700">Recipient Email</label>
                    <input type="email" id="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="senderName" className="block text-sm font-medium text-slate-700">Custom Sender Name</label>
                    <input type="text" id="senderName" value={senderName} onChange={(e) => setSenderName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Email Subject Line</label>
                    <input type="text" id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <button
                    type="submit"
                    className="w-full flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg text-lg"
                >
                    <PaperAirplaneIcon className="h-6 w-6 mr-2" />
                    Send Secure Payslip
                </button>
            </form>
        );
    }
    
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Secure Delivery & Tracking</h2>
                    <p className="max-w-3xl mx-auto mt-4 text-lg text-slate-600">
                        Deliver payslips with confidence using end-to-end encryption. Another powerful <span className="text-indigo-600 font-semibold">Pro feature</span>.
                    </p>
                </div>
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-xl">
                    {/* Left side: Feature explanation */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100">
                                <ShieldCheckIcon className="h-7 w-7 text-indigo-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900">Bank-Grade Security</h3>
                        </div>
                        <p className="text-slate-600">
                            Every payslip is automatically encrypted before being sent. This means only the intended employee can view their sensitive financial data, protecting their privacy and ensuring your company's compliance.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-700">End-to-end encrypted PDF attachments.</span>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-700">Password-protection options for employees.</span>
                            </li>
                             <li className="flex items-start">
                                <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-700">Includes read receipts and delivery tracking.</span>
                            </li>
                        </ul>
                    </div>
                    {/* Right side: Interactive Demo */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 min-h-[350px] flex items-center justify-center">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SecureDeliveryDemo;