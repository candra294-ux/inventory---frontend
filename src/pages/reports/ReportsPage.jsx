import React, { useState, useMemo } from 'react'; // Tambahkan useMemo
import { useFetch } from '../../hooks/useFetch';
import transactionService from '../../services/transaction.service';
import reportService from '../../services/report.service';
import Loader from '../../components/common/Loader';

const ReportsPage = () => {
  const [filterType, setFilterType] = useState('ALL');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Ambil data transaksi
  const { data, loading } = useFetch(transactionService.getAll);
  const transactions = Array.isArray(data?.data) ? data.data : [];

  // FILTER DATA DI SISI CLIENT (Agar statistik di layar sinkron dengan input filter)
  const filteredData = useMemo(() => {
    return transactions.filter(t => {
      const matchType = filterType === 'ALL' || t.transaction_type === filterType;
      
      // Logika filter tanggal sederhana
      const tDate = t.transaction_date.slice(0, 10); // Ambil YYYY-MM-DD
      const matchStart = !startDate || tDate >= startDate;
      const matchEnd = !endDate || tDate <= endDate;

      return matchType && matchStart && matchEnd;
    });
  }, [transactions, filterType, startDate, endDate]);

  // Hitung statistik berdasarkan data yang sudah difilter
  const totalIn = filteredData.filter(t => t.transaction_type === 'IN').length;
  const totalOut = filteredData.filter(t => t.transaction_type === 'OUT').length;

  const handleExportExcel = async () => {
    try {
      await reportService.downloadExcel(filterType, startDate, endDate);
    } catch (err) {
      alert('Gagal mengunduh laporan Excel.');
    }
  };

  // PERBAIKAN: Fungsi PDF yang benar
  const handleExportPDF = async () => {
    try {
      // Opsi 1: Mengunduh PDF buatan backend (Jika endpoint tersedia)
      await reportService.downloadPDF(filterType, startDate, endDate);
    } catch (err) {
      // Opsi 2: Fallback ke window.print() jika backend PDF belum siap
      console.warn("Backend PDF gagal, mencoba cetak browser...");
      window.print();
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      {/* HEADER CETAK (Print Only) */}
      <div className="hidden print:block text-center border-b-2 border-black pb-4 mb-8">
        <h1 className="text-3xl font-bold uppercase">Laporan Mutasi Inventaris</h1>
        <p className="text-lg">RS Inventory System</p>
        <p className="text-sm">
          Dicetak pada: {new Date().toLocaleDateString('id-ID')} {startDate && endDate ? `| Periode: ${startDate} s/d ${endDate}` : ''}
        </p>
      </div>

      <div className="mb-6 no-print">
        <h1 className="text-2xl font-bold text-gray-800">Laporan & Analisa</h1>
        <p className="text-sm text-gray-500">Gunakan filter untuk statistik di layar dan hasil ekspor</p>
      </div>

      {/* FILTER PANEL */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8 no-print">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col min-w-[150px]">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1">Tipe Transaksi</label>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="border border-gray-300 bg-white px-3 py-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="ALL">Semua Data</option>
              <option value="IN">Barang Masuk (IN)</option>
              <option value="OUT">Barang Keluar (OUT)</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1">Dari</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="border border-gray-300 px-3 py-2 rounded-lg text-sm" />
          </div>

          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1">Sampai</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="border border-gray-300 px-3 py-2 rounded-lg text-sm" />
          </div>

          <div className="flex gap-2 ml-auto">
            <button onClick={handleExportExcel} className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 shadow-md transition flex items-center">
              📊 Excel
            </button>
            <button onClick={handleExportPDF} className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 shadow-md transition flex items-center">
              📄 PDF
            </button>
          </div>
        </div>
      </div>
      
      {/* STATISTIK (Menggunakan data yang sudah difilter) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 no-print">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
          <p className="text-gray-400 text-xs font-bold uppercase">Total Aktivitas (Filtered)</p>
          <p className="text-3xl font-extrabold text-gray-800 mt-1">{filteredData.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <p className="text-gray-400 text-xs font-bold uppercase">Total Masuk (IN)</p>
          <p className="text-3xl font-extrabold text-green-600 mt-1">{totalIn}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
          <p className="text-gray-400 text-xs font-bold uppercase">Total Keluar (OUT)</p>
          <p className="text-3xl font-extrabold text-red-600 mt-1">{totalOut}</p>
        </div>
      </div>

      {/* PRATINJAU RINGKASAN */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-4 text-left font-bold text-gray-700">Kategori Laporan</th>
              <th className="border border-gray-300 p-4 text-center font-bold text-gray-700">Frekuensi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 p-4">Total Stok Barang Masuk (IN)</td>
              <td className="border border-gray-300 p-4 text-center font-bold text-green-600">{totalIn}</td>
            </tr>
            <tr>
              <td className="border border-gray-300 p-4">Total Stok Barang Keluar (OUT)</td>
              <td className="border border-gray-300 p-4 text-center font-bold text-red-600">{totalOut}</td>
            </tr>
            <tr className="bg-gray-50 font-black">
              <td className="border border-gray-300 p-4">TOTAL AKTIVITAS MUTASI</td>
              <td className="border border-gray-300 p-4 text-center text-blue-700">{filteredData.length}</td>
            </tr>
          </tbody>
        </table>

        {/* FOOTER TANDA TANGAN (Print Only) */}
        <div className="hidden print:block mt-20">
          <div className="flex justify-between">
            <div className="text-center w-48">
              <p>Mengetahui,</p>
              <div className="mt-20 border-t border-black pt-1">Kepala RS</div>
            </div>
            <div className="text-center w-48">
              <p>Petugas Logistik,</p>
              <div className="mt-20 border-t border-black pt-1">Admin Inventaris</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;