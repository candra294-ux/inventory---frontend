import { useState, useEffect } from 'react';
import categoryService from '../../services/category.service';
import unitService from '../../services/unit.service';

const ItemForm = ({ onSubmit, initialData = {}, onCancel }) => {
  const [formData, setFormData] = useState({
    item_code: '', 
    name: '', 
    category_id: '', 
    unit_id: '', 
    minimum_stock: 0, 
    location: 'Gudang Utama', // Tambahkan default location
    ...initialData
  });
  const [categories, setCategories] = useState([]);
  const [units, setUnits] = useState([]);

  useEffect(() => {
    // Ambil data dropdown dari backend
    // Sesuaikan .data jika service menggunakan format { success: true, data: [...] }
    categoryService.getAll().then(res => setCategories(res.data || res));
    unitService.getAll().then(res => setUnits(res.data || res));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Kode Barang</label>
          <input type="text" className="mt-1 w-full p-2 border rounded focus:ring-blue-500 focus:border-blue-500" required
            value={formData.item_code} onChange={e => setFormData({...formData, item_code: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Barang</label>
          <input type="text" className="mt-1 w-full p-2 border rounded focus:ring-blue-500 focus:border-blue-500" required
            value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Kategori</label>
          <select className="mt-1 w-full p-2 border rounded" required
            value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})}>
            <option value="">Pilih Kategori</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Satuan</label>
          <select className="mt-1 w-full p-2 border rounded" required
            value={formData.unit_id} onChange={e => setFormData({...formData, unit_id: e.target.value})}>
            <option value="">Pilih Satuan</option>
            {units.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Stok Minimum (Alert)</label>
          <input type="number" className="mt-1 w-full p-2 border rounded focus:ring-blue-500 focus:border-blue-500"
            value={formData.minimum_stock} onChange={e => setFormData({...formData, minimum_stock: e.target.value})} />
        </div>
        {/* INPUT LOKASI BARU UNTUK TELEGRAM */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Lokasi Rak/Gudang</label>
          <input type="text" className="mt-1 w-full p-2 border rounded focus:ring-blue-500 focus:border-blue-500"
            placeholder="Contoh: Rak A-1"
            value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4 border-t">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-gray-500 hover:text-gray-700">Batal</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
  {initialData?.id ? 'Perbarui Barang' : 'Simpan Barang'}
</button>
      </div>
    </form>
  );
};

export default ItemForm;