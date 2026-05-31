import React, { useEffect, useRef, useState } from 'react';
import { Camera, AlertTriangle, ShieldCheck, Power, RefreshCw } from 'lucide-react';
import { useMotionDetection } from '../hooks/useMotionDetection';
import { analyzeSuspiciousImage } from '../lib/gemini';

export function CCTV() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string>('');
  
  const [alerts, setAlerts] = useState<Array<{ id: string, time: Date, image: string, description: string, isSuspicious: boolean }>>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Cooldown to prevent spamming Gemini API
  const lastDetectionTime = useRef<number>(0);
  const COOLDOWN_MS = 10000; // 10 seconds

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(mediaStream);
      setCameraError('');
    } catch (err) {
      setCameraError('Gagal mengakses kamera. Pastikan izin kamera telah diberikan.');
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsDetecting(false);
  };

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleMotionDetected = async (image: string) => {
    const now = Date.now();
    if (now - lastDetectionTime.current < COOLDOWN_MS || isAnalyzing) {
      return;
    }
    
    lastDetectionTime.current = now;
    setIsAnalyzing(true);
    
    // Create an initial alert entry
    const alertId = now.toString();
    const newAlert = {
      id: alertId,
      time: new Date(),
      image,
      description: "Sedang menganalisis...",
      isSuspicious: false
    };
    
    setAlerts(prev => [newAlert, ...prev].slice(0, 10)); // Keep last 10
    
    try {
      const result = await analyzeSuspiciousImage(image);
      setAlerts(prev => prev.map(a => 
        a.id === alertId ? { ...a, description: result.description, isSuspicious: result.isSuspicious } : a
      ));
    } catch (error) {
      setAlerts(prev => prev.map(a => 
        a.id === alertId ? { ...a, description: "Gagal menganalisis." } : a
      ));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const { isDetecting, setIsDetecting } = useMotionDetection({
    videoRef,
    onMotionDetected: handleMotionDetected,
    sensitivity: 80,
  });

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">CCTV Pintar</h1>
          <p className="text-sm text-slate-500">Monitor area pos kamling secara real-time</p>
        </div>
        <div className="flex gap-3">
          {!stream ? (
            <button 
              onClick={startCamera}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Camera size={18} /><span>Aktifkan Kamera</span>
            </button>
          ) : (
             <button 
              onClick={stopCamera}
              className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition"
            >
              <Power size={18} /><span>Matikan</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <div className="lg:col-span-2 flex flex-col space-y-4">
          {/* Main Video View */}
          <div className="relative bg-slate-900 rounded-2xl overflow-hidden aspect-video shadow-lg border border-slate-800 flex items-center justify-center">
            {stream ? (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted
                className="w-full h-full object-cover"
              />
            ) : (
               <div className="text-slate-500 flex flex-col items-center">
                 <Camera size={48} className="mb-4 opacity-50" />
                 <p>{cameraError || 'Kamera tidak aktif'}</p>
               </div>
            )}
            
            {stream && (
               <div className="absolute top-4 right-4 flex gap-2">
                 <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-semibold text-white flex items-center gap-2 border border-white/10">
                   <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                   LIVE
                 </div>
               </div>
            )}
            
            {isAnalyzing && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <div className="px-4 py-2 bg-blue-600/90 backdrop-blur text-white rounded-full text-sm font-medium flex items-center shadow-lg border border-white/20">
                  <RefreshCw size={16} className="animate-spin mr-2" /> AI sedang menganalisis gerakan...
                </div>
              </div>
            )}
          </div>
          
          {/* Controls */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-800">Deteksi Gerakan Otomatis</h3>
              <p className="text-xs text-slate-500">AI akan menganalisis jika mendeteksi gerakan signifikan.</p>
            </div>
            
            <button
               onClick={() => stream && setIsDetecting(!isDetecting)}
               disabled={!stream}
               className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${!stream ? 'bg-slate-200 cursor-not-allowed' : isDetecting ? 'bg-green-500' : 'bg-slate-300'}`}
            >
              <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition shadow ${isDetecting ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        {/* Alerts Sidebar */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-[500px] lg:h-auto overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
             <h3 className="font-semibold text-slate-800 flex items-center gap-2"><AlertTriangle size={18} className="text-orange-500" /> Log Kejadian</h3>
             <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-1 rounded-full">{alerts.length}</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {alerts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm text-center">
                <ShieldCheck size={32} className="mb-2 opacity-30" />
                <p>Belum ada gerakan terdeteksi.<br/>Situasi aman.</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className={`p-3 rounded-xl border ${alert.isSuspicious ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200'} transition-all`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium text-slate-500">
                      {alert.time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}
                    </span>
                    {alert.isSuspicious ? (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-700 rounded text-uppercase tracking-wider">ANCAMAN</span>
                    ) : (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-200 text-slate-600 rounded text-uppercase tracking-wider">INFO</span>
                    )}
                  </div>
                  <img src={alert.image} alt="Snapshot" className="w-full h-auto rounded-lg mb-2 border border-black/5" />
                  <p className={`text-sm ${alert.isSuspicious ? 'text-red-800 font-medium' : 'text-slate-600'}`}>{alert.description}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
