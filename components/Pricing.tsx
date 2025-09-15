
import React from 'react';
import { CheckCircleIcon } from './icons';

const Pricing: React.FC = () => {
  const freeFeatures = [
    'Salary Distribution Alerts',
    'PDF Payslip Generator',
    'Employee History Portal',
    '5 Language Support',
    'Password-Protected Accounts'
  ];

  const proFeatures = [
    'All features from Free plan',
    'Bulk CSV/Excel Upload',
    'Advanced Payslip Customization',
    'Encrypted Delivery & Tracking',
    '20+ Language Support',
    'Analytics & Reporting',
    'Team Access & Permissions',
    '24/7 Priority Support'
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Choose the Plan That's Right for You</h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-slate-600">
            Start for free and scale up as your business grows. Simple, transparent pricing.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8">
          {/* Free Plan */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 w-full lg:w-2/5">
            <h3 className="text-2xl font-bold text-slate-900">Free</h3>
            <p className="text-slate-600 mt-2">For individuals and small teams just getting started.</p>
            <p className="text-5xl font-extrabold text-slate-900 mt-6">$0<span className="text-lg font-medium text-slate-500">/month</span></p>
            <a href="#" className="mt-8 block w-full text-center bg-slate-100 text-slate-800 px-6 py-3 rounded-lg font-semibold hover:bg-slate-200 transition-colors">
              Get Started for Free
            </a>
            <ul className="mt-8 space-y-4">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-600">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro Plan */}
          <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-2xl w-full lg:w-2/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 -mr-12 -mt-12 bg-blue-500 rounded-full w-48 h-48 opacity-50"></div>
             <div className="absolute bottom-0 left-0 -ml-12 -mb-12 bg-blue-500 rounded-full w-40 h-40 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Pro</h3>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold">POPULAR</span>
              </div>
              <p className="mt-2 opacity-90">For growing businesses that need automation and advanced features.</p>
              
              <div className="mt-6 border-t border-white/20 pt-6">
                <div className="mb-4">
                  <p className="text-5xl font-extrabold">$50<span className="text-lg font-medium opacity-80">/month</span></p>
                  <p className="text-sm opacity-80">Billed monthly</p>
                </div>
                <div className="mb-6">
                   <p className="text-3xl font-bold">$500<span className="text-lg font-medium opacity-80"> one-time</span></p>
                   <p className="text-sm opacity-80">Lifetime access</p>
                </div>
              </div>

              <a href="#" className="mt-2 block w-full text-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-md">
                Upgrade to Pro
              </a>
              <ul className="mt-8 space-y-4">
                {proFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-white mr-3 flex-shrink-0" />
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
