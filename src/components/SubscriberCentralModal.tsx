import React, { useState } from 'react';
import { 
  X, 
  User, 
  FileText, 
  Wifi, 
  Zap, 
  ShieldCheck, 
  Copy, 
  Check, 
  Download, 
  Clock, 
  AlertTriangle, 
  Activity, 
  Key, 
  MessageCircle, 
  Sparkles,
  RefreshCw,
  Globe,
  HardDrive
} from 'lucide-react';
import { SAMPLE_SUBSCRIBER_DATABASE, MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';
import { SubscriberAccount } from '../types';

interface SubscriberCentralModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSecondInvoiceDirectly?: () => void;
  onOpenGoogleDrive?: () => void;
}

export default function SubscriberCentralModal({
  isOpen,
  onClose,
  onOpenSecondInvoiceDirectly,
  onOpenGoogleDrive,
}: SubscriberCentralModalProps) {
  const [cpfInput, setCpfInput] = useState('123.456.789-00');
  const [passwordInput, setPasswordInput] = useState('******');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'faturas' | 'conexao' | 'wifi' | 'desbloqueio'>('faturas');
  const [copiedPixId, setCopiedPixId] = useState<string | null>(null);
  const [copiedBarcodeId, setCopiedBarcodeId] = useState<string | null>(null);
  const [unlockStatus, setUnlockStatus] = useState<'available' | 'loading' | 'activated'>('available');
  const [newWifiPassword, setNewWifiPassword] = useState('');
  const [wifiSavedSuccess, setWifiSavedSuccess] = useState(false);

  // Active account data
  const [accountData, setAccountData] = useState<SubscriberAccount>(SAMPLE_SUBSCRIBER_DATABASE['12345678900']);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCpf = cpfInput.replace(/\D/g, '');
    const account = SAMPLE_SUBSCRIBER_DATABASE[cleanCpf] || SAMPLE_SUBSCRIBER_DATABASE['12345678900'];
    setAccountData(account);
    setIsLoggedIn(true);
  };

  const handleCopyPix = (pixCode: string, invId: string) => {
    navigator.clipboard.writeText(pixCode);
    setCopiedPixId(invId);
    setTimeout(() => setCopiedPixId(null), 2000);
  };

  const handleCopyBarcode = (barcode: string, invId: string) => {
    navigator.clipboard.writeText(barcode);
    setCopiedBarcodeId(invId);
    setTimeout(() => setCopiedBarcodeId(null), 2000);
  };

  const handleActivateUnlock = () => {
    setUnlockStatus('loading');
    setTimeout(() => {
      setUnlockStatus('activated');
    }, 1500);
  };

  const handleSaveWifi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWifiPassword.trim()) return;
    setWifiSavedSuccess(true);
    setTimeout(() => setWifiSavedSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  Central do Assinante Midnet
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {MIDNET_CONTACTS.domain}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Portal de Autoatendimento do Cliente Midnet Telecom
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

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[75vh]">
          {!isLoggedIn ? (
            /* Login Screen */
            <div className="max-w-md mx-auto py-6">
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mx-auto mb-3">
                  <Key className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 font-['Outfit']">
                  Acesse sua Conta
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Digite seu CPF/CNPJ cadastrado para gerenciar suas faturas, conexão e Wi-Fi.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    CPF ou CNPJ:
                  </label>
                  <input
                    type="text"
                    required
                    value={cpfInput}
                    onChange={(e) => setCpfInput(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Senha (padrão: primeiros dígitos do CPF):
                  </label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                  />
                </div>

                <button
                  type="submit"
                  id="btn-login-subscriber-central"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition cursor-pointer"
                >
                  Entrar no Portal do Assinante
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-slate-200 text-center space-y-2">
                <p className="text-xs text-slate-500">
                  Esqueceu sua senha ou precisa de suporte com acesso?
                </p>
                <a
                  href={createWhatsAppUrl(`Olá Midnet! Estou com dificuldade para acessar a Central do Assinante no site ${MIDNET_CONTACTS.domain}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-bold text-emerald-600 hover:text-emerald-700"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1" />
                  Recuperar Acesso pelo WhatsApp
                </a>
              </div>
            </div>
          ) : (
            /* Logged in Dashboard */
            <div className="space-y-6">
              {/* Account Summary Strip */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Assinante Conectado
                  </span>
                  <h4 className="text-base font-bold text-slate-900 font-['Outfit']">
                    {accountData.name}
                  </h4>
                  <span className="text-xs text-slate-500">
                    Contrato: #{accountData.contractNumber} • {accountData.address}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <span className="text-[11px] text-slate-500 block">Plano Ativo:</span>
                    <span className="text-sm font-bold text-blue-600 font-['Outfit']">
                      {accountData.planName}
                    </span>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Conexão Ativa</span>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('faturas')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                    activeTab === 'faturas'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Faturas e PIX</span>
                </button>
                <button
                  onClick={() => setActiveTab('conexao')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                    activeTab === 'conexao'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Status do Sinal Fibra</span>
                </button>
                <button
                  onClick={() => setActiveTab('wifi')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                    activeTab === 'wifi'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Wifi className="w-3.5 h-3.5" />
                  <span>Gerenciar Wi-Fi</span>
                </button>
                <button
                  onClick={() => setActiveTab('desbloqueio')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                    activeTab === 'desbloqueio'
                      ? 'bg-amber-500 text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Desbloqueio em Confiança</span>
                </button>
              </div>

              {/* TAB 1: Faturas e Boletos */}
              {activeTab === 'faturas' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                    <div>
                      <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-emerald-600" />
                        Chave PIX Oficial (CNPJ): <span className="font-mono font-black">{MIDNET_CONTACTS.pixKey}</span>
                      </span>
                      <span className="text-[11px] text-emerald-800 block">
                        Beneficiário: <strong className="uppercase">{MIDNET_CONTACTS.pixBeneficiary}</strong> • Aprovação imediata
                      </span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200/60 text-emerald-900 self-start sm:self-auto">
                      Baixa Automática
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-bold text-slate-900 font-['Outfit']">
                      Histórico e Faturas em Aberto
                    </h5>
                    <span className="text-xs text-slate-500">
                      PIX com aprovação instantânea
                    </span>
                  </div>

                  <div className="space-y-3">
                    {accountData.invoices.map((inv) => {
                      const isPending = inv.status === 'open' || inv.status === 'pending' || inv.status === 'overdue';
                      const invAmount = inv.amount || inv.value || 99.90;

                      return (
                        <div
                          key={inv.id}
                          className={`p-4 rounded-2xl border transition-all ${
                            isPending
                              ? 'bg-amber-50/40 border-amber-200'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                            <div className="flex items-center space-x-3">
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                  isPending ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                                }`}
                              >
                                <FileText className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-sm font-bold text-slate-900 font-['Outfit']">
                                  Mensalidade Fibra - Mês {inv.monthReference}
                                </span>
                                <span className="text-xs text-slate-500 block">
                                  Vencimento: <strong>{inv.dueDate}</strong>
                                </span>
                              </div>
                            </div>

                            <div className="text-right">
                              <span className="text-base font-black text-slate-900 font-['Outfit'] block">
                                R$ {invAmount.toFixed(2).replace('.', ',')}
                              </span>
                              <span
                                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                  isPending
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {isPending ? 'Aguardando Pagamento' : 'Pago ✓'}
                              </span>
                            </div>
                          </div>

                          {isPending && (
                            <div className="pt-3 border-t border-amber-200/60 flex flex-wrap items-center justify-between gap-2">
                              <button
                                onClick={() => handleCopyPix(inv.pixCode || MIDNET_CONTACTS.pixKey, inv.id)}
                                className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                              >
                                {copiedPixId === inv.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Chave PIX Copiada!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copiar PIX Copia e Cola</span>
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => handleCopyBarcode(inv.barcode, inv.id)}
                                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
                              >
                                {copiedBarcodeId === inv.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>Código de Barras Copiado!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Linha Digitável do Boleto</span>
                                  </>
                                )}
                              </button>

                              {onOpenGoogleDrive && (
                                <button
                                  onClick={onOpenGoogleDrive}
                                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
                                  title="Salvar no Google Drive"
                                >
                                  <HardDrive className="w-3.5 h-3.5 text-blue-600" />
                                  <span>Salvar no Drive</span>
                                </button>
                              )}

                              <a
                                href={createWhatsAppUrl(`Olá Midnet! Gostaria de suporte sobre a fatura de ${inv.monthReference} no valor de R$ ${invAmount.toFixed(2)}.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-blue-600 hover:underline flex items-center"
                              >
                                <MessageCircle className="w-3.5 h-3.5 mr-1" />
                                Dúvida sobre esta fatura
                              </a>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: Sinal e Conexão */}
              {activeTab === 'conexao' && (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
                    <h5 className="text-sm font-bold text-slate-900 font-['Outfit']">
                      Diagnóstico Óptico do Terminal (ONU)
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-xs text-slate-500 block">Potência Óptica RX:</span>
                        <span className="text-lg font-bold text-emerald-600">
                          {accountData.fiberSignal.opticalPower}
                        </span>
                        <span className="text-[10px] text-slate-400 block">Sinal Excelente</span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-xs text-slate-500 block">Status da Porta PON:</span>
                        <span className="text-lg font-bold text-slate-900">
                          {accountData.fiberSignal.status}
                        </span>
                        <span className="text-[10px] text-slate-400 block">Sem perda de pacotes</span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-xs text-slate-500 block">Tempo Conectado:</span>
                        <span className="text-lg font-bold text-slate-900">
                          {accountData.fiberSignal.uptime}
                        </span>
                        <span className="text-[10px] text-slate-400 block">Conexão estável</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <a
                        href={createWhatsAppUrl(`Olá Midnet! Gostaria de solicitar um reinício ou suporte técnico para o contrato #${accountData.contractNumber}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs hover:bg-blue-100 transition"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Solicitar Reinício Remoto via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Configurar Wi-Fi */}
              {activeTab === 'wifi' && (
                <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
                  <h5 className="text-sm font-bold text-slate-900 font-['Outfit']">
                    Configuração da Rede Wi-Fi Residencial
                  </h5>

                  <form onSubmit={handleSaveWifi} className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nome da Rede Wi-Fi (SSID):
                      </label>
                      <input
                        type="text"
                        disabled
                        value={accountData.wifiNetworkName}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nova Senha do Wi-Fi (mínimo 8 caracteres):
                      </label>
                      <input
                        type="password"
                        placeholder="Digite nova senha segura"
                        value={newWifiPassword}
                        onChange={(e) => setNewWifiPassword(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
                    >
                      Salvar Nova Senha
                    </button>

                    {wifiSavedSuccess && (
                      <p className="text-xs text-emerald-600 font-semibold flex items-center">
                        <Check className="w-4 h-4 mr-1" />
                        Senha atualizada com sucesso! Seus aparelhos reconectarão em instantes.
                      </p>
                    )}
                  </form>
                </div>
              )}

              {/* TAB 4: Desbloqueio em Confiança */}
              {activeTab === 'desbloqueio' && (
                <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-amber-950 font-['Outfit']">
                        Desbloqueio em Confiança (Promessa de Pagamento)
                      </h5>
                      <p className="text-xs text-amber-800 leading-relaxed mt-1">
                        Esqueceu de efetuar o pagamento da sua fatura e sua velocidade foi reduzida?
                        Você pode ativar o desbloqueio provisório instantaneamente por até 48 horas enquanto o banco compensa seu pagamento.
                      </p>
                    </div>
                  </div>

                  {unlockStatus === 'available' && (
                    <button
                      onClick={handleActivateUnlock}
                      className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-md transition cursor-pointer"
                    >
                      Ativar Desbloqueio Provisório Imediato (48h)
                    </button>
                  )}

                  {unlockStatus === 'loading' && (
                    <div className="p-3 bg-amber-100/50 rounded-xl text-xs text-amber-900 flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-amber-700" />
                      <span>Reativando sinal óptico no terminal...</span>
                    </div>
                  )}

                  {unlockStatus === 'activated' && (
                    <div className="p-4 bg-emerald-100 rounded-xl text-xs text-emerald-900 flex items-center space-x-2">
                      <Check className="w-5 h-5 text-emerald-700 shrink-0" />
                      <div>
                        <strong className="block">Conexão Liberada com Sucesso!</strong>
                        <span>Seu sinal está ativo em velocidade total por 48 horas.</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
