import React, { useState, useEffect } from 'react';
import { 
  Wifi, 
  MessageCircle, 
  User, 
  FileText, 
  Gauge, 
  MapPin, 
  Menu, 
  X, 
  PhoneCall, 
  ShieldCheck, 
  Headphones,
  Zap,
  Globe,
  HelpCircle,
  HardDrive
} from 'lucide-react';
import { MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';

interface NavbarProps {
  onOpenSubscriberCentral: () => void;
  onOpenSecondInvoice: () => void;
  onOpenSpeedTest: () => void;
  onOpenCoverage: () => void;
  onOpenGoogleDrive?: () => void;
  onOpenWhatsAppModal?: (departmentId?: string) => void;
  onSelectPlanTab?: (category: 'residencial' | 'gamer' | 'empresarial') => void;
}

export default function Navbar({
  onOpenSubscriberCentral,
  onOpenSecondInvoice,
  onOpenSpeedTest,
  onOpenCoverage,
  onOpenGoogleDrive,
  onOpenWhatsAppModal,
  onSelectPlanTab,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top micro bar with domain & quick actions */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1.5" />
              100% Fibra Óptica Ativa
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <a 
              href={MIDNET_CONTACTS.websiteUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center text-slate-300 hover:text-white transition font-mono"
              title="Acessar site www.midnettelecom.com.br"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400 mr-1.5" />
              {MIDNET_CONTACTS.domain}
            </a>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:flex items-center text-slate-400">
              <PhoneCall className="w-3.5 h-3.5 text-slate-400 mr-1" />
              SAC: {MIDNET_CONTACTS.phoneSAC}
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            {onOpenGoogleDrive && (
              <button
                onClick={onOpenGoogleDrive}
                className="text-blue-300 hover:text-blue-200 font-semibold flex items-center transition cursor-pointer"
                title="Google Drive Documentos e Backups"
              >
                <HardDrive className="w-3.5 h-3.5 mr-1 text-blue-400" />
                Google Drive™
              </button>
            )}
            <span className="text-slate-700">|</span>
            <button
              onClick={() => onOpenSecondInvoice()}
              className="text-amber-300 hover:text-amber-200 font-semibold flex items-center transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 mr-1" />
              2ª Via (PIX/Boleto)
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={() => onOpenSpeedTest()}
              className="text-sky-300 hover:text-sky-200 flex items-center transition cursor-pointer"
            >
              <Gauge className="w-3.5 h-3.5 mr-1" />
              Teste de Velocidade
            </button>
            <span className="hidden lg:inline-block text-slate-700">|</span>
            <span className="hidden lg:inline-block text-emerald-400 font-medium">
              Suporte WhatsApp 24h
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 border-b border-slate-200 shadow-md backdrop-blur-md py-3'
            : 'bg-white/90 border-b border-slate-100 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <a href={MIDNET_CONTACTS.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 group" title="Site Oficial Midnet Telecom (www.midnettelecom.com.br)">
            <div className="w-10 h-10 rounded-xl bg-blue-600 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200 flex items-center justify-center text-white">
              <Wifi className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 font-['Outfit']">
                  MIDNET
                </span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 tracking-wider">
                  TELECOM
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 -mt-0.5">
                {MIDNET_CONTACTS.domain}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-slate-700">
            <a
              href="#planos"
              className="hover:text-blue-600 transition-colors flex items-center py-1"
            >
              Planos de Fibra
            </a>
            <button
              onClick={() => onOpenCoverage()}
              className="hover:text-blue-600 transition-colors flex items-center py-1 cursor-pointer"
            >
              <MapPin className="w-4 h-4 mr-1 text-blue-600" />
              Cobertura
            </button>
            <a
              href="#diferenciais"
              className="hover:text-blue-600 transition-colors flex items-center py-1"
            >
              Diferenciais
            </a>
            {onOpenGoogleDrive && (
              <button
                onClick={onOpenGoogleDrive}
                className="hover:text-blue-600 transition-colors flex items-center py-1 cursor-pointer text-slate-700"
              >
                <HardDrive className="w-4 h-4 mr-1 text-blue-600" />
                Google Drive
              </button>
            )}
            <a
              href="#suporte-whatsapp"
              className="hover:text-blue-600 transition-colors flex items-center py-1"
            >
              <Headphones className="w-4 h-4 mr-1 text-emerald-600" />
              Suporte WhatsApp
            </a>
            <a
              href="#faq"
              className="hover:text-blue-600 transition-colors flex items-center py-1"
            >
              <HelpCircle className="w-4 h-4 mr-1 text-blue-600" />
              FAQ
            </a>
          </div>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Subscriber Central Button */}
            <button
              onClick={onOpenSubscriberCentral}
              id="btn-nav-subscriber-central"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer shadow-2xs"
            >
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Central do Assinante</span>
            </button>

            {/* Direct WhatsApp Button */}
            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! Estou acessando via ${MIDNET_CONTACTS.domain} e gostaria de suporte.`)}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-nav-whatsapp-main"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center space-x-2 transition-all shadow-md shadow-emerald-500/20 hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp MIDNET</span>
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! (${MIDNET_CONTACTS.domain})`)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-emerald-500 text-white"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2 font-medium text-slate-800 text-sm">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-900 text-xs font-bold flex items-center justify-between mb-1">
              <span className="flex items-center">
                <Globe className="w-3.5 h-3.5 text-blue-600 mr-1.5" />
                {MIDNET_CONTACTS.domain}
              </span>
              <span className="text-emerald-600">Online</span>
            </div>

            <a
              href="#planos"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Planos de Fibra Óptica</span>
              <Zap className="w-4 h-4 text-blue-600" />
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCoverage();
              }}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between text-left cursor-pointer"
            >
              <span>Consultar Cobertura por CEP</span>
              <MapPin className="w-4 h-4 text-blue-600" />
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSecondInvoice();
              }}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between text-left text-amber-700 font-semibold cursor-pointer"
            >
              <span>2ª Via Rápida de Boleto / PIX</span>
              <FileText className="w-4 h-4 text-amber-600" />
            </button>
            {onOpenGoogleDrive && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGoogleDrive();
                }}
                className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between text-left text-blue-700 font-semibold cursor-pointer"
              >
                <span>Google Drive™ (Documentos & Backup)</span>
                <HardDrive className="w-4 h-4 text-blue-600" />
              </button>
            )}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSpeedTest();
              }}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between text-left text-sky-700 cursor-pointer"
            >
              <span>Teste de Velocidade</span>
              <Gauge className="w-4 h-4 text-sky-600" />
            </button>
            <a
              href="#suporte-whatsapp"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between text-emerald-700 font-bold"
            >
              <span>Área de Suporte WhatsApp</span>
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-slate-100 flex items-center justify-between text-slate-700"
            >
              <span>Perguntas Frequentes (FAQ)</span>
              <HelpCircle className="w-4 h-4 text-slate-400" />
            </a>

            <div className="pt-3 border-t border-slate-200 flex flex-col space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSubscriberCentral();
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer"
              >
                <User className="w-4 h-4 text-blue-400" />
                <span>Entrar na Central do Assinante</span>
              </button>

              <a
                href={createWhatsAppUrl(`Olá Atendimento MIDNET! Estou no site ${MIDNET_CONTACTS.domain} e quero atendimento.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-500 text-white font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chamar Atendimento MIDNET ({MIDNET_CONTACTS.whatsappFormatted})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
