import React from 'react';
import { Scale } from 'lucide-react';

export function LegalBasis() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
          <Scale className="text-blue-600 h-8 w-8" />
          Dasar Hukum
        </h1>
        <p className="text-slate-500 mt-1 font-medium">Landasan hukum penyelenggaraan Pos Kamling dan SIPANDU</p>
      </div>
      
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">Peraturan dan Kebijakan Terkait</h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="text-blue-500 font-bold mt-1">•</span>
              <div>
                <strong className="text-slate-800 block">Undang-Undang Nomor 2 Tahun 2002</strong>
                <span className="text-slate-600 block">Tentang Kepolisian Negara Republik Indonesia. Pasal 14 ayat (1) huruf c menyebutkan bahwa Polri bertugas membina masyarakat untuk meningkatkan partisipasi masyarakat, kesadaran hukum masyarakat serta ketaatan warga masyarakat terhadap hukum dan peraturan perundang-undangan.</span>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-500 font-bold mt-1">•</span>
              <div>
                <strong className="text-slate-800 block">Peraturan Kepala Kepolisian Negara Republik Indonesia Nomor 23 Tahun 2007</strong>
                <span className="text-slate-600 block">Tentang Sistem Keamanan Lingkungan (Siskamling). Mengatur bahwa Siskamling bertujuan untuk menciptakan situasi dan kondisi yang aman, tertib, dan tentram di lingkungan masing-masing.</span>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-500 font-bold mt-1">•</span>
              <div>
                <strong className="text-slate-800 block">Peraturan Pemerintah Daerah</strong>
                <span className="text-slate-600 block">Terkait ketertiban umum dan keamanan masyarakat di tingkat kabupaten/kota, dengan memfasilitasi peran serta warga secara swakarsa dalam menjaga wilayahnya melalui siskamling dan integrasi pelaporan digital.</span>
              </div>
            </li>
          </ul>
        </div>
        
        <div className="pt-4">
           <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">Apa Itu SIPANDU?</h3>
           <p className="text-slate-600 leading-relaxed">
             <strong className="text-slate-800">SIPANDU (Sistem Pintar Pos Kamling Terpadu)</strong> merupakan sistem berbasis teknologi digital yang dirancang untuk mengintegrasikan informasi, jadwal jaga, pelaporan kejadian, dan pendataan Pos Keamanan Lingkungan (Pos Kamling) yang beroperasi di wilayah kecamatan dan desa.
           </p>
           <p className="text-slate-600 leading-relaxed mt-3">
             Sistem ini tidak menggantikan peran swakarsa masyarakat, namun <strong className="text-blue-600 font-semibold">mendukung kemudahan rekapitulasi data secara real-time</strong>. Mulai dari pemantauan titik lokasi pos, daftar pos yang aktif atau tidak aktif, hingga melihat penjadwalan maupun ringkasan laporan gangguan kamtibmas dari warga yang bertugas.
           </p>
        </div>
      </div>
    </div>
  );
}
