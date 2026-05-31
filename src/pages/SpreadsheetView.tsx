import React, { useState, useEffect } from 'react';
import { ExternalLink, Database, BarChart3, MapPin, Activity, AlertCircle, Home, CheckCircle2, XCircle, Percent, Search, RefreshCw, ArrowLeft, ShieldAlert } from 'lucide-react';
import Papa from 'papaparse';

interface SpreadsheetViewProps {
  sheetId: string;
  title: string;
  summaryData: { label: string; value: string; colorScheme: 'blue' | 'green' | 'red' | 'purple'; icon: 'home' | 'check' | 'cross' | 'percent' }[];
  summaryText: React.ReactNode;
  tableData?: { id: string; name: string; area: string; address?: string; pj: string; status: 'Aktif' | 'Tidak Aktif'; phone?: string; condition?: 'Baik' | 'Rusak' | string }[];
  onBack?: () => void;
}

export function SpreadsheetView({ sheetId, title, summaryData, summaryText, tableData: initialData = [], onBack }: SpreadsheetViewProps) {
  const [activeTab, setActiveTab] = useState('Semua Data');
  const [tableData, setTableData] = useState<{ id: string; name: string; area: string; address?: string; pj: string; status: 'Aktif' | 'Tidak Aktif'; phone?: string; condition?: 'Baik' | 'Rusak' | string }[]>(initialData);
  const [dynamicSummary, setDynamicSummary] = useState(summaryData);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasAccessError, setHasAccessError] = useState(false);
  
  const sheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/edit?usp=sharing`;
  
  const fetchLiveData = () => {
    setIsLoading(true);
    setHasAccessError(false);
    Papa.parse(`https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&t=${new Date().getTime()}`, {
      download: true,
      header: false,
      complete: (results) => {
        setIsLoading(false);
        const data = results.data as string[][];
        
        // Cek jika response adalah halaman login HTML dari google
        if (data && data.length > 0 && data[0] && data[0][0] && typeof data[0][0] === 'string' && data[0][0].includes('<!DOCTYPE html>')) {
           setHasAccessError(true);
           return;
        }

        // Temukan baris header yang sebenarnya (yang memiliki kolom 'Nama Pos Kamling' atau miripnya)
        const headerIndex = data.findIndex(row => 
          row && row.some(cell => typeof cell === 'string' && (cell.toLowerCase().includes('nama pos kamling') || cell.toLowerCase().includes('nama poskamling')))
        );

        if (headerIndex !== -1) {
          const headers = data[headerIndex].map(h => typeof h === 'string' ? h.trim() : '');

          
          const parsedData = data.slice(headerIndex + 1)
            .map((row, index) => {
              const obj: any = {};
              headers.forEach((h, i) => {
                if (h) obj[h] = row[i];
              });
              return obj;
            })
            .filter(row => row['Nama Pos Kamling'] || row['Nama Poskamling']) // Basic filtering to skip empty rows
            .map((row: any, index) => ({
               id: row.No || String(index + 1),
               name: row['Nama Pos Kamling'] || row['Nama Poskamling'] || '-',
               area: row.RT ? (row.RT.toString().toLowerCase().includes('rt') ? row.RT : `RT. ${row.RT}`) : '-',
               address: row.Alamat || '-',
               pj: row['Penanggung Jawab'] || '-',
               phone: row['Kontak Person'] || row['No HP'] || row['Nomor HP'] || row['No. HP'] || row['No telp'] || '6281234567890',
               condition: row['Kondisi Pos'] || row.Kondisi || row.Kondisi_Pos || 'Baik',
               status: row.Keterangan === 'Aktif' ? 'Aktif' : 'Tidak Aktif'
            }));
            
          if (parsedData.length > 0) {
             setTableData(parsedData);
             
             const total = parsedData.length;
             const aktif = parsedData.filter(d => d.status === 'Aktif').length;
             const tidakAktif = total - aktif;
             const rasio = total > 0 ? Math.round((aktif / total) * 100) : 0;
             
             setDynamicSummary([
               { label: 'Total Unit Pos', value: String(total), colorScheme: 'blue', icon: 'home' },
               { label: 'Pos Aktif', value: String(aktif), colorScheme: 'green', icon: 'check' },
               { label: 'Tidak Aktif / Idle', value: String(tidakAktif), colorScheme: 'red', icon: 'cross' },
               { label: 'Rasio Operasional', value: `${rasio}%`, colorScheme: 'purple', icon: 'percent' }
             ]);
          }
        }
      },
      error: (error) => {
        console.error('Error fetching data from Google Sheets:', error);
        setIsLoading(false);
      }
    });
  };

  useEffect(() => {
    setDynamicSummary(summaryData);
    setTableData(initialData);
    fetchLiveData();
  }, [sheetId]);

  const getIcon = (type: string, colorClass: string) => {
    switch (type) {
      case 'home': return <Home className={colorClass} size={24} />;
      case 'check': return <CheckCircle2 className={colorClass} size={24} />;
      case 'cross': return <XCircle className={colorClass} size={24} />;
      case 'percent': return <Percent className={colorClass} size={24} />;
      default: return <BarChart3 className={colorClass} size={24} />;
    }
  };

  const getColors = (scheme: string) => {
    switch (scheme) {
      case 'blue': return 'bg-white border-blue-200 text-blue-700 decoration-blue-200';
      case 'green': return 'bg-white border-green-200 text-green-700 decoration-green-200';
      case 'red': return 'bg-white border-red-200 text-red-700 decoration-red-200';
      case 'purple': return 'bg-white border-purple-200 text-purple-700 decoration-purple-200';
      default: return 'bg-white border-slate-200 text-slate-700 decoration-slate-200';
    }
  };

  const getIconColor = (scheme: string) => {
    switch (scheme) {
      case 'blue': return 'text-blue-500';
      case 'green': return 'text-green-500';
      case 'red': return 'text-red-500';
      case 'purple': return 'text-purple-500';
      default: return 'text-slate-500';
    }
  };

  const filteredData = tableData.filter(item => {
    let matchesTab = true;
    if (activeTab === 'Aktif') matchesTab = item.status === 'Aktif';
    if (activeTab === 'Tidak Aktif') matchesTab = item.status === 'Tidak Aktif';
    
    let matchesSearch = true;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      matchesSearch = item.name.toLowerCase().includes(q) 
                      || item.area.toLowerCase().includes(q)
                      || item.pj.toLowerCase().includes(q);
    }
    
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-6">
      {onBack && (
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-medium text-sm w-fit bg-white/50 hover:bg-white pr-4 pl-2 py-1.5 rounded-full border border-slate-200"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </button>
      )}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            <span className="p-2 bg-blue-100 text-blue-600 rounded-xl">
              <Database size={28} />
            </span>
            {title}
          </h2>
          <p className="text-slate-500 mt-2 font-medium">Berdasarkan pemantauan lapangan & database pos kamling terintegrasi.</p>
        </div>
      </div>

      {hasAccessError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm animate-in fade-in slide-in-from-top-2">
          <div className="flex gap-4">
            <div className="bg-red-100 p-2.5 rounded-full text-red-600 shrink-0 h-fit">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h3 className="font-bold text-red-800 text-base">Akses Spreadsheet Ditolak / Dibatasi</h3>
              <div className="text-red-700 text-sm mt-1 leading-relaxed space-y-1">
                <p>Google Spreadsheet <strong>mengunci akses pihak ketiga</strong> karena perlindungan privasi.</p>
                <ul className="list-disc pl-5 mt-1">
                  <li>Pastikan pengaturan <strong>General Access (Akses Umum)</strong> diubah ke <strong>"Anyone with the link" (Siapa saja yang memiliki link)</strong>.</li>
                  <li>Jika Anda menggunakan akun instansi/perusahaan, pastikan Anda <strong>tidak memilih</strong> "Anyone in [Nama Perusahaan]", melainkan opsi publik yaitu "Anyone with the link".</li>
                </ul>
              </div>
            </div>
          </div>
          <button 
            onClick={() => window.open(sheetUrl, '_blank')}
            className="shrink-0 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-xl text-sm transition-colors shadow-sm whitespace-nowrap"
          >
            Buka Pengaturan Sheets
          </button>
        </div>
      )}

      <div className="bg-[#f0f4f8] rounded-3xl p-6 shadow-sm border border-[#dbe6f0]">
        <div className="flex items-center justify-between mb-6 border-b border-[#dbe6f0] pb-4">
          <h3 className="text-lg font-bold text-[#2c3e50] flex items-center gap-2">
            <Activity className="text-[#3498db]" size={20} />
            Status Operasional Area
          </h3>
          <div className="flex items-center gap-3">
             <button
                onClick={fetchLiveData}
                disabled={isLoading}
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 rounded-xl transition-all text-sm font-bold shadow-sm disabled:opacity-50"
             >
               <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
               {isLoading ? 'Memuat...' : 'Refresh'}
             </button>
            <a 
              href={sheetUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white hover:bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-xl transition-all text-sm font-bold shadow-sm hover:-translate-y-0.5"
            >
              <Database size={16} />
              Akses Spreadsheet Asli
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {dynamicSummary.map((item, idx) => {
            const colors = getColors(item.colorScheme).split(' ');
            return (
              <div key={idx} className={`${colors[0]} ${colors[1]} p-5 rounded-2xl border flex flex-col relative overflow-hidden group hover:scale-[1.02] transition-transform shadow-sm`}>
                <div className="mb-3">
                  {getIcon(item.icon, getIconColor(item.colorScheme))}
                </div>
                <span className={`text-[11px] font-bold ${colors[2]} opacity-70 mb-1 uppercase tracking-wider`}>{item.label}</span>
                <span className={`text-3xl font-black ${colors[2]}`}>{item.value}</span>
              </div>
            );
          })}
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#dbe6f0] relative overflow-hidden shadow-sm">
           <div className="absolute top-0 left-0 w-1.5 h-full bg-[#3498db]"></div>
           <h4 className="font-bold text-[#2c3e50] mb-3 flex items-center gap-2">
              <AlertCircle size={18} className="text-[#3498db]"/>
              Ringkasan Analisis
           </h4>
           <div className="text-sm text-[#475569] leading-relaxed font-medium">
             {summaryText}
           </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 border border-slate-200 rounded-2xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all text-slate-800 font-medium"
            placeholder="CARI POS, RT, ALAMAT, ATAU PJ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="bg-slate-50 rounded-2xl p-1.5 flex gap-1 w-full overflow-x-auto border border-[#dbe6f0] shadow-inner mb-4">
          {['Semua Data', 'Aktif', 'Tidak Aktif'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-[#3b5d7c] text-white shadow-md'
                  : 'text-slate-500 hover:text-[#3b5d7c] hover:bg-[#e2eaf2]'
              }`}
            >
              <span className="uppercase tracking-widest text-xs">{tab}</span>
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#dbe6f0] shadow-sm rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#dbe6f0] bg-[#f0f4f8]">
                  <th className="p-5 text-xs font-black text-[#5a768f] uppercase tracking-widest w-24">Unit ID</th>
                  <th className="p-5 text-xs font-black text-[#5a768f] uppercase tracking-widest">Informasi Pos Kamling</th>
                  <th className="p-5 text-xs font-black text-[#5a768f] uppercase tracking-widest">Informasi Wilayah</th>
                  <th className="p-5 text-xs font-black text-[#5a768f] uppercase tracking-widest">Penanggung Jawab</th>
                  <th className="p-5 text-xs font-black text-[#5a768f] uppercase tracking-widest text-center">Kondisi</th>
                  <th className="p-5 text-xs font-black text-[#5a768f] uppercase tracking-widest text-right">Operasional</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-50 hover:bg-blue-50/30 transition-colors">
                    <td className="p-5 align-middle">
                      <span className="text-sm font-bold text-slate-400">#{row.id}</span>
                    </td>
                    <td className="p-5 align-middle">
                      <span className="text-sm font-black text-slate-800 tracking-tight">{row.name}</span>
                    </td>
                    <td className="p-5 align-middle">
                      <div className="flex flex-col items-start gap-1">
                        <div className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
                          {row.area}
                        </div>
                        {row.address && row.address !== '-' && (
                          <span className="text-[11px] text-slate-500 font-medium whitespace-nowrap">
                            {row.address}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-5 align-middle">
                      <div className="flex flex-col items-start gap-2.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px] font-bold">
                            {row.pj.charAt(0) || '?'}
                          </div>
                          <span className="text-sm font-semibold text-slate-700">{row.pj}</span>
                        </div>
                        {row.pj !== '-' && (
                          <a 
                            href={`https://wa.me/${row.phone ? row.phone.replace(/[^0-9]/g, '').replace(/^0/, '62') : '6281234567890'}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors px-2.5 py-1 rounded-md text-[10px] font-bold flex items-center gap-1.5 shrink-0 w-fit"
                            title="Hubungi WhatsApp"
                          >
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                            Hubungi
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="p-5 align-middle text-center">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${
                        (row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak'))?.toLowerCase().includes('baik') 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                          : (row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak'))?.toLowerCase().includes('rusak') || (row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak'))?.toLowerCase().includes('buruk')
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          (row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak'))?.toLowerCase().includes('baik') ? 'bg-emerald-500' : (row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak'))?.toLowerCase().includes('rusak') || (row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak'))?.toLowerCase().includes('buruk') ? 'bg-rose-500' : 'bg-slate-400'
                        }`}></div>
                        <span className="text-xs font-bold">{row.condition || (row.status === 'Aktif' ? 'Baik' : 'Rusak')}</span>
                      </div>
                    </td>
                    <td className="p-5 align-middle text-right">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${
                        row.status === 'Aktif' 
                          ? 'bg-green-50 border-green-200 text-green-700' 
                          : 'bg-red-50 border-red-200 text-red-700'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${row.status === 'Aktif' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <span className="text-[11px] font-bold uppercase tracking-wider">{row.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredData.length === 0 && (
            <div className="p-8 text-center text-slate-500 font-medium">
              Tidak ada data yang sesuai dengan filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
