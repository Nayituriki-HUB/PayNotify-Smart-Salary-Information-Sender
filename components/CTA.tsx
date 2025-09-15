
import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-6 py-20">
        <div className="bg-slate-800 rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-80"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Ready to Simplify Your Payroll Process?
            </h2>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-blue-100">
              Join thousands of businesses streamlining their salary communications. Get started with PayNotify today—it's free!
            </p>
            <div className="mt-8">
              <a href="#pricing" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Start Your Free Trial
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
