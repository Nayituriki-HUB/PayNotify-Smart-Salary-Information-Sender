
import React from 'react';
import { UploadIcon, AdjustmentsIcon, ShieldCheckIcon, TranslateIcon, ChartBarIcon, UsersIcon, LifebuoyIcon } from './icons';

interface ProFeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ProFeatureItem: React.FC<ProFeatureItemProps> = ({ icon, title, description }) => {
  return (
    <li className="flex items-start space-x-4">
      <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-semibold text-slate-900">{title}</h4>
        <p className="text-slate-600 mt-1">{description}</p>
      </div>
    </li>
  );
};

const ProFeatures: React.FC = () => {
  const proFeaturesList = [
    { icon: <UploadIcon className="h-6 w-6 text-indigo-600" />, title: 'Bulk Upload & Automation', description: 'Import payroll data via CSV or Excel and send salary info to all employees in one click.' },
    { icon: <AdjustmentsIcon className="h-6 w-6 text-indigo-600" />, title: 'Advanced Payslip Customization', description: 'Add your company logo, detailed tax info, benefits breakdown, and multi-currency support.' },
    { icon: <ShieldCheckIcon className="h-6 w-6 text-indigo-600" />, title: 'Secure Delivery & Tracking', description: 'Send payslips via encrypted email or a secure in-app inbox with read receipts.' },
    { icon: <TranslateIcon className="h-6 w-6 text-indigo-600" />, title: 'Multi-language Expansion', description: 'Payslips are auto-translated into 20+ global languages to support your international team.' },
    { icon: <ChartBarIcon className="h-6 w-6 text-indigo-600" />, title: 'Analytics & Reports', description: 'Gain insights with monthly salary distribution reports and analyze payroll trends over time.' },
    { icon: <UsersIcon className="h-6 w-6 text-indigo-600" />, title: 'Team Access & Permissions', description: 'Provide role-based access for HR staff, managers, and accountants to collaborate securely.' },
    { icon: <LifebuoyIcon className="h-6 w-6 text-indigo-600" />, title: 'Priority Support', description: 'Get 24/7 help from our team of dedicated payroll experts.' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="lg:pr-8">
            <span className="text-indigo-600 font-semibold">PAYNOTIFY PRO</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2">
              Supercharge Your Payroll Workflow
            </h2>
            <p className="text-lg text-slate-600 mt-6">
              Upgrade to Pro to unlock powerful automation, customization, and analytics tools designed for growing businesses that need more control and efficiency.
            </p>
            <a href="#pricing" className="mt-8 inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-colors shadow-lg">
              Explore Pro Plan
            </a>
          </div>
          <div>
            <ul className="space-y-8">
              {proFeaturesList.map((feature, index) => (
                <ProFeatureItem key={index} {...feature} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProFeatures;
