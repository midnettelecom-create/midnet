import React from 'react';
import { 
  Wifi, 
  Zap, 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck, 
  FileText, 
  Gauge, 
  MapPin, 
  User, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  Headphones,
  Globe,
  HardDrive
} from 'lucide-react';
import { MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';

interface HeroSectionProps {
  onOpenSubscriberCentral: () => void;
  onOpenSecondInvoice: () => void;
  onOpenSpeedTest: () => void;
  onOpenCoverage: () => void;
  onOpenPlanCalculator: () => void;
  onOpenGoogleDrive?: () => void;
  onOpenWhatsAppSupport: () => void;
}

export default function HeroSection({
  onOpenSubscriberCentral,
  onOpenSecondInvoice,
  onOpenSpeedTest,
  onOpenCoverage,
  onOpenPlanCalculator,
  onOpenGoogleDrive,
  onOpenWhatsAppSupport,
}: HeroSectionProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden bg-white">
      {/* Subtle background glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-blue-100/70 via-indigo-50/50 to-emerald-50/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          {/* Live fiber & domain badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold mb-6 shadow-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
            </span>
            <span>100% Fibra Óptica FTTH</span>
            <span className="text-slate-400">•</span>
            <a 
              href={MIDNET_CONTACTS.websiteUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-900 hover:text-blue-700 underline underline-offset-2 font-mono font-bold"
              title="Acessar www.midnettelecom.com.br"
            >
              {MIDNET_CONTACTS.domain}
            </a>
            <span className="text-slate-400 hidden sm:inline">•</span>
            <span className="text-emerald-700 font-medium hidden sm:inline">Instalação Grátis</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 font-['Outfit'] leading-[1.15] mb-6">
            A Internet Fibra Mais Rápida e Estável da{' '}
            <span className="text-blue-600">
              Midnet Telecom
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto mb-8">
            Ultravelocidade de verdade com <strong>Wi-Fi 6 de alta cobertura</strong>, ping ultrabaixo para jogos, 
            zero travamentos e <strong>suporte humanizado 24h via WhatsApp</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <a
              href="#planos"
              id="hero-cta-plans"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base flex items-center justify-center space-x-2.5 shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <Zap className="w-5 h-5 fill-white" />
              <span>Ver Planos e Preços</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! Estou no site ${MIDNET_CONTACTS.domain} e quero contratar internet fibra óptica.`)}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-cta-whatsapp"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base flex items-center justify-center space-x-2.5 shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Atendimento MIDNET</span>
            </a>

            <button
              onClick={onOpenPlanCalculator}
              id="hero-cta-calculator"
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center space-x-2 transition-all cursor-pointer border border-slate-200"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Qual plano ideal para mim?</span>
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs sm:text-sm text-slate-600 font-medium">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Sem Franquia de Dados</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Roteador Wi-Fi Incluso</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Instalação Expressa</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Suporte 24h WhatsApp</span>
            </div>
          </div>
        </div>

        {/* BOTÕES DE ACESSO RÁPIDO & AUTOATENDIMENTO */}
        <div className="mt-8">
          <div className="text-center mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              Acesso Rápido & Autoatendimento • {MIDNET_CONTACTS.domain}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {/* Card 1: 2ª Via de Boleto & PIX */}
            <div
              onClick={onOpenSecondInvoice}
              id="card-quick-access-invoice"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 group-hover:scale-105 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                  Sem Senha
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors mb-1 font-['Outfit']">
                  2ª Via Boleto/PIX
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                  Consulte sua fatura e copie o código PIX instantâneo apenas com seu CPF.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-amber-700 group-hover:translate-x-1 transition-transform">
                <span>Emitir 2ª Via</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>

            {/* Card 2: Central do Assinante */}
            <div
              onClick={onOpenSubscriberCentral}
              id="card-quick-access-central"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
                  <User className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                  Portal
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1 font-['Outfit']">
                  Central Assinante
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                  Acesse faturas, altere senha do Wi-Fi e faça auto-desbloqueio.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform">
                <span>Entrar no Portal</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>

            {/* Card 3: Google Drive Integration */}
            <div
              onClick={onOpenGoogleDrive}
              id="card-quick-access-drive"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
                  <HardDrive className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                  Google Drive
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1 font-['Outfit']">
                  Documentos & Drive
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                  Salve faturas, comprovantes PIX e contratos na sua nuvem Google.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform">
                <span>Acessar Drive</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>

            {/* Card 4: Teste de Velocidade */}
            <div
              onClick={onOpenSpeedTest}
              id="card-quick-access-speedtest"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-sky-400 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 group-hover:scale-105 transition-transform">
                  <Gauge className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                  Velocímetro
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors mb-1 font-['Outfit']">
                  Speed Test
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                  Meça seu Ping, Jitter, Download e Upload em tempo real.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-sky-700 group-hover:translate-x-1 transition-transform">
                <span>Testar Conexão</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>

            {/* Card 5: Suporte WhatsApp Direto */}
            <div
              onClick={onOpenWhatsAppSupport}
              id="card-quick-access-whatsapp"
              className="group p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5 fill-emerald-600 text-emerald-600" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online 24h
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1 font-['Outfit']">
                  Atendimento MIDNET
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                  Técnico 24h, financeiro e suporte direto com a equipe MIDNET.
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
                <span>Chamar MIDNET</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
