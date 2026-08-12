export interface Plan {
  id: string;
  name: string;
  speed: number; // in Mbps
  speedLabel: string;
  uploadSpeed: number; // in Mbps
  price: number;
  originalPrice?: number;
  billingPeriod: string;
  category: 'residencial' | 'gamer' | 'empresarial';
  isPopular?: boolean;
  tag?: string;
  description: string;
  wifiTechnology: string;
  features: string[];
  streamingPerks: {
    name: string;
    icon: string;
    description: string;
  }[];
  idealFor: string;
}

export interface SupportDepartment {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  iconName: string;
  whatsappMessage: string;
  availableHours: string;
  averageResponseTime: string;
  badge?: string;
}

export interface Invoice {
  id: string;
  monthReference: string;
  dueDate: string;
  amount: number;
  value?: number;
  status: 'pending' | 'paid' | 'overdue' | 'open';
  barcode: string;
  pixCode: string;
  pdfUrl?: string;
}

export interface SubscriberAccount {
  cpf: string;
  name: string;
  contractNumber: string;
  planName: string;
  planSpeed: string;
  address: string;
  neighborhood: string;
  city: string;
  status: 'active' | 'suspended' | 'blocked';
  opticalSignalDbm: number; // e.g. -19.4 dBm
  connectionStatus: 'online' | 'offline' | 'degraded';
  wifiSsid: string;
  wifiPasswordHint: string;
  unlockPromiseAvailable: boolean;
  unlockPromiseUsedDate?: string;
  invoices: Invoice[];
  tickets: {
    protocol: string;
    date: string;
    subject: string;
    status: 'Concluído' | 'Em Atendimento' | 'Aberto';
  }[];
}

export interface SpeedTestState {
  status: 'idle' | 'ping' | 'download' | 'upload' | 'finished';
  progress: number;
  ping: number;
  jitter: number;
  download: number;
  upload: number;
  server: string;
  ip: string;
  isp: string;
}

export interface CoverageLocation {
  cep: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  hasFiberCoverage: boolean;
  maxSpeedAvailable: string;
  technology: string;
  installationTimeHours: number;
}

export interface FaqItem {
  id: string;
  category: 'contratacao' | 'faturamento' | 'suporte_tecnico';
  categoryLabel: string;
  question: string;
  answer: string;
  actionType?: 'whatsapp' | 'second_invoice' | 'subscriber_central' | 'speed_test' | 'coverage';
  actionLabel?: string;
  actionUrl?: string;
}
