import React, { useState } from 'react';
import { MessageCircle, X, Wrench, ReceiptText, Sparkles, Headphones, ArrowRight, Globe } from 'lucide-react';
import { MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';

interface FloatingWhatsAppWidgetProps {
  onOpenSecondInvoice: () => void;
  onOpenWhatsAppDepartment: (deptId: string) => void;
}

export default function FloatingWhatsAppWidget({
  onOpenSecondInvoice,
  onOpenWhatsAppDepartment,
}: FloatingWhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Popover Bubble Menu */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="p-4 bg-emerald-500 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 fill-white text-white" />
              </div>
              <div>
                <h4 className="text-sm font-bold font-['Outfit']">
                  Atendimento MIDNET
                </h4>
                <span className="text-[11px] font-medium text-emerald-100 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse mr-1" />
                  Atendimento online • {MIDNET_CONTACTS.domain}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/20 text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Options */}
          <div className="p-3 bg-white space-y-2 text-xs">
            <p className="text-slate-500 text-[11px] px-2 py-1">
              Olá! Como a Midnet Telecom pode te ajudar hoje?
            </p>

            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! Estou no site ${MIDNET_CONTACTS.domain} e gostaria de contratar fibra óptica.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 flex items-center justify-between group transition"
            >
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="font-bold text-slate-900">Quero Contratar Fibra</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
            </a>

            <button
              onClick={() => {
                setIsOpen(false);
                onOpenSecondInvoice();
              }}
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 text-slate-700 flex items-center justify-between group transition cursor-pointer text-left"
            >
              <div className="flex items-center space-x-2">
                <ReceiptText className="w-4 h-4 text-amber-600" />
                <span className="font-bold text-slate-900">2ª Via Rápida / PIX</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition" />
            </button>

            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! Preciso de suporte técnico com a minha conexão (${MIDNET_CONTACTS.domain}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 flex items-center justify-between group transition"
            >
              <div className="flex items-center space-x-2">
                <Wrench className="w-4 h-4 text-blue-600" />
                <span className="font-bold text-slate-900">Suporte Técnico 24h</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
            </a>

            <a
              href={createWhatsAppUrl(`Olá Atendimento MIDNET! Gostaria de falar com um atendente MIDNET via ${MIDNET_CONTACTS.domain}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-slate-700 flex items-center justify-between group transition"
            >
              <div className="flex items-center space-x-2">
                <Headphones className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-slate-900">Falar com Atendimento MIDNET</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
            </a>
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
            <span className="text-[11px] text-slate-500">
              SAC Oficial: <strong className="text-slate-700">{MIDNET_CONTACTS.phoneSAC}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        id="btn-floating-whatsapp-trigger"
        aria-label="Abrir WhatsApp Midnet"
        className="group relative px-4 py-3.5 sm:px-5 sm:py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/30 flex items-center space-x-2.5 hover:scale-105 transition-all duration-200 cursor-pointer border-2 border-white"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline">WhatsApp Suporte</span>
        <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded-full font-black">24h</span>
      </button>
    </div>
  );
}
