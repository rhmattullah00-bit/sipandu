import React from 'react';

export function Schedules() {
  const schedules = [
    { day: "Senin", group: "Regu 1", members: ["Pak RT (Ketua)", "Andi", "Tono", "Supri"] },
    { day: "Selasa", group: "Regu 2", members: ["Pak RW (Ketua)", "Joko", "Doni", "Rian"] },
    { day: "Rabu", group: "Regu 3", members: ["Budi Santoso (Ketua)", "Wahyu", "Heri", "Dika", "Anton"] },
    { day: "Kamis", group: "Regu 4", members: ["Hasan (Ketua)", "Fahmi", "Gilang", "Rangga"] },
    { day: "Jumat", group: "Regu 5", members: ["Ustadz Ali (Ketua)", "Hanif", "Fikri", "Zaki"] },
    { day: "Sabtu", group: "Regu 6", members: ["Agus (Ketua)", "Danu", "Galih", "Bayu"] },
    { day: "Minggu", group: "Regu 7", members: ["Samsul (Ketua)", "Reza", "Pandu", "Kemal"] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Jadwal Ronda Mingguan</h1>
        <p className="text-sm text-slate-500">Daftar regu yang bertugas sesuai jadwal</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 text-sm font-semibold text-slate-700">Hari</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-700">Regu</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-700">Anggota</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 font-medium text-slate-800">{s.day}</td>
                  <td className="py-4 px-6 text-slate-600">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                      {s.group}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-600">
                    <div className="flex flex-wrap gap-2">
                      {s.members.map((m, mIdx) => (
                        <span key={mIdx} className="bg-white border border-slate-200 px-2 py-1 rounded text-xs">
                          {m}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
