import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Search, 
  CheckCircle2, 
  Zap, 
  MessageCircle, 
  Calendar, 
  Clock, 
  Sparkles, 
  ArrowRight,
  Globe
} from 'lucide-react';
import { MOCK_COVERAGE_AREAS, MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';
import { CoverageLocation } from '../types';

interface CoverageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlanTab?: (cat: 'residencial' | 'gamer' | 'empresarial') => void;
}

export default function CoverageModal({
  isOpen,
  onClose,
  onSelectPlanTab,
}: CoverageModalProps) {
  const [cepInput, setCepInput] = useState('01310-100');
  const [streetNumber, setStreetNumber] = useState('1000');
  const [coverageResult, setCoverageResult] = useState<CoverageLocation | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);

    setTimeout(() => {
      const cleanCep = cepInput.replace(/\D/g, '');
      const match = MOCK_COVERAGE_AREAS.find((c) => c.cep.replace(/\D/g, '') === cleanCep) || {
        cep: cepInput,
        street: 'Rua Principal do Bairro',
        neighborhood: 'Centro / Região Metropolitana',
        city: 'São Paulo',
        state: 'SP',
        hasFiberCoverage: true,
        maxSpeedAvailable: '1 GIGA (1.000 Mega) + Wi-Fi 6 Mesh',
        technology: '100% Fibra Óptica FTTH',
        installationTimeHours: 24,
      };

      setCoverageResult(match);
      setIsSearching(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  Consulta de Cobertura de Fibra Óptica
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {MIDNET_CONTACTS.domain}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Descubra a disponibilidade de ultravelocidade no seu CEP ou bairro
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
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  CEP do seu Endereço:
                </label>
                <input
                  type="text"
                  required
                  value={cepInput}
                  onChange={(e) => setCepInput(e.target.value)}
                  placeholder="00000-000"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Número:
                </label>
                <input
                  type="text"
                  required
                  value={streetNumber}
                  onChange={(e) => setStreetNumber(e.target.value)}
                  placeholder="Ex: 120"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                />
              </div>
            </div>

            <button
              type="submit"
              id="btn-check-coverage-submit"
              disabled={isSearching}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-2 transition cursor-pointer shadow-md shadow-blue-500/20"
            >
              {isSearching ? (
                <span>Consultando Rede Fibra...</span>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Verificar Disponibilidade no Endereço</span>
                </>
              )}
            </button>
          </form>

          {/* Results */}
          {coverageResult && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-emerald-950 font-['Outfit']">
                      Parabéns! Temos Cobertura 100% Fibra no seu Endereço
                    </h4>
                    <p className="text-xs text-emerald-800 mt-1">
                      {coverageResult.street}, nº {streetNumber} • {coverageResult.neighborhood}, {coverageResult.city} - {coverageResult.state}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-emerald-200/70 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-emerald-200">
                    <span className="text-slate-500 block">Velocidade Máxima:</span>
                    <strong className="text-slate-900 font-bold block">{coverageResult.maxSpeedAvailable}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-emerald-200">
                    <span className="text-slate-500 block">Tecnologia:</span>
                    <strong className="text-emerald-700 font-bold block">{coverageResult.technology}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-emerald-200">
                    <span className="text-slate-500 block">Prazo de Instalação:</span>
                    <strong className="text-blue-700 font-bold block">Em até {coverageResult.installationTimeHours}h úteis</strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={createWhatsAppUrl(`Olá Midnet Telecom! Consultei meu CEP ${cepInput}, nº ${streetNumber} (${coverageResult.neighborhood}) no site ${MIDNET_CONTACTS.domain} e vi que tem cobertura de fibra. Gostaria de agendar a instalação!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-2 transition cursor-pointer shadow-md shadow-emerald-500/20"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Agendar Instalação no WhatsApp</span>
                </a>

                <button
                  onClick={() => {
                    onClose();
                    const el = document.getElementById('planos');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer"
                >
                  <span>Ver Todos os Planos</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
