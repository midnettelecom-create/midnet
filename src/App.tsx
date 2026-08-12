import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PlansSection from './components/PlansSection';
import WhatsAppSupportSection from './components/WhatsAppSupportSection';
import FeaturesSection from './components/FeaturesSection';
import SubscriberCentralModal from './components/SubscriberCentralModal';
import SecondInvoiceModal from './components/SecondInvoiceModal';
import SpeedTestModal from './components/SpeedTestModal';
import CoverageModal from './components/CoverageModal';
import PlanCalculatorModal from './components/PlanCalculatorModal';
import ContractModal from './components/ContractModal';
import GoogleDriveModal from './components/GoogleDriveModal';
import FloatingWhatsAppWidget from './components/FloatingWhatsAppWidget';
import Footer from './components/Footer';
import { Plan } from './types';

export default function App() {
  // Modal states
  const [isSubscriberCentralOpen, setIsSubscriberCentralOpen] = useState(false);
  const [isSecondInvoiceOpen, setIsSecondInvoiceOpen] = useState(false);
  const [isSpeedTestOpen, setIsSpeedTestOpen] = useState(false);
  const [isCoverageOpen, setIsCoverageOpen] = useState(false);
  const [isPlanCalculatorOpen, setIsPlanCalculatorOpen] = useState(false);
  const [isGoogleDriveOpen, setIsGoogleDriveOpen] = useState(false);
  const [selectedPlanForContract, setSelectedPlanForContract] = useState<Plan | null>(null);

  const handleOpenPlanForContract = (plan: Plan) => {
    setSelectedPlanForContract(plan);
  };

  const handleCloseContractModal = () => {
    setSelectedPlanForContract(null);
  };

  const handleOpenWhatsAppSupportFromHero = () => {
    const el = document.getElementById('suporte-whatsapp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white font-sans antialiased">
      {/* Fixed Navigation Header */}
      <Navbar
        onOpenSubscriberCentral={() => setIsSubscriberCentralOpen(true)}
        onOpenSecondInvoice={() => setIsSecondInvoiceOpen(true)}
        onOpenSpeedTest={() => setIsSpeedTestOpen(true)}
        onOpenCoverage={() => setIsCoverageOpen(true)}
        onOpenGoogleDrive={() => setIsGoogleDriveOpen(true)}
        onOpenWhatsAppModal={() => handleOpenWhatsAppSupportFromHero()}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section with Quick Access Buttons */}
        <HeroSection
          onOpenSubscriberCentral={() => setIsSubscriberCentralOpen(true)}
          onOpenSecondInvoice={() => setIsSecondInvoiceOpen(true)}
          onOpenSpeedTest={() => setIsSpeedTestOpen(true)}
          onOpenCoverage={() => setIsCoverageOpen(true)}
          onOpenPlanCalculator={() => setIsPlanCalculatorOpen(true)}
          onOpenGoogleDrive={() => setIsGoogleDriveOpen(true)}
          onOpenWhatsAppSupport={handleOpenWhatsAppSupportFromHero}
        />

        {/* Plans Section */}
        <PlansSection
          onSelectPlan={handleOpenPlanForContract}
          onOpenPlanCalculator={() => setIsPlanCalculatorOpen(true)}
        />

        {/* WhatsApp Customer Support & Categorized FAQ Area */}
        <WhatsAppSupportSection
          onOpenSecondInvoiceModal={() => setIsSecondInvoiceOpen(true)}
          onOpenSubscriberCentralModal={() => setIsSubscriberCentralOpen(true)}
          onOpenSpeedTestModal={() => setIsSpeedTestOpen(true)}
          onOpenCoverageModal={() => setIsCoverageOpen(true)}
          onOpenGoogleDriveModal={() => setIsGoogleDriveOpen(true)}
        />

        {/* Features & Why Choose Midnet */}
        <FeaturesSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenSubscriberCentral={() => setIsSubscriberCentralOpen(true)}
        onOpenSecondInvoice={() => setIsSecondInvoiceOpen(true)}
        onOpenSpeedTest={() => setIsSpeedTestOpen(true)}
        onOpenCoverage={() => setIsCoverageOpen(true)}
        onOpenGoogleDrive={() => setIsGoogleDriveOpen(true)}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsAppWidget
        onOpenSecondInvoice={() => setIsSecondInvoiceOpen(true)}
        onOpenWhatsAppDepartment={() => handleOpenWhatsAppSupportFromHero()}
      />

      {/* Interactive Modals */}
      <SubscriberCentralModal
        isOpen={isSubscriberCentralOpen}
        onClose={() => setIsSubscriberCentralOpen(false)}
        onOpenGoogleDrive={() => setIsGoogleDriveOpen(true)}
      />

      <SecondInvoiceModal
        isOpen={isSecondInvoiceOpen}
        onClose={() => setIsSecondInvoiceOpen(false)}
        onOpenGoogleDrive={() => setIsGoogleDriveOpen(true)}
      />

      <GoogleDriveModal
        isOpen={isGoogleDriveOpen}
        onClose={() => setIsGoogleDriveOpen(false)}
      />

      <SpeedTestModal
        isOpen={isSpeedTestOpen}
        onClose={() => setIsSpeedTestOpen(false)}
      />

      <CoverageModal
        isOpen={isCoverageOpen}
        onClose={() => setIsCoverageOpen(false)}
      />

      <PlanCalculatorModal
        isOpen={isPlanCalculatorOpen}
        onClose={() => setIsPlanCalculatorOpen(false)}
        onSelectPlan={handleOpenPlanForContract}
      />

      <ContractModal
        plan={selectedPlanForContract}
        isOpen={!!selectedPlanForContract}
        onClose={handleCloseContractModal}
      />
    </div>
  );
}
