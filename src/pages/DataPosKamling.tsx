import React from 'react';
import { Database, ChevronRight, MapPin } from 'lucide-react';

export function DataPosKamling({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const regions = [
    { id: 'data-1', name: 'Desa Singa Gembara', color: 'blue', desc: '9 Pos Terdaftar' },
    { id: 'data-2', name: 'Desa Teluk Lingga', color: 'orange', desc: '17 Pos Terdaftar' },
    { id: 'data-3', name: 'Desa Sangatta Utara', color: 'green', desc: '38 Pos Terdaftar' },
    { id: 'data-4', name: 'Desa Swarga Bara', color: 'purple', desc: '24 Pos Terdaftar' },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <Database className="text-blue-600 h-8 w-8" />
          Data Pos Kamling
        </h1>
        <p className="text-slate-500 mt-1 font-medium">Silakan pilih wilayah untuk melihat data lengkap Pos Kamling.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {regions.map((region) => (
          <button
            key={region.id}
            onClick={() => onNavigate(region.id)}
            className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all text-left"
          >
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl bg-${region.color}-100 text-${region.color}-600`}>
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">{region.name}</h3>
                <p className="text-slate-500 text-sm font-medium">{region.desc}</p>
              </div>
            </div>
            <ChevronRight className="text-slate-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
