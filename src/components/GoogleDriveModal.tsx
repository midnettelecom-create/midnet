import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  HardDrive, 
  Upload, 
  FileText, 
  Trash2, 
  ExternalLink, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle, 
  FolderPlus, 
  FileCheck, 
  LogOut, 
  ShieldCheck, 
  Search, 
  File, 
  Folder, 
  Clock, 
  Sparkles,
  Download,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { User } from 'firebase/auth';
import { 
  initAuth, 
  googleSignIn, 
  googleLogout, 
  listDriveFiles, 
  saveInvoiceBackupToDrive, 
  saveContractToDrive, 
  uploadFileToDrive, 
  deleteDriveFile, 
  DriveFileItem,
  getOrCreateMidnetFolder 
} from '../services/googleDriveService';
import { MIDNET_CONTACTS, SAMPLE_SUBSCRIBER_DATABASE } from '../data/telecomData';

interface GoogleDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedInvoice?: any;
}

export default function GoogleDriveModal({
  isOpen,
  onClose,
  preSelectedInvoice,
}: GoogleDriveModalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  
  // Action in progress
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Destructive Action: Delete confirmation modal state
  const [fileToDelete, setFileToDelete] = useState<DriveFileItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // File upload input ref & drag state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser) => {
        setUser(currentUser);
        loadFiles();
      },
      () => {
        setUser(null);
        setFiles([]);
      }
    );
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isOpen && user) {
      loadFiles();
    }
  }, [isOpen, user]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const loadFiles = async () => {
    if (!user) return;
    setIsLoadingFiles(true);
    try {
      // List files created in Midnet folder or general telecom documents
      const fetched = await listDriveFiles();
      setFiles(fetched);
    } catch (err: any) {
      console.error('Erro ao carregar arquivos do Drive:', err);
      showNotification('error', err.message || 'Erro ao carregar arquivos do Google Drive');
    } finally {
      setIsLoadingFiles(false);
    }
  };

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result?.user) {
        setUser(result.user);
        showNotification('success', `Conectado com sucesso como ${result.user.displayName || result.user.email}`);
        await loadFiles();
      }
    } catch (err: any) {
      console.error('Login error:', err);
      showNotification('error', err.message || 'Falha ao conectar com o Google Drive');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await googleLogout();
      setUser(null);
      setFiles([]);
      showNotification('success', 'Desconectado do Google Drive');
    } catch (err: any) {
      showNotification('error', 'Erro ao desconectar');
    }
  };

  const handleBackupCurrentInvoice = async () => {
    if (!user) {
      await handleLogin();
      return;
    }
    setIsBackingUp(true);
    try {
      const sampleAccount = SAMPLE_SUBSCRIBER_DATABASE['12345678900'];
      const targetInvoice = preSelectedInvoice || sampleAccount.invoices[0];

      const saved = await saveInvoiceBackupToDrive({
        id: targetInvoice.id,
        monthReference: targetInvoice.monthReference,
        dueDate: targetInvoice.dueDate,
        amount: targetInvoice.amount || targetInvoice.value || 99.90,
        barcode: targetInvoice.barcode,
        pixCode: targetInvoice.pixCode,
        subscriberName: sampleAccount.name,
        cpf: sampleAccount.cpf,
      });

      showNotification('success', `Fatura salva com sucesso no Google Drive: ${saved.name}`);
      await loadFiles();
    } catch (err: any) {
      showNotification('error', err.message || 'Erro ao salvar fatura no Drive');
    } finally {
      setIsBackingUp(false);
    }
  };

  const handleBackupContract = async () => {
    if (!user) {
      await handleLogin();
      return;
    }
    setIsBackingUp(true);
    try {
      const sampleAccount = SAMPLE_SUBSCRIBER_DATABASE['12345678900'];
      const saved = await saveContractToDrive({
        planName: 'Fibra Ultra 600 Mega',
        speed: '600 Mega Download / 300 Mega Upload',
        price: 99.90,
        subscriberName: sampleAccount.name,
        cpf: sampleAccount.cpf,
        address: sampleAccount.address,
      });

      showNotification('success', `Termo de Adesão salvo no Google Drive: ${saved.name}`);
      await loadFiles();
    } catch (err: any) {
      showNotification('error', err.message || 'Erro ao salvar contrato no Drive');
    } finally {
      setIsBackingUp(false);
    }
  };

  const handleFileUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    if (!user) {
      showNotification('error', 'Faça login com o Google para enviar arquivos.');
      return;
    }

    setIsUploading(true);
    try {
      const file = fileList[0];
      const uploaded = await uploadFileToDrive(file);
      showNotification('success', `Arquivo "${uploaded.name}" enviado com sucesso para a pasta Midnet Telecom no seu Google Drive!`);
      await loadFiles();
    } catch (err: any) {
      showNotification('error', err.message || 'Erro ao enviar arquivo para o Google Drive');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Required User Confirmation for Destructive Operation
  const confirmDeleteFile = async () => {
    if (!fileToDelete) return;
    setIsDeleting(true);
    try {
      await deleteDriveFile(fileToDelete.id);
      showNotification('success', `Arquivo "${fileToDelete.name}" excluído do Google Drive com sucesso.`);
      setFileToDelete(null);
      await loadFiles();
    } catch (err: any) {
      showNotification('error', err.message || 'Erro ao excluir o arquivo do Google Drive');
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isOpen) return null;

  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-200 flex items-center justify-center text-blue-600">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  Google Drive™ • Central de Documentos & Backups
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                  Google Workspace
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Sincronize faturas, comprovantes PIX ({MIDNET_CONTACTS.cnpj}) e contratos de internet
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

        {/* Notification banner */}
        {notification && (
          <div
            className={`px-6 py-2.5 text-xs font-semibold flex items-center space-x-2 transition-all ${
              notification.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-b border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-b border-rose-200'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span className="flex-1">{notification.message}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* User Auth Card */}
          {!user ? (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Armazenamento Seguro Google Drive
                  </span>
                  <h4 className="text-lg font-black font-['Outfit']">
                    Conecte sua Conta Google
                  </h4>
                  <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
                    Com a sua permissão, você poderá salvar faturas, comprovantes de pagamento PIX e termos de adesão da Midnet Telecom diretamente na sua nuvem Google Drive.
                  </p>
                </div>

                {/* Official Sign In with Google Button per Skill guidelines */}
                <button
                  type="button"
                  id="btn-google-drive-login"
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center space-x-3 transition shadow-md hover:shadow-lg cursor-pointer shrink-0 disabled:opacity-50"
                >
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 block shrink-0">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                  </svg>
                  <span>{isLoggingIn ? 'Conectando...' : 'Sign in with Google'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Google User'}
                    className="w-10 h-10 rounded-full border-2 border-emerald-500 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                    {user.email?.[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="flex items-center space-x-2">
                    <strong className="text-sm text-slate-900 font-['Outfit']">
                      {user.displayName || 'Usuário Google'}
                    </strong>
                    <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-emerald-100 text-emerald-800">
                      Conectado ao Drive
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 block">{user.email}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={loadFiles}
                  disabled={isLoadingFiles}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                  title="Atualizar lista"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingFiles ? 'animate-spin' : ''}`} />
                  <span>Atualizar</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-rose-50 text-rose-600 hover:border-rose-200 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Desconectar</span>
                </button>
              </div>
            </div>
          )}

          {/* Quick Actions (Backup Fatura, Backup Contrato, Upload de Comprovante) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-blue-600" />
              Ações Rápidas de Sincronização & Backup
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Card 1: Backup Fatura */}
              <button
                type="button"
                id="btn-drive-backup-invoice"
                onClick={handleBackupCurrentInvoice}
                disabled={isBackingUp}
                className="p-4 rounded-2xl bg-blue-50/50 hover:bg-blue-50 border border-blue-200 text-left transition-all hover:shadow-md cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-2 shadow-xs">
                    <FileText className="w-4 h-4" />
                  </div>
                  <strong className="text-xs font-bold text-slate-900 block font-['Outfit']">
                    Salvar Fatura / PIX no Drive
                  </strong>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Exporta recibo com chave PIX CNPJ {MIDNET_CONTACTS.cnpjRaw} e código de barras.
                  </p>
                </div>
                <span className="text-[10px] font-bold text-blue-700 mt-3 flex items-center gap-1">
                  {isBackingUp ? 'Salvando...' : 'Salvar no Drive →'}
                </span>
              </button>

              {/* Card 2: Backup Contrato */}
              <button
                type="button"
                id="btn-drive-backup-contract"
                onClick={handleBackupContract}
                disabled={isBackingUp}
                className="p-4 rounded-2xl bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-200 text-left transition-all hover:shadow-md cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-2 shadow-xs">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <strong className="text-xs font-bold text-slate-900 block font-['Outfit']">
                    Salvar Termo de Adesão
                  </strong>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Guarda contrato de banda larga e garantia de 100% Fibra Óptica.
                  </p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 mt-3 flex items-center gap-1">
                  {isBackingUp ? 'Salvando...' : 'Salvar Termo →'}
                </span>
              </button>

              {/* Card 3: Upload Comprovante */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFileUpload(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`p-4 rounded-2xl border-2 border-dashed transition-all text-left cursor-pointer group flex flex-col justify-between ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-300 hover:border-blue-400 bg-slate-50/50 hover:bg-slate-50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files)}
                  accept=".pdf,.png,.jpg,.jpeg,.txt,.doc,.docx"
                />
                <div>
                  <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center mb-2 shadow-xs">
                    <Upload className="w-4 h-4" />
                  </div>
                  <strong className="text-xs font-bold text-slate-900 block font-['Outfit']">
                    Enviar Comprovante / Doc
                  </strong>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Arraste ou clique para enviar comprovantes ou documentos para sua pasta.
                  </p>
                </div>
                <span className="text-[10px] font-bold text-slate-700 mt-3 flex items-center gap-1">
                  {isUploading ? 'Enviando...' : 'Selecionar Arquivo →'}
                </span>
              </div>
            </div>
          </div>

          {/* Drive Explorer Section */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <Folder className="w-4 h-4 text-amber-500" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Arquivos na sua Conta Google Drive
                </h4>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  {filteredFiles.length} item(s)
                </span>
              </div>

              {/* Search input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filtrar arquivos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition w-full sm:w-48"
                />
              </div>
            </div>

            {!user ? (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
                <HardDrive className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Faça login com sua conta Google acima para carregar e gerenciar seus arquivos e faturas salvas no Google Drive.
                </p>
              </div>
            ) : isLoadingFiles ? (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-blue-600 animate-spin mx-auto" />
                <p className="text-xs text-slate-500">Consultando Google Drive...</p>
              </div>
            ) : filteredFiles.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <FolderPlus className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-xs text-slate-600 font-medium">Nenhum arquivo encontrado no Google Drive.</p>
                <p className="text-[11px] text-slate-400">
                  Use os botões de ação acima para salvar sua 2ª via de fatura ou termo de adesão.
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {filteredFiles.map((file) => (
                  <div
                    key={file.id}
                    className="p-3 rounded-xl bg-white border border-slate-200 hover:border-blue-200 hover:bg-slate-50/60 transition flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <strong className="text-slate-900 truncate block font-['Outfit']">
                          {file.name}
                        </strong>
                        <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                          {file.modifiedTime && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(file.modifiedTime).toLocaleDateString('pt-BR')}
                            </span>
                          )}
                          <span>•</span>
                          <span>{file.mimeType.split('/').pop() || 'arquivo'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 shrink-0">
                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition"
                          title="Abrir no Google Drive"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {file.webContentLink && (
                        <a
                          href={file.webContentLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 transition"
                          title="Baixar arquivo"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {/* Explicit confirmation trigger for file deletion */}
                      <button
                        type="button"
                        onClick={() => setFileToDelete(file)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                        title="Excluir arquivo do Google Drive"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Sua conta está protegida pelos termos de segurança Google e Anatel.</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs cursor-pointer transition"
          >
            Fechar
          </button>
        </div>
      </div>

      {/* MANDATORY USER CONFIRMATION MODAL FOR DESTRUCTIVE OPERATION (Delete File) */}
      {fileToDelete && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center space-x-3 text-rose-600">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 font-['Outfit']">
                  Confirmar Exclusão de Arquivo
                </h4>
                <span className="text-xs text-rose-600 font-semibold">Operação destrutiva no Google Drive</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Você tem certeza de que deseja excluir permanentemente o arquivo{' '}
              <strong className="text-slate-900 font-bold">"{fileToDelete.name}"</strong> do seu Google Drive? Esta ação não pode ser desfeita.
            </p>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setFileToDelete(null)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                id="btn-confirm-delete-drive-file"
                onClick={confirmDeleteFile}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer shadow-sm shadow-rose-600/20"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isDeleting ? 'Excluindo...' : 'Sim, Excluir do Drive'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
