import React, { useState } from 'react';
import { 
  Check, 
  Zap, 
  MessageCircle, 
  Wifi, 
  Tv, 
  ShieldCheck, 
  Film, 
  Music, 
  Gamepad2, 
  Sparkles, 
  ArrowRight,
  Info,
  Layers,
  Building2,
  Home
} from 'lucide-react';
import { Plan } from '../types';
import { PLANS_DATA, createWhatsAppUrl, MIDNET_CONTACTS } from '../data/telecomData';

interface PlansSectionProps {
  onSelectPlan: (plan: Plan) => void;
  onOpenPlanCalculator: () => void;
  activeCategory?: 'residencial' | 'gamer' | 'empresarial';
}

export default function PlansSection({
  onSelectPlan,
  onOpenPlanCalculator,
  activeCategory: initialCategory = 'residencial',
}: PlansSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'residencial' | 'gamer' | 'empresarial'>(initialCategory);

  const filteredPlans = PLANS_DATA.filter((p) => p.category === activeCategory);

  const getPerkIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tv':
        return <Tv className="w-3.5 h-3.5 text-blue-600" />;
      case 'Film':
        return <Film className="w-3.5 h-3.5 text-blue-600" />;
      case 'Music':
        return <Music className="w-3.5 h-3.5 text-blue-600" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-3.5 h-3.5 text-purple-600" />;
      case 'Wifi':
        return <Wifi className="w-3.5 h-3.5 text-blue-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />;
      default:
        return <Zap className="w-3.5 h-3.5 text-blue-600" />;
    }
  };

  return (
    <section id="planos" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-blue-600" />
            <span>Planos Oficiais 100% Fibra Óptica</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-['Outfit'] tracking-tight mb-4">
            Escolha a Velocidade Ideal para a Sua Casa ou Empresa
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Wi-Fi 6 de alta performance incluso em comodato, instalação gratuita e suporte 24h via WhatsApp.
          </p>

          {/* Category Tabs */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveCategory('residencial')}
              id="tab-plan-residencial"
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === 'residencial'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Para Sua Casa</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                activeCategory === 'residencial' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>Residencial</span>
            </button>

            <button
              onClick={() => setActiveCategory('gamer')}
              id="tab-plan-gamer"
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === 'gamer'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Gamer & Streamer</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                activeCategory === 'gamer' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>Ping Baixo</span>
            </button>

            <button
              onClick={() => setActiveCategory('empresarial')}
              id="tab-plan-empresarial"
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === 'empresarial'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Empresas & Links</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                activeCategory === 'empresarial' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>SLA 4h</span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filteredPlans.map((plan) => {
            const isPopular = plan.isPopular;
            const whatsappMessage = `Olá Midnet Telecom (${MIDNET_CONTACTS.domain})! Gostaria de assinar o plano *${plan.name}* (${plan.speedLabel}) por *R$ ${plan.price.toFixed(2).replace('.', ',')}/${plan.billingPeriod}*. Podem verificar meu endereço?`;
            const whatsappUrl = createWhatsAppUrl(whatsappMessage);

            return (
              <div
                key={plan.id}
                id={`card-plan-${plan.id}`}
                className={`relative rounded-3xl transition-all duration-200 flex flex-col justify-between ${
                  isPopular
                    ? 'bg-white border-2 border-blue-600 shadow-xl ring-2 ring-blue-500/10 lg:-translate-y-2'
                    : 'bg-white border border-slate-200 hover:border-slate-300 hover:shadow-md'
                } p-6`}
              >
                {/* Popular / Tag Badge */}
                {plan.tag && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow-sm ${
                        isPopular
                          ? 'bg-blue-600 text-white'
                          : plan.category === 'gamer'
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {plan.tag}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div>
                  <div className="mb-4 mt-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      {plan.name}
                    </span>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-4xl sm:text-5xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                        {plan.speed}
                      </span>
                      <span className="text-xl font-black text-blue-600 uppercase">
                        {plan.speed >= 1000 ? 'GIGA' : 'MEGA'}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 flex items-center mt-1 font-medium">
                      <Zap className="w-3.5 h-3.5 text-blue-600 mr-1 inline" />
                      Upload Simétrico: {plan.uploadSpeed} Mbps
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 min-h-[36px] mb-5 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Price Box */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-5">
                    {plan.originalPrice && (
                      <span className="text-xs text-slate-400 line-through block -mb-1">
                        De R$ {plan.originalPrice.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                    <div className="flex items-baseline space-x-1">
                      <span className="text-xs text-slate-500 font-semibold">R$</span>
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit']">
                        {Math.floor(plan.price)}
                      </span>
                      <span className="text-sm font-bold text-slate-700">
                        ,{(plan.price % 1).toFixed(2).slice(2)}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">/{plan.billingPeriod}</span>
                    </div>
                    <span className="text-[11px] text-emerald-700 font-semibold block mt-1">
                      ✓ Instalação Grátis em até 24h
                    </span>
                  </div>

                  {/* Wi-Fi router badge */}
                  <div className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 mb-5 flex items-start space-x-2 text-xs text-slate-700">
                    <Wifi className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Roteador Incluso:</span>
                      <span className="text-slate-600 text-[11px] leading-tight block">
                        {plan.wifiTechnology}
                      </span>
                    </div>
                  </div>

                  {/* Perks / Streamings */}
                  {plan.streamingPerks && plan.streamingPerks.length > 0 && (
                    <div className="mb-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                        Aplicativos & Benefícios:
                      </span>
                      <div className="space-y-1.5">
                        {plan.streamingPerks.map((perk, i) => (
                          <div
                            key={i}
                            className="flex items-center space-x-2 text-xs text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200"
                          >
                            <span>{getPerkIcon(perk.icon)}</span>
                            <span className="font-bold text-slate-900">{perk.name}:</span>
                            <span className="text-slate-600 text-[11px] truncate">{perk.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Features list */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Incluso no Plano:
                    </span>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan Action Buttons */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  {/* Primary WhatsApp Contract Button */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`btn-contract-wa-${plan.id}`}
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/20"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Contratar no WhatsApp</span>
                  </a>

                  {/* Quick Form Assinar */}
                  <button
                    onClick={() => onSelectPlan(plan)}
                    id={`btn-contract-form-${plan.id}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer"
                  >
                    <span>Preencher Dados Online</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Recommendation Helper */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 font-['Outfit']">
                Em dúvida de qual velocidade escolher?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Responda 3 perguntas rápidas e veja o plano ideal para a quantidade de dispositivos da sua casa.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenPlanCalculator}
            id="btn-open-plan-simulator"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shrink-0 transition-all shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <span>Simular Meu Plano</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
