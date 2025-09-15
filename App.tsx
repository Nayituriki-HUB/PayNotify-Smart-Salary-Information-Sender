import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import PayslipGeneratorDemo from './components/PayslipGeneratorDemo';
import ProFeatures from './components/ProFeatures';
import BulkUpload from './components/BulkUpload';
import SecureDeliveryDemo from './components/SecureDeliveryDemo';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      <Header />
      <main>
        <Hero />
        <Features />
        <PayslipGeneratorDemo />
        <ProFeatures />
        <BulkUpload />
        <SecureDeliveryDemo />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;