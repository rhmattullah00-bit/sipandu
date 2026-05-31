import React, { useState } from 'react';
import { Home, Scale, Calendar, FileText, Menu, X, Shield, Database, Lock, User, Eye, EyeOff, MapPin, Map as MapIcon } from 'lucide-react';
import { Dashboard } from './pages/Dashboard';
import { LegalBasis } from './pages/LegalBasis';
import { DataPosKamling } from './pages/DataPosKamling';
import { DistributionMap } from './pages/DistributionMap';
import { CCTV } from './pages/CCTV';
import { Schedules } from './pages/Schedules';
import { Reports } from './pages/Reports';
import { SpreadsheetView } from './pages/SpreadsheetView';

import Papa from 'papaparse';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [pendingTab, setPendingTab] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleNavigate = (tab: string) => {
    if (['data-1', 'data-2', 'data-3', 'data-4'].includes(tab)) {
      setPendingTab(tab);
      setShowLoginModal(true);
    } else {
      setActiveTab(tab);
      setMobileMenuOpen(false);
      setIsAuthenticated(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setLoginError(false);

    if (username.toLowerCase() === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      setShowLoginModal(false);
      setActiveTab(pendingTab);
      setUsername('');
      setPassword('');
      setIsVerifying(false);
      setLoginError(false);
      return;
    }

    Papa.parse(`https://docs.google.com/spreadsheets/d/e/2PACX-1vQN2qXiR_PR4kU8_0TduB07K-t3QfMn35XeTdFWry8riFrFio1ZZTqQ_lceEvbzL2xUqzsEGLagFh4A/pub?output=csv&t=${new Date().getTime()}`, {
      download: true,
      header: true,
      complete: (results) => {
        setIsVerifying(false);
        
        // Periksa apakah Google mengembalikan halaman login HTML
        const isHtml = results.data.length > 0 && 
            Object.keys(results.data[0]).some(k => k.toLowerCase().includes('!doctype') || k.toLowerCase().includes('html'));
            
        if (isHtml || results.errors.length > 0 && results.data.length === 0) {
           setLoginError(true);
           alert('Gagal mengambil data akun. Google Sheets meminta login atau tidak dipublikasikan dengan benar.\n\nCara memperbaiki:\n1. Buka Google Spreadsheet\n2. Klik "File" > "Bagikan" > "Publikasikan ke web"\n3. Ubah seluruh dokumen menjadi "Nilai yang dipisahkan koma (.csv)"\n4. Klik "Publikasikan"\n\nSementara gunakan username: admin dan password: admin123');
           return;
        }

        const data = results.data as any[];
        
        const isValid = data.find(row => {
          const uStr = username.trim().toLowerCase();
          const rowU = (row.username || row.Username || row.nama || row.Nama || '').trim().toLowerCase();
          const rowP = (row.password || row.Password || '').trim();
          return rowU === uStr && rowP === password;
        });

        if (isValid) {
          setIsAuthenticated(true);
          setShowLoginModal(false);
          setActiveTab(pendingTab);
          setUsername('');
          setPassword('');
          setLoginError(false);
        } else {
          setLoginError(true);
        }
      },
      error: () => {
        setIsVerifying(false);
        setLoginError(true);
        alert('Gagal memverifikasi data. Pastikan spreadsheet telah di-"Publikasikan ke web" dengan format CSV.');
      }
    });
  };

  const navigation = [
    { id: 'dashboard', name: 'Beranda', icon: Home },
    { id: 'dasar-hukum', name: 'Dasar Hukum', icon: Scale },
    { id: 'data-pos', name: 'Data Pos Kamling', icon: MapPin },
    { id: 'peta-sebaran', name: 'Peta Sebaran', icon: MapIcon },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard onNavigate={handleNavigate} />;
      case 'dasar-hukum': return <LegalBasis />;
      case 'data-pos': return <DataPosKamling onNavigate={handleNavigate} />;
      case 'peta-sebaran': return <DistributionMap />;
      case 'data-1': 
        return <SpreadsheetView 
          onBack={() => handleNavigate('dashboard')}
          sheetId="1BCjHgu2EFSxDWyZsUMIRQ0t0ixhWEj--AnwUU-36fdw" 
          title="Data Pos: Desa Singa Gembara"
          summaryData={[
            { label: 'Total Unit Pos', value: '9', colorScheme: 'blue', icon: 'home' },
            { label: 'Pos Aktif', value: '0', colorScheme: 'green', icon: 'check' },
            { label: 'Tidak Aktif / Idle', value: '9', colorScheme: 'red', icon: 'cross' },
            { label: 'Rasio Operasional', value: '0%', colorScheme: 'purple', icon: 'percent' }
          ]}
          summaryText={<p>Wilayah <strong>Desa Singa Gembara</strong> berada pada status keamanan Kritis. Dari total <strong>9 unit Pos Kamling</strong> yang terdaftar dalam database, tidak ada (0) pos yang beroperasi. Tingkat kerawanan di wilayah ini sangat tinggi karena mayoritas pos tidak aktif, sehingga banyak area pemukiman yang luput dari pengawasan dan penjagaan malam rutin.</p>}
          tableData={[
            { id: '1', name: 'Pos Kamling RT. 01', area: 'RT. 01', pj: 'Iriyana', condition: 'Baik', status: 'Tidak Aktif', phone: '082293606087' },
            { id: '2', name: 'Pos Kamling RT. 03', area: 'RT. 03', pj: 'Abu Talib', condition: 'Baik', status: 'Tidak Aktif', phone: '081350817666' },
            { id: '3', name: 'Pos Kamling RT. 06', area: 'RT. 06', pj: 'Agussalim', condition: 'Baik', status: 'Tidak Aktif', phone: '085250361656' },
            { id: '4', name: 'Pos Kamling RT. 11', area: 'RT. 11', pj: 'Najmawati', condition: 'Baik', status: 'Tidak Aktif', phone: '082192232007' },
            { id: '5', name: 'Pos Kamling RT. 14', area: 'RT. 14', pj: 'Daniel', condition: 'Rusak', status: 'Tidak Aktif', phone: '081348157600' },
            { id: '6', name: 'Pos Kamling RT. 18', area: 'RT. 18', pj: 'Jhon', condition: 'Baik', status: 'Tidak Aktif', phone: '08115412554' },
            { id: '7', name: 'Pos Kamling RT. 26', area: 'RT. 26', pj: 'Muslah Rampean', condition: 'Rusak', status: 'Tidak Aktif', phone: '081254552175' },
            { id: '8', name: 'Pos Kamling RT. 26', area: 'RT. 26', pj: 'Muslah Rampean', condition: 'Rusak', status: 'Tidak Aktif', phone: '081254552175' },
            { id: '9', name: 'Pos Kamling RT. 36', area: 'RT. 36', pj: 'Marthen', condition: 'Rusak', status: 'Tidak Aktif', phone: '081350634387' }
          ]}
        />;
      case 'data-2': 
        return <SpreadsheetView 
          onBack={() => handleNavigate('dashboard')}
          sheetId="1-FzyXnGAam8awbHCoqSpRlR3cU5OGx6PxVcsm0C_K-c" 
          title="Data Pos: Desa Teluk Lingga"
          summaryData={[
            { label: 'Total Unit Pos', value: '17', colorScheme: 'blue', icon: 'home' },
            { label: 'Pos Aktif', value: '9', colorScheme: 'green', icon: 'check' },
            { label: 'Tidak Aktif / Idle', value: '8', colorScheme: 'red', icon: 'cross' },
            { label: 'Rasio Operasional', value: '53%', colorScheme: 'purple', icon: 'percent' }
          ]}
          summaryText={<p>Tingkat operasional Pos Kamling di <strong>Desa Teluk Lingga</strong> terpantau <strong>(53%)</strong>, dengan 9 pos aktif. Terdapat sejumlah pos yang telah optimal menjalankan peran penjagaan malam. Namun, masih ada 8 titik yang non-aktif. Tingkat kerawanan berada pada level sedang; mayoritas wilayah beroperasi baik, namun celah keamanan di 8 titik padat yang non-aktif tetap perlu diwaspadai.</p>}
          tableData={[
            { id: '1', name: 'Pos Kamling RT. 04', area: 'RT. 04', address: 'Jl. Cendrawasih ', pj: 'Frans Wakar', condition: 'Baik', status: 'Aktif', phone: '085392106295' },
            { id: '2', name: 'Pos Kamling RT. 04', area: 'RT. 04', address: 'Jl. Cendrawasih', pj: 'Frans Wakar', condition: 'Baik', status: 'Aktif', phone: '085392106295' },
            { id: '3', name: 'Pos Kamling RT. 09', area: 'RT. 09', address: 'Gg. Nusantara 1', pj: 'Blasius ', condition: 'Baik', status: 'Tidak Aktif', phone: '08135038004' },
            { id: '4', name: 'Pos Kamling RT. 12', area: 'RT. 12', address: 'Gg. Garuda 1', pj: 'Mansyur', condition: 'Baik', status: 'Aktif', phone: '082156372838' },
            { id: '5', name: 'Pos Kamling RT. 13', area: 'RT. 13', address: 'Gg. Bone 2 No. 73', pj: 'Landri', condition: 'Baik', status: 'Aktif', phone: '08125368232' },
            { id: '6', name: 'Pos Kamling RT. 15', area: 'RT. 15', address: 'Gg. Swadaya', pj: 'Firman', condition: 'Baik', status: 'Tidak Aktif', phone: '085347325448' },
            { id: '7', name: 'Pos Kamling RT. 18', area: 'RT. 18', address: 'Gg. Lestari', pj: 'Agustinus', condition: 'Rusak', status: 'Tidak Aktif', phone: '081350445537' },
            { id: '8', name: 'Pos Kamling RT. 19', area: 'RT. 19', address: 'Gg. Kenangan Belakang Sekretariat Rukun Kematian', pj: 'Nurkholis', condition: 'Baik', status: 'Aktif', phone: '081346216542' },
            { id: '9', name: 'Pos Kamling RT. 22', area: 'RT. 22', address: 'Gg. Rejeki Poros', pj: 'Sunarmi', condition: 'Baik', status: 'Tidak Aktif', phone: '085250108339' },
            { id: '10', name: 'Pos Kamling RT. 24', area: 'RT. 24', address: 'Gg. Sankis Poros', pj: 'Achmad Jayadi', condition: 'Baik', status: 'Tidak Aktif', phone: '08125823116' },
            { id: '11', name: 'Pos Kamling RT. 28', area: 'RT. 28', address: 'Perumahan GPL Munthe', pj: 'Imam', condition: 'Baik', status: 'Aktif', phone: '08125380984' },
            { id: '12', name: 'Pos Kamling RT. 34', area: 'RT. 34', address: 'Gg. Rahmat dalam', pj: 'Suwarno', condition: 'Baik', status: 'Aktif', phone: '085250412906' },
            { id: '13', name: 'Pos Kamling RT. 44', area: 'RT. 44', address: 'Gg. Banjar', pj: 'M. Yani', condition: 'Baik', status: 'Tidak Aktif', phone: '085282771597' },
            { id: '14', name: 'Pos Kamling RT. 48', area: 'RT. 48', address: 'Perumahan Munthe', pj: 'Nur Aliansyah', condition: 'Baik', status: 'Aktif', phone: '082119670651' },
            { id: '15', name: 'Pos Kamling RT. 53', area: 'RT. 53', address: 'Gg. Aji Saka', pj: 'Sahrul', condition: 'Baik', status: 'Aktif', phone: '081254849345' },
            { id: '16', name: 'Pos Kamling RT. 54', area: 'RT. 54', address: 'Gg. Rejeki ujung', pj: 'Mardiono', condition: 'Baik', status: 'Tidak Aktif', phone: '082148624236' },
            { id: '17', name: 'Pos Kamling RT. 55', area: 'RT. 55', address: 'Gg. Merpati', pj: 'Deni Setiawan', condition: 'Rusak', status: 'Tidak Aktif', phone: '082158102722' }
          ]}
        />;
      case 'data-3': 
        return <SpreadsheetView 
          onBack={() => handleNavigate('dashboard')}
          sheetId="1vreJDtWUz6v27IAKa7kvp8feJwbkLFf8XD7bqtbqXsA" 
          title="Data Pos: Desa Sangatta Utara"
          summaryData={[
            { label: 'Total Unit Pos', value: '38', colorScheme: 'blue', icon: 'home' },
            { label: 'Pos Aktif', value: '15', colorScheme: 'green', icon: 'check' },
            { label: 'Tidak Aktif / Idle', value: '23', colorScheme: 'red', icon: 'cross' },
            { label: 'Rasio Operasional', value: '39%', colorScheme: 'purple', icon: 'percent' }
          ]}
          summaryText={<p>Sebagai daerah administratif dengan kepadatan penduduk tertinggi, <strong>Desa Sangatta Utara</strong> memiliki tantangan siskamling tersendiri. Terpantau hanya <strong>15 pos (39%)</strong> yang aktif dari 38 titik. Area ini butuh pengawasan ekstra.</p>}
          tableData={[
            { id: '1', name: 'Pos Kamling RT. 02', area: 'RT. 02', address: 'Jl. Dipenogoro Depan Tugu Granat', pj: 'Muin', condition: 'Baik', status: 'Tidak Aktif', phone: '081350562222' },
            { id: '2', name: 'Pos Kamling RT. 03', area: 'RT. 03', address: 'Gg. Guna Jaya', pj: 'Aswan', condition: 'Rusak', status: 'Tidak Aktif', phone: '08123787872' },
            { id: '3', name: 'Pos Kamling RT. 04', area: 'RT. 04', address: 'Jl. Gajah Mada Poros', pj: 'Wahyudinnor', condition: 'Baik', status: 'Tidak Aktif', phone: '085246758888' },
            { id: '4', name: 'Pos Kamling RT. 06', area: 'RT. 06', address: 'Gg. Barru 1', pj: 'Ahmad Burhan', condition: 'Baik', status: 'Aktif', phone: '081347475743' },
            { id: '5', name: 'Pos Kamling RT. 08', area: 'RT. 08', address: 'Gg. Pelita', pj: 'Asri', condition: 'Baik', status: 'Tidak Aktif', phone: '082157074282' },
            { id: '6', name: 'Pos Kamling RT. 09', area: 'RT. 09', address: 'Gg. Antasari ', pj: 'H. Sirajang', condition: 'Baik', status: 'Aktif', phone: '08125369057' },
            { id: '7', name: 'Pos Kamling RT. 12', area: 'RT. 12', address: 'Jl. Karya Etam Jl. Pemuda', pj: 'Gunawan ', condition: 'Baik', status: 'Aktif', phone: '081347273235' },
            { id: '8', name: 'Pos Kamling RT. 13', area: 'RT. 13', address: 'Jl. Assadiyah Gg. H. Arfa', pj: 'Andre/Heriansyah', condition: 'Baik', status: 'Aktif', phone: '081230344344' },
            { id: '9', name: 'Pos Kamling RT. 15', area: 'RT. 15', address: 'Gg. Masjid', pj: 'Ismail Akas', condition: 'Baik', status: 'Aktif', phone: '081350797579' },
            { id: '10', name: 'Pos Kamling RT. 18', area: 'RT. 18', address: 'Jl. Margo Santoso dpn gacoan', pj: 'Choirul Anam', condition: 'Baik', status: 'Tidak Aktif', phone: '081340563375' },
            { id: '11', name: 'Pos Kamling RT. 18', area: 'RT. 18', address: 'Jl. Margo Santoso Gg. V', pj: 'Choirul Anam', condition: 'Baik', status: 'Tidak Aktif', phone: '081340563375' },
            { id: '12', name: 'Pos Kamling RT. 20', area: 'RT. 20', address: 'Jl. Permai Raya No. 09', pj: 'Nur Imbramsyah ', condition: 'Baik', status: 'Aktif', phone: '08125329970' },
            { id: '13', name: 'Pos Kamling RT. 23', area: 'RT. 23', address: 'Gg. Family Poros', pj: 'Moeh Jie Dien', condition: 'Baik', status: 'Tidak Aktif', phone: '089523723807' },
            { id: '14', name: 'Pos Kamling RT. 25', area: 'RT. 25', address: 'Jl. Sulawesi depan Masjid Assalam', pj: 'M. Darwis', condition: 'Baik', status: 'Aktif', phone: '082138292222' },
            { id: '15', name: 'Pos Kamling RT. 28', area: 'RT. 28', address: 'Gg. Sukarela belakang RS. Meloy', pj: 'Syukur', condition: 'Baik', status: 'Tidak Aktif', phone: '081347618089' },
            { id: '16', name: 'Pos Kamling RT.30', area: 'RT. 30', address: 'Jl. APT Pranoto Gg. Lasinrang', pj: 'Karlina ', condition: 'Baik', status: 'Tidak Aktif', phone: '082376772688' },
            { id: '17', name: 'Pos Kamling RT. 31', area: 'RT. 31', address: 'Depan Gg. Durian', pj: 'Agus Lahama', condition: 'Baik', status: 'Aktif', phone: '085390669977' },
            { id: '18', name: 'Pos Kamling RT. 33', area: 'RT. 33', address: 'Jl. Guru Besar', pj: 'Salihuddin', condition: 'Baik', status: 'Aktif', phone: '081346448980' },
            { id: '19', name: 'Pos Kamling RT. 35', area: 'RT. 35', address: 'Gg. Volvo', pj: 'Teguh', condition: 'Rusak', status: 'Tidak Aktif', phone: '08125828125' },
            { id: '20', name: 'Pos Kamling RT. 36', area: 'RT. 36', address: 'Gg. Bakti Jaya II', pj: 'M. Rahmat K', condition: 'Baik', status: 'Tidak Aktif', phone: '081346319640' },
            { id: '21', name: 'Pos Kamling RT. 37', area: 'RT. 37', address: 'Jl. Mujur Jaya 14', pj: 'M. Ramli', condition: 'Rusak', status: 'Tidak Aktif', phone: '082230555333' },
            { id: '22', name: 'Pos Kamling RT. 40', area: 'RT. 40', address: 'Gg. Kutai Indah', pj: 'Ismail Ukkas', condition: 'Rusak', status: 'Tidak Aktif', phone: '082192626767' },
            { id: '23', name: 'Pos Kamling RT. 41', area: 'RT. 41', address: 'Jl. Mufakat Gg. 21', pj: 'Sulistiyono', condition: 'Rusak', status: 'Tidak Aktif', phone: '081350286897' },
            { id: '24', name: 'Pos Kamling RT. 42', area: 'RT. 42', address: 'Jl. Yos Sudarso 1, Gg. Sahara', pj: 'Nanang', condition: 'Baik', status: 'Aktif', phone: '08125847475' },
            { id: '25', name: 'Pos Kamling RT.45', area: 'RT. 45', address: 'Gg. Teratai', pj: 'Mujahidin', condition: 'Baik', status: 'Tidak Aktif ', phone: '081254109770' },
            { id: '26', name: 'Pos Kamling RT. 46', area: 'RT. 46', address: 'Gg. Sabar', pj: 'Suyanto', condition: 'Baik', status: 'Aktif', phone: '085268341922' },
            { id: '27', name: 'Pos Kamling RT. 47', area: 'RT. 47', address: 'Gg. Tepian poros dekat sungai', pj: '', condition: 'Baik', status: 'Aktif', phone: '' },
            { id: '28', name: 'Pos Kamling RT. 49', area: 'RT. 49', address: 'Gg. Abhiel', pj: 'Alimun Syakur', condition: 'Baik', status: 'Aktif', phone: '081253246022' },
            { id: '29', name: 'Pos Kamling Perum STC', area: 'RT. 49', address: 'Perumahan STC 5', pj: 'Hendra', condition: 'Baik', status: 'Aktif', phone: '082148867190' },
            { id: '30', name: 'Pos Kamling RT. 53', area: 'RT. 53', address: 'Gg. Belimbing', pj: 'Kusnari', condition: 'Rusak', status: 'Tidak Aktif', phone: '081346259180' },
            { id: '31', name: 'Pos Kamling RT. 55', area: 'RT. 55', address: 'Jl. Kalimutu', pj: 'Maezar Aliah', condition: 'Baik', status: 'Aktif', phone: '081354930610' },
            { id: '32', name: 'Pos Kamling RT. 56', area: 'RT. 56', address: 'Gg. Dahlia sebelum Jembatan', pj: 'Suhairi', condition: 'Baik', status: 'Tidak Aktif', phone: '081254543129' },
            { id: '33', name: 'Pos Kamling RT.58', area: 'RT. 58', address: 'Jl. Assadiyah samping masjid', pj: 'Syamsuddin', condition: 'Baik', status: 'Tidak Aktif', phone: '08125506577' },
            { id: '34', name: 'Pos Kamling  RT. 61', area: 'RT. 61', address: 'Gg. Majai 3 Ujung', pj: 'Darlina', condition: 'Baik', status: 'Tidak Aktif', phone: '08135072705' },
            { id: '35', name: 'Pos Kamling RT. 62', area: 'RT. 62', address: 'Jl. APT Pranoto Gg. Mursalin', pj: 'Nahroji', condition: 'Rusak', status: 'Tidak Aktif', phone: '085345882282' },
            { id: '36', name: 'Pos Kamling RT. 64', area: 'RT. 64', address: 'Jl. H. Masdar Poros', pj: 'Tahiruddin', condition: 'Baik', status: 'Tidak Aktif', phone: '081331779950' },
            { id: '37', name: 'Pos Kamling Grand 66', area: 'RT. 66', address: 'Jl. APT Pranoto Perumahan Grand Sangatta', pj: 'Badrul Munir', condition: 'Baik', status: 'Tidak Aktif', phone: '085252675665' },
            { id: '38', name: 'Pos Kamling Puri Kencana', area: 'RT. 66', address: 'Perumahan Puri Kencana', pj: 'Gopur', condition: 'Baik', status: 'Tidak Aktif', phone: '081240323266' }
          ]}
        />;
      case 'data-4': 
        return <SpreadsheetView 
          onBack={() => handleNavigate('dashboard')}
          sheetId="1KH3dqkekJ8PoWcu0w8MKm6jAORnAKlCmYGC28ynQ2bk" 
          title="Data Pos: Desa Swarga Bara"
          summaryData={[
            { label: 'Total Unit Pos', value: '24', colorScheme: 'blue', icon: 'home' },
            { label: 'Pos Aktif', value: '9', colorScheme: 'green', icon: 'check' },
            { label: 'Tidak Aktif / Idle', value: '15', colorScheme: 'red', icon: 'cross' },
            { label: 'Rasio Operasional', value: '38%', colorScheme: 'purple', icon: 'percent' }
          ]}
          summaryText={<p>Keaktifan siskamling di <strong>Desa Swarga Bara</strong> didapati 9 unit dari 24 pos beroperasi rutin. Karena sebagian wilayah bersinggungan dengan kawasan perusahaan/tambang dan pemukiman warga reguler, tingkat kerawanan terdistribusi tidak merata. Kawasan ini cukup rawan di area utara di mana 15 pos terpantau tidak beroperasi, sehingga menyisakan titik-titik pemukiman tanpa sistem peringatan keamanan mandiri dari warga.</p>}
          tableData={[
            { id: '1', name: 'Pos Kamling RT. 02', area: 'RT. 02', pj: 'Johan', status: 'Tidak Aktif', phone: '0811544432' },
            { id: '2', name: 'Pos Kamling RT. 03', area: 'RT. 03', pj: 'Aris', status: 'Tidak Aktif', phone: '082114848018' },
            { id: '3', name: 'Pos Kamling RT. 04', area: 'RT. 04', pj: 'Wahyuddin', status: 'Tidak Aktif', phone: '081347438007' },
            { id: '4', name: 'Pos Kamling RT. 05', area: 'RT. 05', pj: 'Subandi', status: 'Tidak Aktif', phone: '081347088063' },
            { id: '5', name: 'Pos Kamling RT. 09 (Gg. Kelapa Gading)', area: 'RT. 09', pj: 'Hady', status: 'Tidak Aktif', phone: '0811595513' },
            { id: '6', name: 'Pos Kamling RT. 09 (Gg. Bersama 2)', area: 'RT. 09', pj: 'Hady', status: 'Tidak Aktif', phone: '0811595513' },
            { id: '7', name: 'Pos Kamling RT. 11', area: 'RT. 11', pj: 'Khoirul Huda', status: 'Tidak Aktif', phone: '081253154119' },
            { id: '8', name: 'Pos Kamling RT. 12', area: 'RT. 12', pj: 'Sudarto', status: 'Tidak Aktif', phone: '081250589907' },
            { id: '9', name: 'Pos Kamling RT. 14', area: 'RT. 14', pj: 'Ama', status: 'Tidak Aktif', phone: '08125486294' },
            { id: '10', name: 'Pos Kamling RT. 16', area: 'RT. 16', pj: 'M. Agung', status: 'Aktif', phone: '082256387081' },
            { id: '11', name: 'Pos Kamling RT. 17', area: 'RT. 17', pj: 'Siti', status: 'Tidak Aktif', phone: '081329951205' },
            { id: '12', name: 'Pos Kamling RT. 18', area: 'RT. 18', pj: 'Hardianto', status: 'Tidak Aktif', phone: '081250452517' },
            { id: '13', name: 'Pos Kamling RT. 20', area: 'RT. 20', pj: 'Irwansyah', status: 'Tidak Aktif' },
            { id: '14', name: 'Pos Kamling RT. 23', area: 'RT. 23', pj: 'Suwarni', status: 'Tidak Aktif', phone: '081253189656' },
            { id: '15', name: 'Pos Kamling RT. 26', area: 'RT. 26', pj: 'Warno', status: 'Tidak Aktif', phone: '08115550342' },
            { id: '16', name: 'Pos Kamling RT. 29', area: 'RT. 29', pj: 'Sudjono Adi', status: 'Aktif', phone: '08125567911' },
            { id: '17', name: 'Pos Kamling RT. 30', area: 'RT. 30', pj: 'Rusmini', status: 'Tidak Aktif', phone: '081258437421' },
            { id: '18', name: 'Pos Kamling RT. 34 (Transport PT NPN)', area: 'RT. 34', pj: 'Ambran', status: 'Aktif', phone: '081351814833' },
            { id: '19', name: "Pos Kamling RT. 34 (Wisma Raya PT NPN)", area: 'RT. 34', pj: 'Ambran', status: 'Aktif', phone: '081351814834' },
            { id: '20', name: "Pos Kamling RT. 34 (Mess UT)", area: 'RT. 34', pj: 'Ambran', status: 'Aktif', phone: '081351814835' },
            { id: '21', name: "Pos Kamling RT. 34 (Masjid Darussalam)", area: 'RT. 34', pj: 'Ambran', status: 'Aktif', phone: '081351814836' },
            { id: '22', name: "Pos Kamling RT. 34 (Sekolah Darussalam)", area: 'RT. 34', pj: 'Ambran', status: 'Aktif', phone: '081351814837' },
            { id: '23', name: 'Pos Kamling RT. 39', area: 'RT. 39', pj: 'Siti Amnah', status: 'Tidak Aktif', phone: '081346622666' },
            { id: '24', name: 'Pos Kamling RT. 41', area: 'RT. 41', pj: 'Suprapto', status: 'Tidak Aktif', phone: '082155193750' },
            { id: '25', name: 'Pos Kamling RT. 44', area: 'RT. 44', pj: 'Dr. Rahmat', status: 'Tidak Aktif', phone: '08125524436' },
            { id: '26', name: 'Pos Kamling RT. 48 (Cluster Surya)', area: 'RT. 48', pj: 'Bambang Susanto', status: 'Aktif', phone: '085708870837' },
            { id: '27', name: 'Pos Kamling RT. 48 (Cluster Bintang)', area: 'RT. 48', pj: 'Budi S', status: 'Aktif', phone: '08135410488' },
            { id: '28', name: 'Pos Kamling RT. 49', area: 'RT. 49', pj: 'Johny Simbolon', status: 'Aktif' },
            { id: '29', name: 'Pos Kamling RT. 51', area: 'RT. 51', pj: 'Sarianto', status: 'Aktif', phone: '081350497699' },
            { id: '30', name: 'Pos Kamling RT. 56', area: 'RT. 56', pj: 'Rahmat', status: 'Aktif', phone: '081350361393' }
          ]}
        />;
      default: return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-[100dvh] bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 bg-slate-900 w-64 text-slate-300 flex flex-col z-50 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:flex ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <button 
          onClick={() => handleNavigate('dashboard')}
          className="flex items-center gap-3 px-6 py-8 hover:bg-slate-800/50 transition-colors w-full text-left"
        >
          <div className="flex -space-x-2">
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 z-30">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/37/Coat_of_Arms_of_Regency_Kutai_Timur.png" alt="Kutai Timur" className="h-5 w-auto object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 z-20">
              <img src="https://satpolpp.jatimprov.go.id/assets/landing/images/icon/satpol.png" alt="Satpol PP" className="h-5 w-auto object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 z-10">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Linmas_Logo.png" alt="Linmas" className="h-5 w-auto object-contain" referrerPolicy="no-referrer" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">SIPANDU</h1>
            <p className="text-[10px] text-blue-300 font-medium tracking-widest uppercase leading-tight mt-0.5">Sistem Informasi Pos Kamling</p>
          </div>
        </button>

        <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto no-scrollbar">
          {navigation.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                  isActive 
                    ? 'bg-blue-600 text-white font-medium shadow-md shadow-blue-900/20' 
                    : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400'} />
                {item.name}
              </button>
            );
          })}
          
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900 mt-auto">
          <a
            href="https://wa.me/6281929150106"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white font-medium shadow-md shadow-blue-900/20"
            title="Hubungi Layanan Pengaduan SIPANDU"
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 448 512"
              className="w-5 h-5 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157.1zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
            </svg>
            Chat Pengaduan SIPANDU
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden bg-blue-100 px-4 py-3 border-b border-blue-200 flex items-center justify-between z-30">
          <div className="flex items-center gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/37/Coat_of_Arms_of_Regency_Kutai_Timur.png" alt="Kutai Timur" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
            <img src="https://satpolpp.jatimprov.go.id/assets/landing/images/icon/satpol.png" alt="Satpol PP" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Linmas_Logo.png" alt="Linmas" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
            <span className="text-xl font-extrabold text-slate-900 ml-1 tracking-tight">SIPANDU</span>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -mr-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Dynamic Canvas Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200 relative">
            <div className="p-6 md:p-8 relative">
              <button 
                onClick={() => {
                  setShowLoginModal(false);
                  setLoginError(false);
                  setUsername('');
                  setPassword('');
                }}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors z-20"
                title="Tutup"
              >
                <X size={24} />
              </button>

              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Lock className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-2xl font-black text-center text-slate-800 mb-2">Akses Terbatas</h3>
              <p className="text-sm text-center text-slate-500 font-medium mb-8">
                Data operasional Pos Kamling ini bersifat rahasia. Silakan masukkan kredensial Anda.
              </p>
              
              <form onSubmit={handleLogin} className="space-y-5">
                {loginError && (
                  <div className="p-4 bg-red-50/50 border border-red-200 rounded-2xl text-sm text-red-600 font-semibold text-center">
                    Username atau password tidak sesuai.
                  </div>
                )}
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-2xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all text-slate-800 font-medium"
                      placeholder="Masukkan username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="block w-full pl-11 pr-12 py-3 border border-slate-200 rounded-2xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all text-slate-800 font-medium"
                      placeholder="Masukkan password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="pt-2 gap-3 flex flex-col">
                  <button
                    type="submit"
                    disabled={isVerifying}
                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-2xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isVerifying ? 'Memverifikasi...' : 'Verifikasi Akses'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowLoginModal(false);
                      setLoginError(false);
                      setUsername('');
                      setPassword('');
                    }}
                    className="w-full flex justify-center py-3.5 px-4 border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 bg-white hover:bg-slate-50 hover:text-slate-800 transition-colors"
                  >
                    Batal
                  </button>
                </div>
              </form>
              <div className="mt-6 text-center text-xs font-medium text-slate-400">
                Gunakan kredensial (admin / admin123) untuk demo
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
