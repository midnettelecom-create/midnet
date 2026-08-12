import React, { useState } from 'react';
import { 
  X, 
  FileText, 
  Zap, 
  Copy, 
  Check, 
  Search, 
  MessageCircle, 
  QrCode,
  ShieldCheck,
  Building2,
  Sparkles,
  ArrowRight,
  HardDrive
} from 'lucide-react';
import { SAMPLE_SUBSCRIBER_DATABASE, MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';
import { Invoice } from '../types';

interface SecondInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGoogleDrive?: () => void;
}

export default function SecondInvoiceModal({
  isOpen,
  onClose,
  onOpenGoogleDrive,
}: SecondInvoiceModalProps) {
  const [cpf, setCpf] = useState('123.456.789-00');
  const [searched, setSearched] = useState(false);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [subscriberName, setSubscriberName] = useState('');
  const [copiedPixId, setCopiedPixId] = useState<string | null>(null);
  const [copiedKeyDirect, setCopiedKeyDirect] = useState(false);
  const [copiedBarcodeId, setCopiedBarcodeId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = cpf.replace(/\D/g, '');
    const account = SAMPLE_SUBSCRIBER_DATABASE[clean] || SAMPLE_SUBSCRIBER_DATABASE['12345678900'];
    setSubscriberName(account.name);
    setInvoices(account.invoices);
    setSearched(true);
  };

  const handleCopyDirectKey = () => {
    navigator.clipboard.writeText(MIDNET_CONTACTS.pixKey);
    setCopiedKeyDirect(true);
    setTimeout(() => setCopiedKeyDirect(false), 2500);
  };

  const handleCopyPix = (pix: string, id: string) => {
    navigator.clipboard.writeText(pix || MIDNET_CONTACTS.pixKey);
    setCopiedPixId(id);
    setTimeout(() => setCopiedPixId(null), 2000);
  };

  const handleCopyBarcode = (barcode: string, id: string) => {
    navigator.clipboard.writeText(barcode);
    setCopiedBarcodeId(id);
    setTimeout(() => setCopiedBarcodeId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  2ª Via Rápida & Pagamento PIX
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Baixa Instantânea • {MIDNET_CONTACTS.domain}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Consulte sua fatura sem senha ou copie a chave PIX direta para pagamento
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
        <div className="p-6 overflow-y-auto max-h-[75vh] space-y-5">
          {/* Official PIX Box: CNPJ 61146641000143 & Nome midnettelecom */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/50 to-blue-50 border-2 border-emerald-300 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-emerald-600" />
                  Chave PIX Oficial Midnet Telecom (CNPJ)
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200/60 text-emerald-900">
                Aprovação em segundos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-xl bg-white border border-emerald-200">
                <span className="text-slate-500 text-[11px] block font-medium">Chave PIX (CNPJ):</span>
                <strong className="text-slate-900 font-mono text-sm block font-black select-all">
                  {MIDNET_CONTACTS.pixKey}
                </strong>
                <span className="text-[10px] text-slate-400">({MIDNET_CONTACTS.cnpj})</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-emerald-200">
                <span className="text-slate-500 text-[11px] block font-medium">Nome / Beneficiário:</span>
                <strong className="text-emerald-800 font-['Outfit'] text-sm block font-bold uppercase select-all">
                  {MIDNET_CONTACTS.pixBeneficiary}
                </strong>
                <span className="text-[10px] text-slate-400">Razão: {MIDNET_CONTACTS.name}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
              <p className="text-[11px] text-emerald-900/80 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Ao transferir, confirme o favorecido <strong>{MIDNET_CONTACTS.pixBeneficiary}</strong></span>
              </p>

              <button
                type="button"
                onClick={handleCopyDirectKey}
                id="btn-copy-pix-key-cnpj"
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer shadow-sm shadow-emerald-600/20"
              >
                {copiedKeyDirect ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Chave CNPJ Copiada!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar Chave PIX (CNPJ)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Form to query invoice by CPF/CNPJ */}
          <form onSubmit={handleSearch} className="space-y-3 pt-1">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Consultar Faturas do Titular (CPF ou CNPJ):
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                required
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                placeholder="000.000.000-00 ou CNPJ"
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:bg-white transition"
              />
              <button
                type="submit"
                id="btn-search-invoice"
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center space-x-2 transition cursor-pointer shadow-sm shadow-blue-500/20"
              >
                <Search className="w-4 h-4" />
                <span>Consultar Fatura</span>
              </button>
            </div>
          </form>

          {searched && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 block">Titular:</span>
                  <strong className="text-slate-900 text-sm font-['Outfit']">{subscriberName}</strong>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 block">Status Financeiro:</span>
                  <span className="text-emerald-700 font-bold">Cadastro Regular</span>
                </div>
              </div>

              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Faturas Disponíveis:
              </h4>

              <div className="space-y-3">
                {invoices.map((inv) => {
                  const isPending = inv.status === 'pending' || inv.status === 'open' || inv.status === 'overdue';
                  const amountToDisplay = inv.amount || inv.value || 99.90;

                  return (
                    <div
                      key={inv.id}
                      className={`p-4 rounded-2xl border ${
                        isPending
                          ? 'bg-amber-50/50 border-amber-200'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div>
                          <span className="text-sm font-bold text-slate-900 font-['Outfit'] block">
                            Referência: Mês {inv.monthReference}
                          </span>
                          <span className="text-xs text-slate-500">
                            Vencimento: <strong className="text-slate-800">{inv.dueDate}</strong>
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-base font-black text-slate-900 font-['Outfit'] block">
                            R$ {amountToDisplay.toFixed(2).replace('.', ',')}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              isPending
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            }`}
                          >
                            {isPending ? 'Pendente' : 'Pago ✓'}
                          </span>
                        </div>
                      </div>

                      {isPending && (
                        <div className="pt-3 border-t border-amber-200/60 space-y-2">
                          <div className="p-2.5 rounded-xl bg-white border border-amber-200/80 text-[11px] text-slate-600 flex items-center justify-between">
                            <span>Favorecido PIX: <strong className="text-slate-900 uppercase font-bold">{MIDNET_CONTACTS.pixBeneficiary}</strong></span>
                            <span>CNPJ: <strong className="text-slate-900">{MIDNET_CONTACTS.cnpj}</strong></span>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2">
                            <button
                              onClick={() => handleCopyPix(inv.pixCode || MIDNET_CONTACTS.pixKey, inv.id)}
                              className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer shadow-xs"
                            >
                              {copiedPixId === inv.id ? (
                                <>
                                  <Check className="w-4 h-4" />
                                  <span>Código PIX Copiado!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4" />
                                  <span>Copiar PIX Copia e Cola</span>
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => handleCopyBarcode(inv.barcode, inv.id)}
                              className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                            >
                              {copiedBarcodeId === inv.id ? (
                                <>
                                  <Check className="w-4 h-4 text-emerald-600" />
                                  <span>Linha Copiada!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4" />
                                  <span>Copiar Linha Digitável</span>
                                </>
                              )}
                            </button>

                            {onOpenGoogleDrive && (
                              <button
                                onClick={onOpenGoogleDrive}
                                className="py-2 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-semibold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer"
                                title="Salvar fatura no Google Drive"
                              >
                                <HardDrive className="w-4 h-4 text-blue-600" />
                                <span>Salvar no Drive</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Need help via WhatsApp */}
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2.5">
                  <MessageCircle className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="text-slate-700">
                    Prefere receber o boleto em PDF direto no seu WhatsApp?
                  </span>
                </div>
                <a
                  href={createWhatsAppUrl(`Olá Midnet! Gostaria de receber a 2ª via do meu boleto em PDF para o CPF/CNPJ ${cpf}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold whitespace-nowrap shadow-xs"
                >
                  Pedir no WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
