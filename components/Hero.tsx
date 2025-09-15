
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-20 pb-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-4">
          Streamline Your Payroll Communication
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-600 mb-8">
          PayNotify helps HR teams, accountants, and managers send salary information to employees securely and on time. Automate payslips, send alerts, and empower your team.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#pricing" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get Started for Free
          </a>
          <a href="#" className="bg-white text-slate-700 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-slate-100 transition-all duration-300 transform hover:scale-105 shadow-lg border border-slate-200">
            Learn More
          </a>
        </div>
        <div className="mt-16">
          <img 
            src="https://picsum.photos/id/1074/1200/600" 
            alt="PayNotify Dashboard Mockup" 
            className="rounded-xl shadow-2xl mx-auto ring-1 ring-slate-200"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
