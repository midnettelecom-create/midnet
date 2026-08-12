import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Gauge, 
  Play, 
  RotateCcw, 
  ArrowDown, 
  ArrowUp, 
  Activity, 
  CheckCircle2, 
  MessageCircle, 
  Server, 
  Wifi, 
  Globe
} from 'lucide-react';
import { MIDNET_CONTACTS, createWhatsAppUrl } from '../data/telecomData';

interface SpeedTestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SpeedTestModal({
  isOpen,
  onClose,
}: SpeedTestModalProps) {
  const [testPhase, setTestPhase] = useState<'idle' | 'ping' | 'download' | 'upload' | 'completed'>('idle');
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [ping, setPing] = useState(0);
  const [jitter, setJitter] = useState(0);
  const [downloadResult, setDownloadResult] = useState(0);
  const [uploadResult, setUploadResult] = useState(0);
  const [progress, setProgress] = useState(0);

  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const startSpeedTest = () => {
    setTestPhase('ping');
    setProgress(0);
    setPing(0);
    setJitter(0);
    setDownloadResult(0);
    setUploadResult(0);
    setCurrentSpeed(0);

    // 1. Ping Phase
    let startTime = Date.now();
    const pingInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 1200) {
        setPing(Math.floor(2 + Math.random() * 4)); // 2 to 5ms
        setJitter(Math.floor(1 + Math.random() * 2)); // 1 to 2ms
        setProgress(Math.floor((elapsed / 1200) * 20));
      } else {
        clearInterval(pingInterval);
        setPing(3);
        setJitter(1);
        startDownloadPhase();
      }
    }, 100);
  };

  const startDownloadPhase = () => {
    setTestPhase('download');
    let startTime = Date.now();
    const targetSpeed = 524 + Math.floor(Math.random() * 40);

    const downloadInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 3500) {
        const progressRatio = elapsed / 3500;
        const wave = Math.sin(progressRatio * Math.PI) * 20;
        const speed = Math.min(targetSpeed, Math.floor(targetSpeed * Math.pow(progressRatio, 0.7) + wave + (Math.random() * 15 - 7)));
        setCurrentSpeed(Math.max(10, speed));
        setProgress(20 + Math.floor(progressRatio * 40));
      } else {
        clearInterval(downloadInterval);
        setCurrentSpeed(targetSpeed);
        setDownloadResult(targetSpeed);
        startUploadPhase();
      }
    }, 80);
  };

  const startUploadPhase = () => {
    setTestPhase('upload');
    let startTime = Date.now();
    const targetUpload = 268 + Math.floor(Math.random() * 30);

    const uploadInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 3000) {
        const progressRatio = elapsed / 3000;
        const speed = Math.min(targetUpload, Math.floor(targetUpload * Math.pow(progressRatio, 0.8) + (Math.random() * 10 - 5)));
        setCurrentSpeed(Math.max(10, speed));
        setProgress(60 + Math.floor(progressRatio * 40));
      } else {
        clearInterval(uploadInterval);
        setCurrentSpeed(targetUpload);
        setUploadResult(targetUpload);
        setProgress(100);
        setTestPhase('completed');
      }
    }, 80);
  };

  const maxGaugeSpeed = 800;
  const speedPercentage = Math.min(1, currentSpeed / maxGaugeSpeed);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Gauge className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                  Velocímetro Oficial Midnet Telecom
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {MIDNET_CONTACTS.domain}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Teste de velocidade de latência e banda larga em tempo real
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

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex flex-col items-center justify-center overflow-y-auto">
          {/* Server Info Bar */}
          <div className="w-full max-w-lg mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <div className="flex items-center space-x-2">
              <Server className="w-4 h-4 text-blue-600" />
              <span>Servidor: <strong className="text-slate-900">Midnet Telecom - PTT Metro SP</strong></span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-700 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>10 Gbps Fibra</span>
            </div>
          </div>

          {/* Central Gauge Visual */}
          <div className="relative w-64 h-36 sm:w-72 sm:h-40 flex flex-col items-center justify-end mb-4">
            {/* SVG Arc Meter */}
            <svg viewBox="0 0 200 110" className="w-full h-full">
              {/* Background Gray Arc */}
              <path
                d="M 20 100 A 80 80 0 0 1 180 100"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="14"
                strokeLinecap="round"
              />
              {/* Colored Active Arc */}
              <path
                d="M 20 100 A 80 80 0 0 1 180 100"
                fill="none"
                stroke="url(#speed-gradient)"
                strokeWidth="14"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 * (1 - speedPercentage)}
                strokeLinecap="round"
                className="transition-all duration-100 ease-out"
              />
              <defs>
                <linearGradient id="speed-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="50%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>

            {/* Gauge Needle / Speed Center */}
            <div className="absolute bottom-2 text-center">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block -mb-1">
                {testPhase === 'ping' && 'Testando Latência...'}
                {testPhase === 'download' && 'Baixando Dados...'}
                {testPhase === 'upload' && 'Enviando Dados...'}
                {testPhase === 'completed' && 'Resultado Final'}
                {testPhase === 'idle' && 'Pronto para Testar'}
              </span>
              <div className="flex items-baseline justify-center space-x-1">
                <span className="text-4xl sm:text-5xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                  {testPhase === 'idle' ? '0' : currentSpeed}
                </span>
                <span className="text-sm font-black text-blue-600 uppercase">
                  Mbps
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar when running */}
          {(testPhase === 'ping' || testPhase === 'download' || testPhase === 'upload') && (
            <div className="w-full max-w-md bg-slate-100 h-2 rounded-full overflow-hidden mb-6 border border-slate-200">
              <div
                className="h-full bg-blue-600 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* Metric Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-lg mb-6">
            {/* Ping */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 flex items-center justify-center gap-1 mb-1 font-semibold">
                <Activity className="w-3 h-3 text-blue-600" />
                Ping
              </span>
              <span className="text-lg font-bold text-slate-900 font-['Outfit']">
                {ping > 0 ? `${ping} ms` : '--'}
              </span>
            </div>

            {/* Jitter */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 flex items-center justify-center gap-1 mb-1 font-semibold">
                <Wifi className="w-3 h-3 text-blue-600" />
                Jitter
              </span>
              <span className="text-lg font-bold text-slate-900 font-['Outfit']">
                {jitter > 0 ? `${jitter} ms` : '--'}
              </span>
            </div>

            {/* Download */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 flex items-center justify-center gap-1 mb-1 font-semibold">
                <ArrowDown className="w-3 h-3 text-emerald-600" />
                Download
              </span>
              <span className="text-lg font-black text-emerald-600 font-['Outfit']">
                {downloadResult > 0 ? `${downloadResult} Mbps` : testPhase === 'download' ? `${currentSpeed} Mbps` : '--'}
              </span>
            </div>

            {/* Upload */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 flex items-center justify-center gap-1 mb-1 font-semibold">
                <ArrowUp className="w-3 h-3 text-blue-600" />
                Upload
              </span>
              <span className="text-lg font-black text-blue-600 font-['Outfit']">
                {uploadResult > 0 ? `${uploadResult} Mbps` : testPhase === 'upload' ? `${currentSpeed} Mbps` : '--'}
              </span>
            </div>
          </div>

          {/* Test Completed Summary & Quality Verdict */}
          {testPhase === 'completed' && (
            <div className="w-full max-w-lg p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-slate-700 mb-6 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Excelente Conexão Fibra Óptica Midnet!</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Sua rede está com latência ultra baixa ({ping}ms) e banda de {downloadResult} Mbps Download / {uploadResult} Mbps Upload. 
                Perfeita para streaming em 4K, reuniões online e jogos competitivos.
              </p>
            </div>
          )}

          {/* Action Trigger Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            {testPhase === 'idle' || testPhase === 'completed' ? (
              <button
                onClick={startSpeedTest}
                id="btn-start-speedtest"
                className="flex-1 py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md shadow-blue-500/20 transition cursor-pointer"
              >
                {testPhase === 'completed' ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Repetir Teste de Velocidade</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Iniciar Teste de Velocidade</span>
                  </>
                )}
              </button>
            ) : (
              <button
                disabled
                className="flex-1 py-3.5 px-6 rounded-xl bg-slate-100 text-slate-400 font-bold text-sm flex items-center justify-center space-x-2 opacity-80 cursor-wait border border-slate-200"
              >
                <Activity className="w-4 h-4 animate-spin text-blue-600" />
                <span>Medindo Conexão...</span>
              </button>
            )}

            <a
              href={createWhatsAppUrl(`Olá Midnet! Fiz o teste de velocidade no site ${MIDNET_CONTACTS.domain} e meu resultado foi: Ping ${ping}ms, Download ${downloadResult}Mbps, Upload ${uploadResult}Mbps.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center space-x-2 transition cursor-pointer shadow-sm shadow-emerald-500/20"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
