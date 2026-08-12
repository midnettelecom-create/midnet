import React, { useState } from 'react';
import { 
  X, 
  Zap, 
  Check, 
  MessageCircle, 
  Send, 
  Calendar, 
  MapPin, 
  User, 
  Phone, 
  ShieldCheck,
  Sparkles,
  Globe
} from 'lucide-react';
import { Plan } from '../types';
import { MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';

interface ContractModalProps {
  plan: Plan | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ContractModal({
  plan,
  isOpen,
  onClose,
}: ContractModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cpf, setCpf] = useState('');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('Amanhã - Período da Manhã');

  if (!isOpen || !plan) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let msg = `*NOVO PEDIDO DE ASSINATURA FIBRA - MIDNET TELECOM*\n`;
    msg += `🌐 *Site Oficial:* ${MIDNET_CONTACTS.domain}\n`;
    msg += `🚀 *Plano Escolhido:* ${plan.name} (${plan.speedLabel})\n`;
    msg += `💵 *Valor:* R$ ${plan.price.toFixed(2).replace('.', ',')}/${plan.billingPeriod}\n`;
    msg += `👤 *Nome:* ${name.trim() || 'Cliente'}\n`;
    msg += `📱 *Telefone/WhatsApp:* ${phone.trim() || 'Não informado'}\n`;
    if (cpf.trim()) msg += `📄 *CPF/CNPJ:* ${cpf.trim()}\n`;
    if (address.trim()) msg += `📍 *Endereço:* ${address.trim()}\n`;
    msg += `📅 *Previsão de Instalação Desejada:* ${preferredDate}\n`;
    msg += `\n_Solicitado via formulário online em ${MIDNET_CONTACTS.domain}_`;

    const url = createWhatsAppUrl(msg);
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  Assinar {plan.name}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {MIDNET_CONTACTS.domain}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Preencha os dados abaixo para agendamento da instalação
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition cursor-pointer border border-slate-200"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[75vh] space-y-4">
          {/* Plan Summary Badge */}
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500 block">Plano Selecionado:</span>
              <span className="text-base font-bold text-slate-900 font-['Outfit']">{plan.name}</span>
              <span className="text-xs text-emerald-700 block font-semibold">✓ Instalação e Wi-Fi Grátis</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500 block">Mensalidade:</span>
              <span className="text-xl font-black text-slate-900 font-['Outfit']">
                R$ {plan.price.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Seu Nome Completo:
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                placeholder="Ex: Maria Clara Fernandes"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Phone / WhatsApp */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              WhatsApp para Contato:
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                placeholder="(00) 90000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
              />
            </div>
          </div>

          {/* CPF */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              CPF ou CNPJ do Titular:
            </label>
            <input
              type="text"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Endereço com Número e Bairro:
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                placeholder="Rua, Número, Bairro e Cidade"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Preferred Installation Time */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Preferência para Instalação:
            </label>
            <select
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition cursor-pointer"
            >
              <option value="Amanhã - Manhã (08h às 12h)">Amanhã - Manhã (08h às 12h)</option>
              <option value="Amanhã - Tarde (13h às 18h)">Amanhã - Tarde (13h às 18h)</option>
              <option value="Próximo Sábado (08h às 14h)">Próximo Sábado (08h às 14h)</option>
              <option value="Urgente - O mais rápido possível">Urgente - O mais rápido possível</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              id="btn-submit-contract-modal"
              className="flex-1 py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md shadow-emerald-500/20 transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Concluir Pedido no WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
