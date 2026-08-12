import React from 'react';
import { 
  Wifi, 
  Zap, 
  ShieldCheck, 
  Headphones, 
  Clock, 
  CheckCircle2, 
  Layers, 
  Award, 
  Gamepad2, 
  Tv,
  Globe
} from 'lucide-react';
import { MIDNET_CONTACTS } from '../data/telecomData';

export default function FeaturesSection() {
  const features = [
    {
      icon: <Layers className="w-6 h-6 text-blue-600" />,
      bgIcon: 'bg-blue-50 border-blue-200',
      title: '100% Fibra Óptica Pura (FTTH)',
      description: 'O cabo de fibra de vidro chega diretamente dentro da sua residência, garantindo a velocidade contratada sem perdas elétricas ou interferências de chuva.',
    },
    {
      icon: <Wifi className="w-6 h-6 text-blue-600" />,
      bgIcon: 'bg-blue-50 border-blue-200',
      title: 'Roteadores Wi-Fi 6 Gigabit',
      description: 'Equipamentos de alta tecnologia em comodato gratuito que suportam dezenas de aparelhos simultâneos com estabilidade e longo alcance de sinal.',
    },
    {
      icon: <Gamepad2 className="w-6 h-6 text-purple-600" />,
      bgIcon: 'bg-purple-50 border-purple-200',
      title: 'Rotas Otimizadas e Ping Ultrabaixo',
      description: 'Conexão direta aos principais pontos de troca de tráfego (PTT SP e CDNs mundiais de jogos, Netflix e YouTube) para zero lag e zero buffer.',
    },
    {
      icon: <Headphones className="w-6 h-6 text-emerald-600" />,
      bgIcon: 'bg-emerald-50 border-emerald-200',
      title: 'Suporte Humanizado 24/7 no WhatsApp',
      description: 'Chega de esperar horas na linha com gravações automáticas. Nossos técnicos e consultores atendem você pelo WhatsApp com rapidez e atenção.',
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-600" />,
      bgIcon: 'bg-amber-50 border-amber-200',
      title: 'Instalação Expressa Gratuita',
      description: 'Equipe técnica própria e capacitada para realizar a instalação no seu imóvel em até 24 horas úteis, com cabeamento limpo e discreto.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-sky-600" />,
      bgIcon: 'bg-sky-50 border-sky-200',
      title: 'Internet 100% Ilimitada',
      description: 'Navegue à vontade o mês inteiro sem nenhuma pegadinha ou franquia de dados que reduza sua velocidade após determinado consumo.',
    },
  ];

  return (
    <section id="diferenciais" className="py-20 bg-white border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            <span>Diferenciais Exclusivos Midnet Telecom</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-['Outfit'] tracking-tight mb-4">
            A Conexão Que Você e Sua Família Merecem
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Infraestrutura de ponta a ponta projetada para entregar velocidade real, confiabilidade e o melhor atendimento da região em <strong>{MIDNET_CONTACTS.domain}</strong>.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className={`w-12 h-12 rounded-2xl ${item.bgIcon} border flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center shadow-lg">
          <div>
            <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-['Outfit'] block">
              99.9%
            </span>
            <span className="text-xs text-slate-300 mt-1 block font-medium">Uptime de Rede Garantido</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-black text-sky-400 font-['Outfit'] block">
              &lt; 5 ms
            </span>
            <span className="text-xs text-slate-300 mt-1 block font-medium">Ping Médio nos Servidores SP</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-black text-blue-400 font-['Outfit'] block">
              24h
            </span>
            <span className="text-xs text-slate-300 mt-1 block font-medium">Suporte Técnico no WhatsApp</span>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-black text-amber-400 font-['Outfit'] block">
              +25.000
            </span>
            <span className="text-xs text-slate-300 mt-1 block font-medium">Clientes Conectados</span>
          </div>
        </div>
      </div>
    </section>
  );
}
