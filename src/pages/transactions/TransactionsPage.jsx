import { useState, useEffect } from 'react';
import transactionService from '../../services/transaction.service';
import itemService from '../../services/item.service';
import TransactionForm from '../../components/transactions/TransactionForm';

const TransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState('in');
  
  
  const [filterType, setFilterType] = useState('all'); 

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [transRes, itemsRes] = await Promise.all([
        transactionService.getAll(),
        itemService.getAll()
      ]);
      
      const finalTrans = transRes.data?.data || transRes.data || transRes || [];
      const finalItems = itemsRes.data?.data || itemsRes.data || itemsRes || [];
      
      setTransactions(Array.isArray(finalTrans) ? finalTrans : []);
      setItems(Array.isArray(finalItems) ? finalItems : []);
    } catch (err) {
      console.error("Gagal memuat data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleTransactionSubmit = async (formData) => {
    try {
      await transactionService.create({
        ...formData,
        transaction_type: transactionType.toUpperCase()
      });
      alert(`Transaksi Stok ${transactionType === 'in' ? 'Masuk' : 'Keluar'} Berhasil!`);
      setIsModalOpen(false);
      fetchInitialData(); 
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menyimpan transaksi');
    }
  };

  const openModal = (type) => {
    setTransactionType(type);
    setIsModalOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

 
  const filteredTransactions = transactions.filter(t => {
    if (filterType === 'all') return true;
    return t.transaction_type.toLowerCase() === filterType;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg font-medium text-gray-600 animate-pulse">Memuat Data Inventaris...</div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      
      <div className="hidden print:block mb-8 text-center border-b-2 border-black pb-4">
        <h1 className="text-3xl font-bold uppercase">Laporan Riwayat Mutasi Stok</h1>
        <p className="text-sm">Rumah Sakit Inventory System</p>
        <p className="text-sm">Filter: {filterType === 'all' ? 'Semua Transaksi' : `Stok ${filterType.toUpperCase()}`}</p>
        <p className="text-xs mt-2">Dicetak pada: {new Date().toLocaleString('id-ID')}</p>
      </div>

      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 no-print">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Riwayat Transaksi Stok</h1>
          <p className="text-gray-500 mt-1">Kelola mutasi barang masuk dan keluar gudang</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handlePrint}
            className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm transition-all flex items-center gap-2"
          >
            <span>🖨️</span> Cetak Laporan
          </button>
          <button 
            onClick={() => openModal('in')}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm transition-all"
          >
            + Stok Masuk
          </button>
          <button 
            onClick={() => openModal('out')}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm transition-all"
          >
            - Stok Keluar
          </button>
        </div>
      </div>

      
      <div className="mb-6 flex gap-2 no-print">
        {['all', 'in', 'out'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              filterType === type 
              ? 'bg-blue-600 text-white shadow-md' 
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {type === 'all' ? 'SEMUA' : type === 'in' ? 'MASUK' : 'KELUAR'}
          </button>
        ))}
      </div>

      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:border-none print:shadow-none">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 print:bg-white border-b">
              <tr>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider print:text-black">Tanggal</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider print:text-black">Nama Barang</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center print:text-black">Tipe</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right print:text-black">Qty</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center print:text-black">Admin</th>
                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider print:text-black">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-4 text-sm text-gray-600 print:text-black">
                      {new Date(t.created_at).toLocaleDateString('id-ID', {
                        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                    <td className="p-4 font-semibold text-gray-800 print:text-black">{t.item_name}</td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        t.transaction_type.toUpperCase() === 'IN' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      } print:border print:border-black print:bg-transparent`}>
                        {t.transaction_type.toUpperCase() === 'IN' ? 'MASUK' : 'KELUAR'}
                      </span>
                    </td>
                    <td className={`p-4 text-right font-mono font-bold ${
                        t.transaction_type.toUpperCase() === 'IN' ? 'text-green-600' : 'text-red-600'
                    } print:text-black`}>
                      {t.transaction_type.toUpperCase() === 'IN' ? '+' : '-'}{t.quantity}
                    </td>
                    <td className="p-4 text-center">
                       <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 print:bg-transparent print:p-0">{t.user_name}</span>
                    </td>
                    <td className="p-4 text-sm text-gray-500 italic truncate max-w-[200px] print:max-w-none print:whitespace-normal print:text-black">
                      {t.description || '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-16 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-4xl mb-2">📦</span>
                      <p className="text-gray-400 font-medium">Belum ada riwayat transaksi</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

     
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-bold text-gray-800">
                Formulir Stok {transactionType === 'in' ? 'Masuk' : 'Keluar'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <TransactionForm 
                type={transactionType} 
                items={items} 
                onSubmit={handleTransactionSubmit} 
                onCancel={() => setIsModalOpen(false)} 
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionsPage;