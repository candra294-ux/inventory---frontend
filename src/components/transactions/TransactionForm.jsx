import { useState, useEffect } from 'react';

const TransactionForm = ({ type, items, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    item_id: '', 
    quantity: '', 
    note: ''
  });
  
  const [selectedItem, setSelectedItem] = useState(null);

  // Update data barang terpilih setiap kali item_id berubah
  useEffect(() => {
    if (formData.item_id) {
      const item = items.find(i => i.id === Number(formData.item_id));
      setSelectedItem(item);
    } else {
      setSelectedItem(null);
    }
  }, [formData.item_id, items]);

  const handleSubmit = (e) => {
  e.preventDefault();
  
  const qtyInput = Number(formData.quantity);
  const selectedItem = items.find(i => i.id === Number(formData.item_id));

  // CEK DI SISI CLIENT
  if (type === 'out' && selectedItem) {
    if (qtyInput > selectedItem.current_stock) {
      alert(`⚠️ Maaf, Anda ingin mengeluarkan ${qtyInput}, tapi stok ${selectedItem.name} hanya ada ${selectedItem.current_stock}`);
      return; // Berhenti di sini, jangan kirim data ke server
    }
  }

  // Jika aman, baru kirim ke API
  onSubmit({
    ...formData,
    item_id: Number(formData.item_id),
    quantity: qtyInput
  });
};

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Header Indikator Tipe Transaksi */}
      <div className={`p-3 text-center rounded-lg text-sm font-bold uppercase tracking-wider ${
        type === 'in' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
      }`}>
        Transaksi Stok {type === 'in' ? 'Masuk' : 'Keluar'}
      </div>

      {/* Pilih Barang */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Pilih Barang</label>
        <select 
          className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" 
          required
          value={formData.item_id} 
          onChange={e => setFormData({...formData, item_id: e.target.value})}
        >
          <option value="">-- Pilih Barang --</option>
          {items && items.length > 0 ? (
            items.map(item => (
              <option key={item.id} value={item.id}>
                {item.name} (Sisa: {item.current_stock ?? 0})
              </option>
            ))
          ) : (
            <option disabled>Barang tidak tersedia</option>
          )}
        </select>
      </div>

      {/* Input Jumlah */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Jumlah {type === 'out' && selectedItem ? `(Maks: ${selectedItem.current_stock})` : ''}
        </label>
        <input 
          type="number" 
          min="1" 
          className={`w-full p-2.5 border rounded-lg focus:ring-2 outline-none transition-all ${
            type === 'out' && selectedItem && Number(formData.quantity) > selectedItem.current_stock 
            ? 'border-red-500 focus:ring-red-200' 
            : 'border-gray-300 focus:ring-blue-500'
          }`} 
          required
          placeholder="0"
          value={formData.quantity} 
          onChange={e => setFormData({...formData, quantity: e.target.value})} 
        />
        {type === 'out' && selectedItem && Number(formData.quantity) > selectedItem.current_stock && (
          <p className="text-red-500 text-xs mt-1 font-medium">⚠️ Jumlah melebihi stok tersedia!</p>
        )}
      </div>

      {/* Catatan */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Catatan</label>
        <textarea 
          className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
          rows="3"
          placeholder={type === 'in' ? "Contoh: Pembelian dari Supplier A" : "Contoh: Penggunaan untuk Ruang Rapat"}
          value={formData.note} 
          onChange={e => setFormData({...formData, note: e.target.value})}
        ></textarea>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
        <button 
          type="button" 
          onClick={onCancel} 
          className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition"
        >
          Batal
        </button>
        <button 
          type="submit" 
          disabled={type === 'out' && selectedItem && Number(formData.quantity) > selectedItem.current_stock}
          className={`px-6 py-2.5 text-white rounded-lg font-bold shadow-md transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
            type === 'in' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
          }`}
        >
          Proses Transaksi
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;