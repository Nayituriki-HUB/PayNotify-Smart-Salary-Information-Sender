
import React from 'react';
import { BellIcon, DocumentTextIcon, UserGroupIcon, GlobeAltIcon, LockClosedIcon, CheckCircleIcon } from './icons';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
};

const Features: React.FC = () => {
  const coreFeatures = [
    {
      icon: <BellIcon className="h-6 w-6 text-blue-600" />,
      title: 'Salary Distribution Alerts',
      description: 'Notify employees via push notification and email the moment their salaries are processed.',
    },
    {
      icon: <DocumentTextIcon className="h-6 w-6 text-blue-600" />,
      title: 'Payslip Generator',
      description: 'Manually upload salary details (amount, deductions, bonuses) to auto-generate professional PDF payslips.',
    },
    {
      icon: <UserGroupIcon className="h-6 w-6 text-blue-600" />,
      title: 'Employee Portal',
      description: 'A dedicated space for employees to log in, view their complete salary history, and download past payslips.',
    },
    {
      icon: <GlobeAltIcon className="h-6 w-6 text-blue-600" />,
      title: 'Multi-language Support',
      description: 'Communicate clearly with a diverse workforce. Payslip messages available in English, Spanish, French, Arabic, and Mandarin.',
    },
    {
      icon: <LockClosedIcon className="h-6 w-6 text-blue-600" />,
      title: 'Basic Security',
      description: 'Your data is safe with us. Features password-protected accounts and encrypted storage for all employee data.',
    },
    {
      icon: <CheckCircleIcon className="h-6 w-6 text-blue-600" />,
      title: 'Always Free',
      description: 'All core features are available for free, forever. Perfect for small businesses and startups.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">Core Features for Every Business</h2>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-slate-600">
            Everything you need to manage payroll communication effectively, at no cost.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreFeatures.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
