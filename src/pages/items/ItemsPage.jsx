import { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import itemService from '../../services/item.service';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import ItemForm from '../../components/items/ItemForm';
import { useDebounce } from '../../hooks/useDebounce';

const ItemsPage = () => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500); 
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); 

  // 1. Fetch data items
  const { data, loading, refresh } = useFetch(itemService.getAll, { search: debouncedSearch });

  // 2. Hitung jumlah barang yang low stock untuk ringkasan (Optional Notification)
  const lowStockCount = data?.data?.filter(item => 
    Number(item.current_stock) <= Number(item.minimum_stock)
  ).length;

  const handleSubmit = async (formData) => {
    try {
      if (selectedItem) {
        await itemService.update(selectedItem.id, formData);
        alert('Barang berhasil diperbarui');
      } else {
        await itemService.create(formData);
        alert('Barang berhasil ditambah');
      }
      handleCloseModal();
      refresh(); 
    } catch (err) {
      alert(err.response?.data?.message || 'Terjadi kesalahan');
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus "${name}"?`)) {
      try {
        await itemService.delete(id);
        refresh();
      } catch (err) {
        alert(err.response?.data?.message || 'Gagal menghapus barang');
      }
    }
  };

  const handleEditClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  if (loading && !data) return <Loader />;

  return (
    <div className="p-6">
      {/* HEADER PAGE */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Stok Barang</h1>
          <p className="text-sm text-gray-500">Kelola master data barang dan pantau persediaan minimum</p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 shadow-md transition flex items-center gap-2 font-medium"
        >
          <span className="text-lg">+</span> Tambah Barang
        </button>
      </div>

      {/* 3. NOTIFICATION ALERT BOX (Baru) */}
      {lowStockCount > 0 && (
        <div className="mb-6 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg shadow-sm flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-amber-600 text-xl mr-3">⚠️</span>
            <p className="text-amber-800 text-sm">
              Ada <strong>{lowStockCount} barang</strong> yang sudah mencapai batas minimum stok. Harap segera lakukan pengadaan.
            </p>
          </div>
        </div>
      )}

      {/* BAR PENCARIAN */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Cari nama atau kode barang..."
            className="pl-10 p-2.5 border border-gray-300 rounded-xl w-full focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* TABEL DATA */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Kode</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Nama Barang</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Kategori</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Lokasi</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase text-center">Stok / Min</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {data?.data?.length > 0 ? (
                data.data.map((item) => {
                  // Hitung status stok rendah
                  const isLow = Number(item.current_stock) <= Number(item.minimum_stock);
                  
                  return (
                    <tr key={item.id} className={`${isLow ? 'bg-red-50/50' : 'hover:bg-blue-50/30'} transition`}>
                      <td className="px-6 py-4 text-sm font-mono text-gray-500">{item.item_code}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {item.name}
                        {isLow && <span className="block text-[10px] text-red-500 font-bold uppercase mt-1">Peringatan Stok</span>}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <span className="bg-gray-100 px-2.5 py-1 rounded-md text-xs font-medium">{item.category_name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{item.location || '-'}</td>
                      
                      <td className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className={`text-sm font-black ${isLow ? 'text-red-600' : 'text-green-600'}`}>
                            {item.current_stock ?? 0} / <span className="text-gray-400 font-normal">{item.minimum_stock}</span>
                          </span>
                          <span className="text-[10px] text-gray-400 uppercase font-medium">{item.unit_name}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-center">
                        <button 
                          onClick={() => handleEditClick(item)}
                          className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 px-3 py-1 rounded-md mr-2"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id, item.name)}
                          className="text-red-600 hover:text-red-900 bg-red-50 px-3 py-1 rounded-md"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-400 italic">
                    Data barang tidak ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={selectedItem ? 'Edit Barang' : 'Tambah Barang Baru'}
      >
        <ItemForm 
          onSubmit={handleSubmit} 
          initialData={selectedItem} 
          onCancel={handleCloseModal} 
        />
      </Modal>
    </div>
  );
};

export default ItemsPage;