import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Users, 
  Tv, 
  Gamepad2, 
  Briefcase, 
  ArrowRight, 
  Check, 
  Zap, 
  MessageCircle,
  Globe
} from 'lucide-react';
import { PLANS_DATA, MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';
import { Plan } from '../types';

interface PlanCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (plan: Plan) => void;
}

export default function PlanCalculatorModal({
  isOpen,
  onClose,
  onSelectPlan,
}: PlanCalculatorModalProps) {
  const [peopleCount, setPeopleCount] = useState<number>(2);
  const [usageTypes, setUsageTypes] = useState<string[]>(['streaming']);
  const [isGamer, setIsGamer] = useState<boolean>(false);
  const [isHomeOffice, setIsHomeOffice] = useState<boolean>(true);

  if (!isOpen) return null;

  const toggleUsage = (type: string) => {
    if (usageTypes.includes(type)) {
      setUsageTypes(usageTypes.filter((t) => t !== type));
    } else {
      setUsageTypes([...usageTypes, type]);
    }
  };

  // Recommendation logic
  let recommendedPlanId = 'plan-500';
  if (isGamer) {
    recommendedPlanId = 'plan-gamer-600';
  } else if (peopleCount >= 5 || (isHomeOffice && usageTypes.includes('4k'))) {
    recommendedPlanId = 'plan-700';
  } else if (peopleCount === 1 && !isHomeOffice) {
    recommendedPlanId = 'plan-300';
  } else if (peopleCount >= 6) {
    recommendedPlanId = 'plan-1000';
  }

  const recommendedPlan = PLANS_DATA.find((p) => p.id === recommendedPlanId) || PLANS_DATA[1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  Simulador de Plano Ideal Midnet
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                  {MIDNET_CONTACTS.domain}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Descubra qual velocidade atende perfeitamente sua rotina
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

        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[75vh] space-y-6">
          {/* Question 1: People Count */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              1. Quantas pessoas ou aparelhos se conectam na sua casa?
            </label>
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { label: '1 a 2', count: 1, desc: 'Básico' },
                { label: '3 a 4', count: 3, desc: 'Médio' },
                { label: '5 a 6', count: 5, desc: 'Alto' },
                { label: '7+', count: 7, desc: 'Ultra' },
              ].map((item) => (
                <button
                  type="button"
                  key={item.count}
                  onClick={() => setPeopleCount(item.count)}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    peopleCount === item.count
                      ? 'bg-blue-50 border-blue-600 text-blue-900 ring-2 ring-blue-500/20'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-base font-bold font-['Outfit'] block">{item.label}</span>
                  <span className="text-[10px] text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Question 2: Usage Profile */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              2. Quais são os principais usos da internet na residência?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => toggleUsage('streaming')}
                className={`p-3 rounded-2xl border text-left flex items-center space-x-3 transition cursor-pointer ${
                  usageTypes.includes('streaming')
                    ? 'bg-blue-50 border-blue-600 text-blue-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <Tv className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold block">Filmes e Séries em 4K</span>
                  <span className="text-[10px] text-slate-500">Netflix, Prime Video, YouTube</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsHomeOffice(!isHomeOffice)}
                className={`p-3 rounded-2xl border text-left flex items-center space-x-3 transition cursor-pointer ${
                  isHomeOffice
                    ? 'bg-blue-50 border-blue-600 text-blue-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <Briefcase className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold block">Home Office / Videochamadas</span>
                  <span className="text-[10px] text-slate-500">Zoom, Teams, envio de arquivos pesados</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsGamer(!isGamer)}
                className={`p-3 rounded-2xl border text-left flex items-center space-x-3 transition cursor-pointer sm:col-span-2 ${
                  isGamer
                    ? 'bg-purple-50 border-purple-600 text-purple-900 ring-1 ring-purple-500/30'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <Gamepad2 className="w-5 h-5 text-purple-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold block">Jogos Online & Streams (Ping Baixo)</span>
                  <span className="text-[10px] text-slate-500">Valorant, CS2, Fortnite, PS5, Xbox, Twitch</span>
                </div>
              </button>
            </div>
          </div>

          {/* Recommended Plan Result Card */}
          <div className="p-5 rounded-3xl bg-blue-50/60 border-2 border-blue-600 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-blue-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Plano Mais Recomendado Para Seu Perfil
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-bold">
                {recommendedPlan.tag || 'Ideal'}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="text-2xl font-black text-slate-900 font-['Outfit']">
                  {recommendedPlan.name} ({recommendedPlan.speedLabel})
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  {recommendedPlan.description}
                </p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-black text-slate-900 font-['Outfit'] block">
                  R$ {recommendedPlan.price.toFixed(2).replace('.', ',')}
                  <span className="text-xs text-slate-500 font-normal">/mês</span>
                </span>
                <span className="text-[11px] text-emerald-700 font-semibold block">
                  ✓ Instalação Grátis
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={createWhatsAppUrl(`Olá Midnet Telecom (${MIDNET_CONTACTS.domain})! Fiz a simulação no site e o plano recomendado para minha casa foi o *${recommendedPlan.name}* (${recommendedPlan.speedLabel}) por R$ ${recommendedPlan.price.toFixed(2)}/mês. Gostaria de contratar!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 transition cursor-pointer shadow-md shadow-emerald-500/20"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Contratar no WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  onClose();
                  onSelectPlan(recommendedPlan);
                }}
                className="py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer shadow-sm"
              >
                <span>Preencher Cadastro Online</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
