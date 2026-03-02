import api from './api';

const reportService = {
  // Menambahkan parameter startDate dan endDate
  downloadExcel: async (type = 'ALL', startDate = '', endDate = '') => {
    try {
      // 1. Memanggil endpoint dengan semua parameter filter
      const response = await api.get('/reports/export-excel', { 
        params: { 
          type, 
          startDate, 
          endDate 
        }, 
        responseType: 'blob' 
      });

      // 2. Membuat URL sementara untuk data biner (blob)
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      const url = window.URL.createObjectURL(blob);

      // 3. Membuat elemen link tersembunyi untuk memicu unduhan
      const link = document.createElement('a');
      link.href = url;
      
      // Memberikan nama file yang lebih informatif berdasarkan filter
      const dateSuffix = startDate && endDate ? `${startDate}_to_${endDate}` : new Date().toISOString().slice(0, 10);
      const fileName = `Laporan_Stok_${type}_${dateSuffix}.xlsx`;
      
      link.setAttribute('download', fileName);

      // 4. Proses eksekusi unduhan
      document.body.appendChild(link);
      link.click();

      // 5. CLEANUP
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.error('Error saat mengunduh Excel:', error);
      throw error; 
    }
  },

  // Tambahkan ke dalam objek reportService yang sudah ada
downloadPDF: async (type = 'ALL', startDate = '', endDate = '') => {
  try {
    const response = await api.get('/reports/export-pdf', { 
      params: { type, startDate, endDate }, 
      responseType: 'blob' 
    });

    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    
    const dateSuffix = startDate && endDate ? `${startDate}_to_${endDate}` : new Date().toISOString().slice(0, 10);
    const fileName = `Laporan_Stok_${type}_${dateSuffix}.pdf`;
    
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();

    // Cleanup
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error saat mengunduh PDF:', error);
    throw error;
  }
}
};

export default reportService;