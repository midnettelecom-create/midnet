import React from 'react';
import { 
  Wifi, 
  PhoneCall, 
  MessageCircle, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  Gauge, 
  User, 
  ArrowUp, 
  Globe,
  LifeBuoy,
  HardDrive
} from 'lucide-react';
import { MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';

interface FooterProps {
  onOpenSubscriberCentral: () => void;
  onOpenSecondInvoice: () => void;
  onOpenSpeedTest: () => void;
  onOpenCoverage: () => void;
  onOpenGoogleDrive?: () => void;
}

export default function Footer({
  onOpenSubscriberCentral,
  onOpenSecondInvoice,
  onOpenSpeedTest,
  onOpenCoverage,
  onOpenGoogleDrive,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Wifi className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-black text-white font-['Outfit'] tracking-tight">
                  MIDNET TELECOM
                </span>
                <span className="text-[10px] block uppercase font-bold text-blue-400 tracking-wider">
                  {MIDNET_CONTACTS.domain}
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Provedor de internet 100% fibra óptica com ultraestabilidade, Wi-Fi 6 de alta cobertura, 
              suporte humanizado 24h via WhatsApp e as melhores soluções residenciais e corporativas.
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-blue-400" />
                <span>Site Oficial: <a href={MIDNET_CONTACTS.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-300 underline font-mono font-bold" title="Acessar www.midnettelecom.com.br">{MIDNET_CONTACTS.domain}</a></span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Atendimento MIDNET: <strong className="text-white">{MIDNET_CONTACTS.whatsappFormatted}</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <PhoneCall className="w-4 h-4 text-sky-400" />
                <span>SAC Gratuito: <strong className="text-white">{MIDNET_CONTACTS.phoneSAC}</strong></span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>E-mail: <strong className="text-white">{MIDNET_CONTACTS.email}</strong></span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{MIDNET_CONTACTS.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Access Buttons */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Autoatendimento
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={onOpenSecondInvoice}
                  className="hover:text-amber-300 transition text-left flex items-center space-x-1.5 cursor-pointer text-amber-400 font-semibold"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>2ª Via de Boleto / PIX</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSubscriberCentral}
                  className="hover:text-sky-300 transition text-left flex items-center space-x-1.5 cursor-pointer text-sky-400 font-semibold"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Central do Assinante</span>
                </button>
              </li>
              {onOpenGoogleDrive && (
                <li>
                  <button
                    onClick={onOpenGoogleDrive}
                    className="hover:text-blue-300 transition text-left flex items-center space-x-1.5 cursor-pointer text-blue-400 font-semibold"
                  >
                    <HardDrive className="w-3.5 h-3.5" />
                    <span>Google Drive™ Documentos</span>
                  </button>
                </li>
              )}
              <li>
                <button
                  onClick={onOpenSpeedTest}
                  className="hover:text-white transition text-left flex items-center space-x-1.5 cursor-pointer"
                >
                  <Gauge className="w-3.5 h-3.5 text-blue-400" />
                  <span>Teste de Velocidade</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCoverage}
                  className="hover:text-white transition text-left flex items-center space-x-1.5 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Consultar Cobertura</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Support & Contacts */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Atendimento MIDNET
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={createWhatsAppUrl(`Olá Atendimento MIDNET (${MIDNET_CONTACTS.domain})! Preciso de Suporte Técnico.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition flex items-center space-x-1.5 text-emerald-400 font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Suporte Técnico 24h</span>
                </a>
              </li>
              <li>
                <a
                  href={createWhatsAppUrl(`Olá Atendimento MIDNET (${MIDNET_CONTACTS.domain})! Gostaria de falar com o setor Financeiro.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center space-x-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Setor Financeiro & Boletos</span>
                </a>
              </li>
              <li>
                <a
                  href={createWhatsAppUrl(`Olá Atendimento MIDNET (${MIDNET_CONTACTS.domain})! Gostaria de consultar planos de fibra óptica.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center space-x-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Vendas & Novas Contratações</span>
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-white transition flex items-center space-x-1.5"
                >
                  <LifeBuoy className="w-3.5 h-3.5 text-blue-400" />
                  <span>Perguntas Frequentes (FAQ)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Plans links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Outfit']">
              Planos de Internet
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#planos" className="hover:text-white transition block">
                  Fibra 350 MEGA Residencial
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-white transition block">
                  Fibra 500 MEGA Wi-Fi 6 (Mais Escolhido)
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-white transition block">
                  Fibra 700 MEGA Ultra
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-white transition block">
                  Fibra 1 GIGA Gamer & Streamer
                </a>
              </li>
              <li>
                <a href="#planos" className="hover:text-white transition block">
                  Planos Corporativos Dedicados
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            <p>
              © {new Date().getFullYear()} {MIDNET_CONTACTS.name} • CNPJ: {MIDNET_CONTACTS.cnpj} • {MIDNET_CONTACTS.anatelLicense}
            </p>
            <p className="mt-0.5">
              Acesse sempre pelo link oficial: <a href={MIDNET_CONTACTS.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline font-mono font-bold">{MIDNET_CONTACTS.domain}</a>
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer flex items-center space-x-1"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Voltar ao topo</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
