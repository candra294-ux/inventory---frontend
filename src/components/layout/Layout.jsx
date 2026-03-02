import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Kolom Kiri: Navigasi */}
      <Sidebar />

      {/* Kolom Kanan: Header & Konten */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-0 overflow-y-auto">
          {/* Outlet adalah tempat halaman-halaman (pages) akan muncul */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;