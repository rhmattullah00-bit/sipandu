import React, { useState } from 'react';
import { FileText, Send, CheckCircle2 } from 'lucide-react';

export function Reports() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Laporan Kejadian & Tamu</h1>
        <p className="text-sm text-slate-500">Mencatat kedatangan tamu atau kejadian penting</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 max-w-2xl">
        {isSubmitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <CheckCircle2 size={48} className="text-green-500 mb-4" />
            <h2 className="text-xl font-bold text-slate-800">Laporan Terkirim!</h2>
            <p className="text-slate-500 mt-2">Terima kasih atas laporan Anda. Data telah dicatat.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Laporan</label>
                <select className="w-full border-slate-200 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border bg-white">
                  <option>Tamu Menginap 1x24 Jam</option>
                  <option>Kejadian Keamanan (Mencurigakan)</option>
                  <option>Fasilitas Rusak</option>
                  <option>Lainnya</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Pelapor</label>
                <input required type="text" className="w-full border-slate-200 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border" placeholder="Nama Anda" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi / Detail Tamu</label>
              <textarea 
                required 
                rows={4} 
                className="w-full border-slate-200 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5 border"
                placeholder="Tuliskan detail kejadian atau informasi lengkap tamu (Nama, Alamat Asal, Tujuan)..."
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button 
                type="submit" 
                className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm"
              >
                <Send size={18} />
                Kirim Laporan
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
