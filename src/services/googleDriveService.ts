import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  User, 
  signOut as firebaseSignOut 
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { MIDNET_CONTACTS } from '../data/telecomData';

// Initialize Firebase App singleton
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

// Google Auth Provider with Drive scopes
const provider = new GoogleAuthProvider();

export const DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.appdata',
  'https://www.googleapis.com/auth/drive.metadata',
  'https://www.googleapis.com/auth/drive.readonly',
];

DRIVE_SCOPES.forEach((scope) => {
  provider.addScope(scope);
});

// Prompt select account & consent if needed
provider.setCustomParameters({
  prompt: 'select_account',
});

// State & in-memory token cache (strictly NO localStorage per skill instructions)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

/**
 * Initialize Auth State Listener
 */
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

/**
 * Perform Sign In with Google Popup
 */
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Falha ao obter o Access Token do Google Drive via Firebase Auth');
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Erro na autenticação Google Drive:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

/**
 * Retrieve cached access token in memory
 */
export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

/**
 * Logout from Firebase and clear cached token
 */
export const googleLogout = async () => {
  await firebaseSignOut(auth);
  cachedAccessToken = null;
};

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  createdTime?: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  webContentLink?: string;
  iconLink?: string;
  thumbnailLink?: string;
  parents?: string[];
}

/**
 * List files from Google Drive
 */
export const listDriveFiles = async (
  query?: string,
  pageSize = 20
): Promise<DriveFileItem[]> => {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Usuário não autenticado no Google Drive. Faça login com sua conta Google.');
  }

  let q = "trashed = false";
  if (query) {
    q += ` and (${query})`;
  }

  const params = new URLSearchParams({
    q,
    pageSize: String(pageSize),
    fields: 'files(id, name, mimeType, createdTime, modifiedTime, size, webViewLink, webContentLink, iconLink, thumbnailLink, parents)',
    orderBy: 'modifiedTime desc',
  });

  const response = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Erro ao consultar Google Drive (${response.status})`);
  }

  const data = await response.json();
  return data.files || [];
};

/**
 * Get or create default folder 'Midnet Telecom - Faturas e Documentos'
 */
export const getOrCreateMidnetFolder = async (): Promise<string> => {
  const token = await getAccessToken();
  if (!token) throw new Error('Token de acesso indisponível');

  const folderName = 'Midnet Telecom - Faturas e Documentos';
  const existing = await listDriveFiles(
    `mimeType = 'application/vnd.google-apps.folder' and name = '${folderName}'`,
    1
  );

  if (existing.length > 0) {
    return existing[0].id;
  }

  // Create folder
  const createRes = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: folderName,
      mimeType: 'application/vnd.google-apps.folder',
      description: 'Pasta de backup de faturas, comprovantes PIX e contratos de internet da Midnet Telecom',
    }),
  });

  if (!createRes.ok) {
    throw new Error('Não foi possível criar a pasta no Google Drive.');
  }

  const folderData = await createRes.json();
  return folderData.id;
};

/**
 * Save Invoice Backup to Google Drive
 */
export const saveInvoiceBackupToDrive = async (invoice: {
  id: string;
  monthReference: string;
  dueDate: string;
  amount: number;
  barcode: string;
  pixCode?: string;
  subscriberName?: string;
  cpf?: string;
}): Promise<DriveFileItem> => {
  const token = await getAccessToken();
  if (!token) throw new Error('Faça login com o Google para salvar a fatura no Drive');

  const folderId = await getOrCreateMidnetFolder();

  const fileContent = `====================================================
MIDNET TELECOMUNICAÇÕES LTDA
CNPJ: ${MIDNET_CONTACTS.cnpj}
Favorecido PIX: ${MIDNET_CONTACTS.pixBeneficiary}
Chave PIX (CNPJ): ${MIDNET_CONTACTS.pixKey}
Atendimento: ${MIDNET_CONTACTS.whatsappFormatted} / ${MIDNET_CONTACTS.domain}
====================================================
DEMONSTRATIVO DE FATURA / COMPROVANTE DE CONTRATO
----------------------------------------------------
Fatura ID: ${invoice.id}
Referência: ${invoice.monthReference}
Vencimento: ${invoice.dueDate}
Valor: R$ ${invoice.amount.toFixed(2).replace('.', ',')}
Titular: ${invoice.subscriberName || 'Cliente Midnet Telecom'}
CPF/CNPJ: ${invoice.cpf || '123.456.789-00'}

LINHA DIGITÁVEL DO BOLETO:
${invoice.barcode}

CHAVE PIX OFICIAL (CNPJ):
${MIDNET_CONTACTS.pixKey} (Favorecido: ${MIDNET_CONTACTS.pixBeneficiary})

CÓDIGO PIX COPIA E COLA:
${invoice.pixCode || '00020126360014BR.GOV.BCB.PIX011461146641000143520400005303986540599.905802BR5913midnettelecom6009SAO PAULO62070503***6304D1B9'}

Status do Plano: 100% Fibra Óptica Ativa
Emissão automática sincronizada com Google Drive.
====================================================`;

  const fileName = `Fatura_Midnet_${invoice.monthReference.replace(/[^a-zA-Z0-9]/g, '_')}_${invoice.id}.txt`;

  // Multipart upload to Google Drive
  const metadata = {
    name: fileName,
    mimeType: 'text/plain',
    parents: [folderId],
    description: `Fatura de internet fibra óptica da Midnet Telecom referente a ${invoice.monthReference}`,
  };

  const boundary = '-------314159265358979323846';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const multipartRequestBody =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(metadata) +
    delimiter +
    'Content-Type: text/plain; charset=UTF-8\r\n\r\n' +
    fileContent +
    closeDelimiter;

  const uploadRes = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink,webContentLink,createdTime,size',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: multipartRequestBody,
    }
  );

  if (!uploadRes.ok) {
    const errorData = await uploadRes.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || 'Falha ao salvar arquivo no Google Drive');
  }

  return await uploadRes.json();
};

/**
 * Save Contract Confirmation to Google Drive
 */
export const saveContractToDrive = async (contract: {
  planName: string;
  speed: string;
  price: number;
  subscriberName: string;
  cpf: string;
  address: string;
}): Promise<DriveFileItem> => {
  const token = await getAccessToken();
  if (!token) throw new Error('Faça login com o Google para salvar o contrato no Drive');

  const folderId = await getOrCreateMidnetFolder();

  const fileContent = `====================================================
MIDNET TELECOM - TERMO DE ADESÃO FIBRA ÓPTICA
Provedor de Acesso à Internet Banda Larga
CNPJ: ${MIDNET_CONTACTS.cnpj}
Licença Anatel: ${MIDNET_CONTACTS.anatelLicense}
Website: ${MIDNET_CONTACTS.websiteUrl}
====================================================
DADOS DO CONTRATO:
Protocolo: MID-CONTRATO-${Date.now().toString().slice(-6)}
Data da Solicitação: ${new Date().toLocaleDateString('pt-BR')}

DADOS DO ASSINANTE:
Nome: ${contract.subscriberName}
CPF/CNPJ: ${contract.cpf}
Endereço de Instalação: ${contract.address}

PLANO CONTRATADO:
Plano: ${contract.planName}
Velocidade: ${contract.speed} (Download e Upload 100% Fibra)
Valor Mensal: R$ ${contract.price.toFixed(2).replace('.', ',')}
Wi-Fi: Roteador Dual-Band / Wi-Fi 6 em Comodato
Instalação: Grátis mediante fidelidade 12 meses

PAGAMENTO E CHAVE PIX:
Chave PIX (CNPJ): ${MIDNET_CONTACTS.pixKey}
Favorecido: ${MIDNET_CONTACTS.pixBeneficiary}

Central de Atendimento 24h: ${MIDNET_CONTACTS.whatsappFormatted}
Documento gerado e armazenado com segurança no seu Google Drive.
====================================================`;

  const fileName = `Contrato_Midnet_${contract.planName.replace(/\s+/g, '_')}_${Date.now().toString().slice(-4)}.txt`;

  const metadata = {
    name: fileName,
    mimeType: 'text/plain',
    parents: [folderId],
    description: `Contrato de prestação de serviços de internet fibra óptica Midnet Telecom`,
  };

  const boundary = '-------314159265358979323846';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const multipartRequestBody =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(metadata) +
    delimiter +
    'Content-Type: text/plain; charset=UTF-8\r\n\r\n' +
    fileContent +
    closeDelimiter;

  const uploadRes = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink,webContentLink,createdTime,size',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: multipartRequestBody,
    }
  );

  if (!uploadRes.ok) {
    const errorData = await uploadRes.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || 'Falha ao salvar contrato no Google Drive');
  }

  return await uploadRes.json();
};

/**
 * Upload custom document/file to Google Drive
 */
export const uploadFileToDrive = async (
  file: File,
  folderId?: string
): Promise<DriveFileItem> => {
  const token = await getAccessToken();
  if (!token) throw new Error('Faça login com o Google para enviar arquivos ao Drive');

  const targetFolderId = folderId || (await getOrCreateMidnetFolder());

  const metadata = {
    name: file.name,
    mimeType: file.type || 'application/octet-stream',
    parents: [targetFolderId],
  };

  const arrayBuffer = await file.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);

  const boundary = '-------314159265358979323846';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  // Build binary body
  const encoder = new TextEncoder();
  const metaHeader =
    delimiter +
    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
    JSON.stringify(metadata) +
    delimiter +
    `Content-Type: ${file.type || 'application/octet-stream'}\r\n\r\n`;

  const metaHeaderBytes = encoder.encode(metaHeader);
  const closeDelimiterBytes = encoder.encode(closeDelimiter);

  const fullBody = new Uint8Array(
    metaHeaderBytes.length + bytes.length + closeDelimiterBytes.length
  );
  fullBody.set(metaHeaderBytes, 0);
  fullBody.set(bytes, metaHeaderBytes.length);
  fullBody.set(closeDelimiterBytes, metaHeaderBytes.length + bytes.length);

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink,webContentLink,createdTime,size',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: fullBody,
    }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || 'Erro ao enviar arquivo para o Google Drive');
  }

  return await res.json();
};

/**
 * Delete a file from Google Drive (MUST be wrapped with confirmation dialog before calling)
 */
export const deleteDriveFile = async (fileId: string): Promise<void> => {
  const token = await getAccessToken();
  if (!token) throw new Error('Token de acesso indisponível');

  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok && res.status !== 204) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || 'Erro ao excluir arquivo do Google Drive');
  }
};
