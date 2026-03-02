import { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import categoryService from '../../services/category.service';
import Loader from '../../components/common/Loader';

const CategoriesPage = () => {
  const { data, loading, refresh } = useFetch(categoryService.getAll);
  
  // State untuk kontrol Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await categoryService.create(formData); // Pastikan fungsi .create ada di service Anda
      alert('Kategori berhasil ditambahkan!');
      setFormData({ name: '', description: '' }); // Reset form
      setIsModalOpen(false); // Tutup modal
      refresh(); // Refresh data biar kategori baru langsung muncul
    } catch (error) {
      alert('Gagal menambah kategori: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Kategori Barang</h1>
        {/* Tombol Sekarang Mengaktifkan Modal */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
        >
          + Tambah Kategori
        </button>
      </div>

      {/* Grid Kategori */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data?.map((cat) => (
          <div key={cat.id} className="bg-white p-4 rounded-lg shadow border-l-4 border-indigo-500 flex justify-between items-start">
            <div>
              <h3 className="font-bold text-gray-800">{cat.name}</h3>
              <p className="text-sm text-gray-500">{cat.description || 'Tidak ada deskripsi'}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL FORM TAMBAH KATEGORI */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96">
            <h2 className="text-xl font-bold mb-4">Tambah Kategori Baru</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Nama Kategori</label>
                <input
                  type="text"
                  required
                  className="w-full border rounded px-3 py-2"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Contoh: Alat Tulis"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Deskripsi</label>
                <textarea
                  className="w-full border rounded px-3 py-2"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Keterangan singkat..."
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:bg-indigo-300"
                >
                  {isSubmitting ? 'Menyimpan...' : 'Simpan Kategori'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;