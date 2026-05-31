import React from 'react';
import { Users, ShieldAlert, Calendar, Clock, ChevronRight, Info, Scale, FileText, Map as MapIcon, ExternalLink, Database, MapPin } from 'lucide-react';
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Menambahkan titik koordinat sesuai letak di peta (Swarga Bara, Singa Gembara, Teluk Lingga, Sangatta Utara)
const posPoints = [
  { id: 1, name: "Pos Kamling Swarga Bara", lat: 0.537, lng: 117.513, active: true },
  { id: 2, name: "Pos Kamling Swarga Bara", lat: 0.543, lng: 117.511, active: true },
  { id: 3, name: "Pos Kamling Swarga Bara", lat: 0.515, lng: 117.518, active: true },
  { id: 4, name: "Pos Kamling Swarga Bara", lat: 0.531, lng: 117.506, active: true },
  { id: 5, name: "Pos Kamling Swarga Bara", lat: 0.538, lng: 117.501, active: true },
  { id: 6, name: "Pos Kamling Swarga Bara", lat: 0.527, lng: 117.518, active: true },
  { id: 7, name: "Pos Kamling Swarga Bara", lat: 0.542, lng: 117.513, active: true },
  { id: 8, name: "Pos Kamling Swarga Bara", lat: 0.54, lng: 117.502, active: true },
  { id: 9, name: "Pos Kamling Swarga Bara", lat: 0.523, lng: 117.519, active: true },
  { id: 10, name: "Pos Kamling Swarga Bara", lat: 0.525, lng: 117.517, active: false },
  { id: 11, name: "Pos Kamling Swarga Bara", lat: 0.52, lng: 117.515, active: false },
  { id: 12, name: "Pos Kamling Swarga Bara", lat: 0.518, lng: 117.517, active: false },
  { id: 13, name: "Pos Kamling Swarga Bara", lat: 0.539, lng: 117.505, active: false },
  { id: 14, name: "Pos Kamling Swarga Bara", lat: 0.539, lng: 117.516, active: false },
  { id: 15, name: "Pos Kamling Swarga Bara", lat: 0.537, lng: 117.508, active: false },
  { id: 16, name: "Pos Kamling Swarga Bara", lat: 0.528, lng: 117.501, active: false },
  { id: 17, name: "Pos Kamling Swarga Bara", lat: 0.511, lng: 117.519, active: false },
  { id: 18, name: "Pos Kamling Swarga Bara", lat: 0.528, lng: 117.512, active: false },
  { id: 19, name: "Pos Kamling Swarga Bara", lat: 0.522, lng: 117.506, active: false },
  { id: 20, name: "Pos Kamling Swarga Bara", lat: 0.521, lng: 117.517, active: false },
  { id: 21, name: "Pos Kamling Swarga Bara", lat: 0.534, lng: 117.505, active: false },
  { id: 22, name: "Pos Kamling Swarga Bara", lat: 0.544, lng: 117.514, active: false },
  { id: 23, name: "Pos Kamling Swarga Bara", lat: 0.514, lng: 117.519, active: false },
  { id: 24, name: "Pos Kamling Swarga Bara", lat: 0.523, lng: 117.511, active: false },
  { id: 25, name: "Pos Kamling Singa Gembara", lat: 0.535, lng: 117.528, active: false },
  { id: 26, name: "Pos Kamling Singa Gembara", lat: 0.538, lng: 117.524, active: false },
  { id: 27, name: "Pos Kamling Singa Gembara", lat: 0.525, lng: 117.523, active: false },
  { id: 28, name: "Pos Kamling Singa Gembara", lat: 0.534, lng: 117.523, active: false },
  { id: 29, name: "Pos Kamling Singa Gembara", lat: 0.529, lng: 117.522, active: false },
  { id: 30, name: "Pos Kamling Singa Gembara", lat: 0.543, lng: 117.524, active: false },
  { id: 31, name: "Pos Kamling Singa Gembara", lat: 0.53, lng: 117.531, active: false },
  { id: 32, name: "Pos Kamling Singa Gembara", lat: 0.541, lng: 117.523, active: false },
  { id: 33, name: "Pos Kamling Singa Gembara", lat: 0.527, lng: 117.524, active: false },
  { id: 34, name: "Pos Kamling Teluk Lingga", lat: 0.518, lng: 117.56, active: true },
  { id: 35, name: "Pos Kamling Teluk Lingga", lat: 0.502, lng: 117.529, active: true },
  { id: 36, name: "Pos Kamling Teluk Lingga", lat: 0.511, lng: 117.526, active: true },
  { id: 37, name: "Pos Kamling Teluk Lingga", lat: 0.508, lng: 117.558, active: true },
  { id: 38, name: "Pos Kamling Teluk Lingga", lat: 0.512, lng: 117.545, active: true },
  { id: 39, name: "Pos Kamling Teluk Lingga", lat: 0.516, lng: 117.545, active: true },
  { id: 40, name: "Pos Kamling Teluk Lingga", lat: 0.515, lng: 117.525, active: true },
  { id: 41, name: "Pos Kamling Teluk Lingga", lat: 0.505, lng: 117.55, active: true },
  { id: 42, name: "Pos Kamling Teluk Lingga", lat: 0.506, lng: 117.533, active: true },
  { id: 43, name: "Pos Kamling Teluk Lingga", lat: 0.516, lng: 117.53, active: false },
  { id: 44, name: "Pos Kamling Teluk Lingga", lat: 0.514, lng: 117.533, active: false },
  { id: 45, name: "Pos Kamling Teluk Lingga", lat: 0.514, lng: 117.529, active: false },
  { id: 46, name: "Pos Kamling Teluk Lingga", lat: 0.504, lng: 117.535, active: false },
  { id: 47, name: "Pos Kamling Teluk Lingga", lat: 0.505, lng: 117.528, active: false },
  { id: 48, name: "Pos Kamling Teluk Lingga", lat: 0.507, lng: 117.534, active: false },
  { id: 49, name: "Pos Kamling Teluk Lingga", lat: 0.508, lng: 117.526, active: false },
  { id: 50, name: "Pos Kamling Teluk Lingga", lat: 0.517, lng: 117.523, active: false },
  { id: 51, name: "Pos Kamling Sangatta Utara", lat: 0.478, lng: 117.531, active: true },
  { id: 52, name: "Pos Kamling Sangatta Utara", lat: 0.482, lng: 117.522, active: true },
  { id: 53, name: "Pos Kamling Sangatta Utara", lat: 0.484, lng: 117.521, active: true },
  { id: 54, name: "Pos Kamling Sangatta Utara", lat: 0.494, lng: 117.53, active: true },
  { id: 55, name: "Pos Kamling Sangatta Utara", lat: 0.487, lng: 117.528, active: true },
  { id: 56, name: "Pos Kamling Sangatta Utara", lat: 0.48, lng: 117.531, active: true },
  { id: 57, name: "Pos Kamling Sangatta Utara", lat: 0.496, lng: 117.514, active: true },
  { id: 58, name: "Pos Kamling Sangatta Utara", lat: 0.485, lng: 117.545, active: true },
  { id: 59, name: "Pos Kamling Sangatta Utara", lat: 0.496, lng: 117.518, active: true },
  { id: 60, name: "Pos Kamling Sangatta Utara", lat: 0.498, lng: 117.512, active: true },
  { id: 61, name: "Pos Kamling Sangatta Utara", lat: 0.488, lng: 117.521, active: true },
  { id: 62, name: "Pos Kamling Sangatta Utara", lat: 0.494, lng: 117.532, active: true },
  { id: 63, name: "Pos Kamling Sangatta Utara", lat: 0.492, lng: 117.533, active: true },
  { id: 64, name: "Pos Kamling Sangatta Utara", lat: 0.494, lng: 117.511, active: true },
  { id: 65, name: "Pos Kamling Sangatta Utara", lat: 0.482, lng: 117.514, active: true },
  { id: 66, name: "Pos Kamling Sangatta Utara", lat: 0.495, lng: 117.535, active: false },
  { id: 67, name: "Pos Kamling Sangatta Utara", lat: 0.486, lng: 117.522, active: false },
  { id: 68, name: "Pos Kamling Sangatta Utara", lat: 0.492, lng: 117.526, active: false },
  { id: 69, name: "Pos Kamling Sangatta Utara", lat: 0.48, lng: 117.523, active: false },
  { id: 70, name: "Pos Kamling Sangatta Utara", lat: 0.484, lng: 117.517, active: false },
  { id: 71, name: "Pos Kamling Sangatta Utara", lat: 0.489, lng: 117.518, active: false },
  { id: 72, name: "Pos Kamling Sangatta Utara", lat: 0.488, lng: 117.542, active: false },
  { id: 73, name: "Pos Kamling Sangatta Utara", lat: 0.497, lng: 117.535, active: false },
  { id: 74, name: "Pos Kamling Sangatta Utara", lat: 0.491, lng: 117.512, active: false },
  { id: 75, name: "Pos Kamling Sangatta Utara", lat: 0.492, lng: 117.528, active: false },
  { id: 76, name: "Pos Kamling Sangatta Utara", lat: 0.485, lng: 117.556, active: false },
  { id: 77, name: "Pos Kamling Sangatta Utara", lat: 0.493, lng: 117.513, active: false },
  { id: 78, name: "Pos Kamling Sangatta Utara", lat: 0.488, lng: 117.511, active: false },
  { id: 79, name: "Pos Kamling Sangatta Utara", lat: 0.495, lng: 117.525, active: false },
  { id: 80, name: "Pos Kamling Sangatta Utara", lat: 0.484, lng: 117.533, active: false },
  { id: 81, name: "Pos Kamling Sangatta Utara", lat: 0.486, lng: 117.536, active: false },
  { id: 82, name: "Pos Kamling Sangatta Utara", lat: 0.498, lng: 117.519, active: false },
  { id: 83, name: "Pos Kamling Sangatta Utara", lat: 0.485, lng: 117.512, active: false },
  { id: 84, name: "Pos Kamling Sangatta Utara", lat: 0.487, lng: 117.517, active: false },
  { id: 85, name: "Pos Kamling Sangatta Utara", lat: 0.484, lng: 117.526, active: false },
  { id: 86, name: "Pos Kamling Sangatta Utara", lat: 0.488, lng: 117.562, active: false },
  { id: 87, name: "Pos Kamling Sangatta Utara", lat: 0.491, lng: 117.519, active: false },
  { id: 88, name: "Pos Kamling Sangatta Utara", lat: 0.49, lng: 117.558, active: false }
];

export function Dashboard({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">SIPANDU</h1>
        <h2 className="text-[20px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mt-3">Sistem Informasi Pemetaan dan Data Poskamling Terpadu</h2>
        <p className="text-[15px] text-blue-800 font-medium max-w-5xl mx-auto leading-relaxed mt-4 px-4 md:px-12">
          Platform digital internal Bidang Perlindungan Masyarakat dan Bina Aparatur Satpol PP<br className="hidden md:block" />
          Kabupaten Kutai Timur yang berfungsi untuk mengintegrasikan serta mempermudah<br className="hidden md:block" />
          akses data dan informasi Pos Kamling secara cepat, tepat, dan efisien.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="bg-[#aabedd] border border-[#aabedd] rounded-2xl p-6 shadow-sm flex flex-col gap-4 h-full">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/50 p-2.5 rounded-xl text-[#053e53] shrink-0">
              <Scale size={24} />
            </div>
            <h3 className="font-bold text-lg text-[#053e53]">Dasar Hukum</h3>
          </div>
          <p className="text-sm text-[#053e53] leading-relaxed font-['Times_New_Roman']">
            Beberapa regulasi yang menjadi dasar mendukung keberadaan Pos Kamling dapat dirujuk pada peraturan yang mengatur fungsi penegakan ketertiban umum dan perlindungan masyarakat antara lain:
          </p>
          <div className="space-y-2 mt-auto">
            <a href="https://peraturan.bpk.go.id/Details/77284/pp-no-16-tahun-2018" target="_blank" rel="noopener noreferrer" className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-white/40 bg-white/40 p-4 shadow-md transition-all duration-300 hover:bg-white/60 hover:-translate-y-0.5">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/50 ring-1 ring-white/60 transition-colors duration-300 group-hover:bg-white/80">
                  <FileText size={18} className="text-[#053e53] opacity-70 transition-colors duration-300 group-hover:opacity-100" />
                </div>
                <span className="text-sm font-semibold tracking-wide text-[#053e53] transition-colors duration-300">Peraturan Pemerintah Nomor 16 Tahun 2018</span>
              </div>
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white">
                <ChevronRight size={18} className="text-[#053e53] opacity-70 transition-colors duration-300 group-hover:opacity-100" />
              </div>
            </a>
            <a href="https://peraturan.bpk.go.id/Details/143373/permendagri-no-26-tahun-2020" target="_blank" rel="noopener noreferrer" className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-white/40 bg-white/40 p-4 shadow-md transition-all duration-300 hover:bg-white/60 hover:-translate-y-0.5">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/50 ring-1 ring-white/60 transition-colors duration-300 group-hover:bg-white/80">
                  <FileText size={18} className="text-[#053e53] opacity-70 transition-colors duration-300 group-hover:opacity-100" />
                </div>
                <span className="text-sm font-semibold tracking-wide text-[#053e53] transition-colors duration-300">Permendagri Nomor 26 Tahun 2020</span>
              </div>
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white">
                <ChevronRight size={18} className="text-[#053e53] opacity-70 transition-colors duration-300 group-hover:opacity-100" />
              </div>
            </a>
            <a href="https://peraturan.bpk.go.id/Details/280631/permendagri-no-11-tahun-2023" target="_blank" rel="noopener noreferrer" className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-white/40 bg-white/40 p-4 shadow-md transition-all duration-300 hover:bg-white/60 hover:-translate-y-0.5">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/50 ring-1 ring-white/60 transition-colors duration-300 group-hover:bg-white/80">
                  <FileText size={18} className="text-[#053e53] opacity-70 transition-colors duration-300 group-hover:opacity-100" />
                </div>
                <span className="text-sm font-semibold tracking-wide text-[#053e53] transition-colors duration-300">Permendagri Nomor 11 Tahun 2023</span>
              </div>
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/50 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white">
                <ChevronRight size={18} className="text-[#053e53] opacity-70 transition-colors duration-300 group-hover:opacity-100" />
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Kecamatan Info */}
      <div className="mb-6 border-b-2 border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-slate-100 p-2.5 rounded-xl text-slate-700">
            <MapPin size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Wilayah Sangatta Utara</h2>
            <p className="text-slate-500 font-medium">Informasi Pos Kamling di 4 Desa Induk Wilayah Sangatta Utara</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Database className="text-blue-500" />} 
          title="Desa Singa Gembara" 
          value="9 Pos" 
          trend="Lihat Data Lengkap"
          color="blue"
          onClick={() => onNavigate('data-1')}
        />
        <StatCard 
          icon={<Database className="text-orange-500" />} 
          title="Desa Teluk Lingga" 
          value="17 Pos" 
          trend="Lihat Data Lengkap"
          color="orange"
          onClick={() => onNavigate('data-2')}
        />
        <StatCard 
          icon={<Database className="text-green-500" />} 
          title="Desa Sangatta Utara" 
          value="38 Pos" 
          trend="Lihat Data Lengkap"
          color="green"
          onClick={() => onNavigate('data-3')}
        />
        <StatCard 
          icon={<Database className="text-purple-500" />} 
          title="Desa Swarga Bara" 
          value="24 Pos" 
          trend="Lihat Data Lengkap"
          color="purple"
          onClick={() => onNavigate('data-4')}
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Peta Persebaran Pos Kamling */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                <MapIcon size={20} />
              </div>
              <h2 className="text-lg font-bold text-slate-800">Peta Persebaran</h2>
            </div>
            <a 
              href="https://maps.google.com/maps?q=Sangatta,+Kabupaten+Kutai+Timur" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[13px] font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              Buka Maps
              <ExternalLink size={14} />
            </a>
          </div>
          <div className="flex-1 w-full min-h-[400px] rounded-xl overflow-hidden border border-slate-200 relative bg-slate-50 z-10">
            <div className="absolute top-4 right-4 z-[400] bg-white rounded-lg shadow-md border border-slate-200 p-3">
              <div className="text-xs font-bold text-slate-800 mb-2 border-b border-slate-100 pb-1">Keterangan</div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#22c55e] border border-[#15803d]"></div>
                  <span className="text-xs font-medium text-slate-600">Pos Kamling Aktif</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#b91c1c]"></div>
                  <span className="text-xs font-medium text-slate-600">Pos Kamling Tidak Aktif</span>
                </div>
              </div>
            </div>
            <MapContainer 
              center={[0.510, 117.535]} 
              zoom={13} 
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {posPoints.map((pos) => (
                <CircleMarker 
                  key={pos.id} 
                  center={[pos.lat, pos.lng]} 
                  radius={7}
                  pathOptions={{ 
                    color: pos.active ? '#15803d' : '#b91c1c', 
                    fillColor: pos.active ? '#22c55e' : '#ef4444', 
                    fillOpacity: 1,
                    weight: 1.5
                  }}
                >
                  <Popup>
                    <div className="font-semibold text-slate-800">{pos.name}</div>
                    <div className="text-xs font-medium mt-1 flex items-center gap-1.5">
                      Status: 
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold text-white ${pos.active ? 'bg-green-500' : 'bg-red-500'}`}>
                        {pos.active ? 'Aktif' : 'Tidak Aktif'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1.5 pt-1.5 border-t border-slate-100">Koordinat: {pos.lat.toFixed(4)}, {pos.lng.toFixed(4)}</div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
          
          <div className="mt-5 bg-blue-50/70 border border-blue-200/60 rounded-xl p-4.5">
            <h3 className="text-[15px] font-bold text-blue-900 mb-3 flex items-center justify-between">
              Ringkasan Keseluruhan Wilayah
              <span className="text-xs font-normal text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">4 Desa/Kelurahan</span>
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-3 border border-blue-100 shadow-sm flex flex-col justify-center items-center">
                 <span className="text-xs font-medium text-slate-500 mb-1">Total Keseluruhan</span>
                 <span className="text-xl font-black text-blue-700">88</span>
              </div>
              <div className="bg-white rounded-lg p-3 border border-green-100 shadow-sm flex flex-col justify-center items-center">
                 <span className="text-xs font-medium text-slate-500 mb-1">Total Aktif</span>
                 <span className="text-xl font-black text-green-600">33</span>
              </div>
              <div className="bg-white rounded-lg p-3 border border-red-100 shadow-sm flex flex-col justify-center items-center">
                 <span className="text-xs font-medium text-slate-500 mb-1">Total Tidak Aktif</span>
                 <span className="text-xl font-black text-red-600">55</span>
              </div>
            </div>
          </div>

          <div className="mt-5 bg-amber-50/70 border border-amber-200/60 rounded-xl p-4.5 transition-all hover:bg-amber-50">
            <div className="flex items-start gap-4">
              <div className="bg-amber-100/80 p-2.5 rounded-xl text-amber-600 shrink-0 mt-0.5 shadow-sm border border-amber-200/50">
                <ShieldAlert size={20} />
              </div>
              <div className="flex-1">
                <h3 className="text-[15px] font-bold text-amber-900 mb-2.5">Peringatan Kawasan Rawan</h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <div className="bg-white/70 rounded-lg p-3 border border-amber-100 shadow-sm transition-colors hover:bg-white relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                    <div className="text-[13px] font-bold text-slate-800 mb-1 ml-1.5">Desa Singa Gembara <span className="text-red-500 text-[11px] font-bold px-1.5 py-0.5 rounded bg-red-50 ml-1">Kritis</span></div>
                    <div className="text-[12px] text-slate-600 ml-1.5 leading-relaxed">Tingkat kerawanan sangat tinggi, ada 9 lokasi (100%) tanpa pengawasan rutin.</div>
                  </div>
                  <div className="bg-white/70 rounded-lg p-3 border border-amber-100 shadow-sm transition-colors hover:bg-white relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
                    <div className="text-[13px] font-bold text-slate-800 mb-1 ml-1.5">Desa Sangatta Utara</div>
                    <div className="text-[12px] text-slate-600 ml-1.5 leading-relaxed">Berisiko tinggi gangguan keamanan. Padat penduduk, namun 23 dari total 38 pos terbengkalai.</div>
                  </div>
                  <div className="bg-white/70 rounded-lg p-3 border border-amber-100 shadow-sm transition-colors hover:bg-white relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-400"></div>
                    <div className="text-[13px] font-bold text-slate-800 mb-1 ml-1.5">Desa Swarga Bara</div>
                    <div className="text-[12px] text-slate-600 ml-1.5 leading-relaxed">Cukup rawan di area utara. Hanya 9 pos aktif, sementara 15 pos lainnya tidak beroperasi.</div>
                  </div>
                  <div className="bg-white/70 rounded-lg p-3 border border-amber-100 shadow-sm transition-colors hover:bg-white relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-300"></div>
                    <div className="text-[13px] font-bold text-slate-800 mb-1 ml-1.5">Desa Teluk Lingga</div>
                    <div className="text-[12px] text-slate-600 ml-1.5 leading-relaxed">Kerawanan sedang. Mayoritas beroperasi baik, namun ada celah keamanan di 8 titik yang non-aktif.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-5 leading-relaxed">
            Peta interaktif di atas menampilkan sebaran lokasi Pos Kamling di wilayah Kutai Timur. Klik pada setiap titik (marker) untuk melihat informasi detail mengenai nama pos dan titik koordinat spesifik.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, trend, color, onClick }: any) {
  const bgColors: any = {
    blue: 'bg-blue-50',
    orange: 'bg-orange-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
  };
  
  return (
    <button 
      onClick={onClick}
      className="text-left w-full bg-slate-900 text-white p-5 rounded-2xl shadow-md border-2 border-slate-800 relative xl overflow-hidden group hover:border-slate-600 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-20 transition-opacity duration-300 group-hover:opacity-40 ${bgColors[color]}`}></div>
      <div className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold mt-1 group-hover:text-white transition-colors">{value}</p>
      <div className="flex items-center gap-1 mt-3">
        <span className={`text-[11px] font-semibold tracking-wide ${color === 'blue' ? 'text-blue-400' : color === 'orange' ? 'text-orange-400' : color === 'green' ? 'text-green-400' : 'text-purple-400'} group-hover:underline`}>{trend}</span>
        <ChevronRight size={14} className="text-slate-500 group-hover:translate-x-1 group-hover:text-white transition-all" />
      </div>
    </button>
  );
}