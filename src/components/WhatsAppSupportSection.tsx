import React, { useState, useMemo } from 'react';
import { 
  MessageCircle, 
  Wrench, 
  ReceiptText, 
  Sparkles, 
  Truck, 
  Headphones, 
  Clock, 
  Send, 
  CheckCircle2, 
  PhoneCall, 
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  Copy,
  Check,
  Search,
  Zap,
  FileText,
  User,
  Globe,
  LifeBuoy
} from 'lucide-react';
import { SUPPORT_DEPARTMENTS, MIDNET_CONTACTS, FAQ_ITEMS, createWhatsAppUrl } from '../data/telecomData';
import { FaqItem } from '../types';

interface WhatsAppSupportSectionProps {
  onOpenSecondInvoiceModal: () => void;
  onOpenSubscriberCentralModal: () => void;
  onOpenSpeedTestModal?: () => void;
  onOpenCoverageModal?: () => void;
  onOpenGoogleDriveModal?: () => void;
}

export default function WhatsAppSupportSection({
  onOpenSecondInvoiceModal,
  onOpenSubscriberCentralModal,
  onOpenSpeedTestModal,
  onOpenCoverageModal,
  onOpenGoogleDriveModal,
}: WhatsAppSupportSectionProps) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>('tech_support');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerCpfOrPhone, setCustomerCpfOrPhone] = useState<string>('');
  const [customerMessage, setCustomerMessage] = useState<string>('');
  const [copiedNumber, setCopiedNumber] = useState(false);

  // FAQ states
  const [activeFaqCategory, setActiveFaqCategory] = useState<'todos' | 'contratacao' | 'faturamento' | 'suporte_tecnico'>('todos');
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-c1');

  const selectedDepartment = SUPPORT_DEPARTMENTS.find((d) => d.id === selectedDeptId) || SUPPORT_DEPARTMENTS[0];

  const getDepartmentIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      case 'ReceiptText':
        return <ReceiptText className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Truck':
        return <Truck className="w-5 h-5" />;
      case 'Headphones':
        return <Headphones className="w-5 h-5" />;
      default:
        return <MessageCircle className="w-5 h-5" />;
    }
  };

  // Generate structured WhatsApp message
  const generateFormattedMessage = (): string => {
    let msg = `*ATENDIMENTO MIDNET - WHATSAPP OFICIAL*\n`;
    msg += `🌐 *Portal:* ${MIDNET_CONTACTS.domain}\n`;
    msg += `📌 *Departamento:* ${selectedDepartment.title}\n`;
    if (customerName.trim()) {
      msg += `👤 *Nome do Cliente:* ${customerName.trim()}\n`;
    }
    if (customerCpfOrPhone.trim()) {
      msg += `📄 *CPF/Telefone:* ${customerCpfOrPhone.trim()}\n`;
    }
    msg += `\n💬 *Mensagem / Solicitação:*\n`;
    if (customerMessage.trim()) {
      msg += `${customerMessage.trim()}\n`;
    } else {
      msg += `${selectedDepartment.whatsappMessage}\n`;
    }
    msg += `\n_Enviado pelo site oficial https://${MIDNET_CONTACTS.domain}_`;
    return msg;
  };

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(MIDNET_CONTACTS.whatsappFormatted);
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMsg = generateFormattedMessage();
    const url = createWhatsAppUrl(finalMsg);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Filtered FAQs
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = activeFaqCategory === 'todos' || item.category === activeFaqCategory;
      const matchesQuery = 
        faqSearchQuery.trim() === '' ||
        item.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(faqSearchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeFaqCategory, faqSearchQuery]);

  const handleFaqAction = (faq: FaqItem) => {
    if (faq.actionType === 'second_invoice') {
      onOpenSecondInvoiceModal();
    } else if (faq.actionType === 'subscriber_central') {
      onOpenSubscriberCentralModal();
    } else if (faq.actionType === 'speed_test' && onOpenSpeedTestModal) {
      onOpenSpeedTestModal();
    } else if (faq.actionType === 'coverage' && onOpenCoverageModal) {
      onOpenCoverageModal();
    } else {
      const url = createWhatsAppUrl(`Olá Atendimento MIDNET! Gostaria de suporte sobre a dúvida: "${faq.question}"`);
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="suporte-whatsapp" className="py-20 bg-slate-50 border-t border-b border-slate-200 relative overflow-hidden">
      {/* Background subtle accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <LifeBuoy className="w-3.5 h-3.5 text-blue-600" />
            <span>Atendimento MIDNET • Canal Oficial</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-['Outfit'] tracking-tight mb-4">
            Atendimento MIDNET: Rápido, Humanizado e 24 Horas
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Tire dúvidas sobre <strong>contratação</strong>, <strong>faturamento</strong> e <strong>suporte técnico</strong> ou fale diretamente com o <strong>Atendimento MIDNET</strong> no WhatsApp.
          </p>
        </div>

        {/* PROMINENT WHATSAPP HERO BANNER */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl border border-blue-800/80 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="relative z-10 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1" />
              Atendimento MIDNET Online Agora
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-['Outfit'] mb-2">
              Precisa de ajuda imediata com sua conexão ou fatura?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Fale direto com o <strong>Atendimento MIDNET</strong> pelo WhatsApp oficial <strong>{MIDNET_CONTACTS.whatsappFormatted}</strong>. Sem esperas telefônicas, com resposta média em menos de 2 minutos.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
              <span className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                Atendimento 100% MIDNET
              </span>
              <span className="flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                Plantão Técnico 24h
              </span>
              <span className="flex items-center">
                <Globe className="w-3.5 h-3.5 text-blue-400 mr-1" />
                Portal: {MIDNET_CONTACTS.domain}
              </span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
            {/* The PROMINENT Button requested */}
            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! Estou no site ${MIDNET_CONTACTS.domain} e gostaria de suporte.`)}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-falar-suporte-whatsapp-prominent"
              className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base sm:text-lg flex items-center justify-center space-x-3 shadow-2xl shadow-emerald-500/30 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <MessageCircle className="w-6 h-6 fill-slate-950" />
              <span>Falar com Atendimento MIDNET</span>
            </a>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={handleCopyNumber}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-white font-semibold flex items-center justify-center space-x-1.5 transition cursor-pointer border border-white/10"
              >
                {copiedNumber ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Número Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar Número ({MIDNET_CONTACTS.whatsappFormatted})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 1: FAQ - Perguntas Frequentes (Contratação, Faturamento, Suporte Técnico) */}
        <div id="faq" className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              <span>Dúvidas Frequentes</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] mb-2">
              Perguntas Frequentes dos Assinantes
            </h3>
            <p className="text-sm text-slate-600">
              Encontre respostas imediatas organizadas por categoria ou faça uma busca.
            </p>
          </div>

          {/* FAQ Controls: Category Tabs & Search */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              <button
                type="button"
                onClick={() => setActiveFaqCategory('todos')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeFaqCategory === 'todos'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Todas as Dúvidas
              </button>
              <button
                type="button"
                onClick={() => setActiveFaqCategory('contratacao')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeFaqCategory === 'contratacao'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🚀 Contratação & Instalação
              </button>
              <button
                type="button"
                onClick={() => setActiveFaqCategory('faturamento')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeFaqCategory === 'faturamento'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                💳 Faturamento & 2ª Via
              </button>
              <button
                type="button"
                onClick={() => setActiveFaqCategory('suporte_tecnico')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  activeFaqCategory === 'suporte_tecnico'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                🔧 Suporte Técnico
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Buscar dúvida..."
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition"
              />
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="max-w-4xl mx-auto space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-2xl border border-slate-200 p-8">
                <p className="text-slate-500 text-sm mb-4">Nenhuma resposta encontrada para o termo pesquisado.</p>
                <button
                  onClick={() => {
                    setFaqSearchQuery('');
                    setActiveFaqCategory('todos');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100 transition cursor-pointer"
                >
                  Limpar Busca
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = expandedFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'bg-white border-blue-200 shadow-md ring-1 ring-blue-100'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                    }`}
                  >
                    <button
                      onClick={() => setExpandedFaqId(isOpen ? null : faq.id)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`w-2 h-2 rounded-full ${
                          faq.category === 'contratacao' 
                            ? 'bg-emerald-500' 
                            : faq.category === 'faturamento' 
                            ? 'bg-amber-500' 
                            : 'bg-blue-600'
                        }`} />
                        <span className="text-sm sm:text-base font-['Outfit'] leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 hidden sm:inline-block">
                          {faq.categoryLabel}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-blue-600' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        <p className="mb-4">{faq.answer}</p>
                        
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                          <button
                            onClick={() => handleFaqAction(faq)}
                            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition cursor-pointer"
                          >
                            <span>{faq.actionLabel || 'Acessar Serviço'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <a
                            href={createWhatsAppUrl(`Olá Atendimento MIDNET! Gostaria de mais ajuda referente à dúvida: "${faq.question}"`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Tirar essa dúvida com Atendimento MIDNET no WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* SECTION 2: Interactive Department Dispatcher & Quick Message Builder */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] mb-2">
              Escolha o Setor de Atendimento MIDNET
            </h3>
            <p className="text-sm text-slate-600">
              Selecione o assunto abaixo para iniciar uma conversa direta e direcionada com o Atendimento MIDNET.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Department List (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2 px-1">
                1. Selecione o Departamento:
              </span>

              {SUPPORT_DEPARTMENTS.map((dept) => {
                const isSelected = selectedDeptId === dept.id;
                return (
                  <div
                    key={dept.id}
                    id={`dept-${dept.id}`}
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start space-x-3.5 ${
                      isSelected
                        ? 'bg-white border-blue-600 shadow-md ring-2 ring-blue-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {getDepartmentIcon(dept.iconName)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-bold text-slate-900 truncate font-['Outfit']">
                          {dept.title}
                        </h4>
                        {dept.badge && (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
                            {dept.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-1.5">
                        {dept.subtitle}
                      </p>
                      <div className="flex items-center space-x-3 text-[11px] text-slate-400">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1 text-slate-400" />
                          {dept.availableHours}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Interactive WhatsApp Dispatcher Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl relative">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                      2. Preparar Mensagem Direta
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
                      {selectedDepartment.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                    {getDepartmentIcon(selectedDepartment.iconName)}
                  </div>
                </div>

                <form onSubmit={handleSendToWhatsApp} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Customer Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Seu Nome Completo (Opcional):
                      </label>
                      <input
                        type="text"
                        id="input-wa-name"
                        placeholder="Ex: Carlos Eduardo"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                      />
                    </div>

                    {/* CPF or Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        CPF ou Telefone (Opcional):
                      </label>
                      <input
                        type="text"
                        id="input-wa-cpf"
                        placeholder={`Ex: 123.456.789-00 ou ${MIDNET_CONTACTS.whatsappFormatted}`}
                        value={customerCpfOrPhone}
                        onChange={(e) => setCustomerCpfOrPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {/* Custom Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mensagem ou Detalhes da Solicitação:
                    </label>
                    <textarea
                      id="input-wa-message"
                      rows={3}
                      placeholder={selectedDepartment.whatsappMessage}
                      value={customerMessage}
                      onChange={(e) => setCustomerMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition resize-none"
                    />
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Caso deixe em branco, usaremos a mensagem padrão do setor.
                    </span>
                  </div>

                  {/* Message Preview Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5 flex items-center">
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
                      Pré-visualização da mensagem formatada:
                    </span>
                    <div className="text-xs text-slate-700 font-mono bg-white p-3 rounded-lg border border-slate-200 whitespace-pre-line">
                      {generateFormattedMessage()}
                    </div>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    id="btn-submit-whatsapp-dispatcher"
                    className="w-full py-4 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm sm:text-base flex items-center justify-center space-x-2.5 shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>Iniciar Conversa com Atendimento MIDNET</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                {/* Quick direct triggers */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <span>Precisa de autoatendimento sem falar com Atendimento MIDNET?</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={onOpenSecondInvoiceModal}
                      className="text-blue-600 hover:underline font-semibold cursor-pointer"
                    >
                      2ª Via Direta
                    </button>
                    <span>•</span>
                    <button
                      onClick={onOpenSubscriberCentralModal}
                      className="text-blue-600 hover:underline font-semibold cursor-pointer"
                    >
                      Central do Assinante
                    </button>
                    {onOpenGoogleDriveModal && (
                      <>
                        <span>•</span>
                        <button
                          onClick={onOpenGoogleDriveModal}
                          className="text-blue-600 hover:underline font-semibold cursor-pointer"
                        >
                          Google Drive™
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
