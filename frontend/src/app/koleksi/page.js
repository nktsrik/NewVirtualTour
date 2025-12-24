'use client';

import { useState, useEffect } from 'react';
import Navbar from '../../../components/Navbar';
import { koleksiService } from '../../../lib/services/koleksi';

export default function KoleksiPage() {
  const [koleksi, setKoleksi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadKoleksi();
  }, []);

  const loadKoleksi = async () => {
    try {
      const data = await koleksiService.getAllKoleksi();
      setKoleksi(data);
    } catch (error) {
      console.error('Error loading koleksi:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredKoleksi = koleksi.filter(item =>
    (item.nama || item.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.kategori || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.deskripsi || item.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center text-green-800 mb-8">
            Koleksi Tanaman Kebun Raya Bedugul
          </h1>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <input
              type="text"
              placeholder="Cari tanaman..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-lg text-gray-600">Memuat koleksi...</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredKoleksi.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <img
                    src={item.image_path ? `http://localhost:5000${item.image_path}` : '/placeholder.jpg'}
                    alt={item.nama || item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">
                      {item.nama || item.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-medium">Kategori:</span> {item.kategori || 'Lokasi'}
                    </p>
                    <p className="text-sm text-gray-700 mb-3">
                      {item.deskripsi || item.description}
                    </p>
                    <div className="text-xs text-gray-500">
                      <p><span className="font-medium">Koordinat:</span> {item.latitude}, {item.longitude}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filteredKoleksi.length === 0 && (
            <div className="text-center text-gray-600 mt-8">
              {searchTerm ? 'Tidak ada tanaman yang ditemukan.' : 'Belum ada koleksi tanaman.'}
            </div>
          )}
        </div>
      </div>
    </>
  );
}