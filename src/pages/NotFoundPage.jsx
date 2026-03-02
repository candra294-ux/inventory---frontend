import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
    <h1 className="text-6xl font-bold text-blue-600">404</h1>
    <p className="text-xl text-gray-600 mt-4">Ups! Halaman tidak ditemukan.</p>
    <Link to="/" className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg">Kembali ke Dashboard</Link>
  </div>
);

export default NotFoundPage;
