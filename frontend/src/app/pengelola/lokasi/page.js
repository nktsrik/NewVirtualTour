'use client';

import { useState, useEffect } from 'react';
import { koleksiService } from '../../../../lib/services/koleksi';

export default function PengelolaLokasiPage() {
  const [lokasi, setLokasi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLokasi, setEditingLokasi] = useState(null);
  const [formData, setFormData] = useState({
    nama: '',
    deskripsi: ''
  });

  useEffect(() => {
    loadLokasi();
  }, []);

  const loadLokasi = async () => {
    try {
      const data = await koleksiService.getAllKoleksi();
      setLokasi(Array.isArray(data) ? data : (data.data || []));
    } catch (error) {
      console.error('Error loading lokasi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLokasi) {
        await koleksiService.updateKoleksi(editingLokasi.id, formData);
      } else {
        await koleksiService.createKoleksi(formData);
      }
      
      setShowForm(false);
      setEditingLokasi(null);
      setFormData({ nama: '', deskripsi: '' });
      loadLokasi();
      alert('Lokasi berhasil disimpan!');
    } catch (error) {
      console.error('Error saving lokasi:', error);
      alert('Gagal menyimpan lokasi');
    }
  };

  const handleEdit = (item) => {
    setEditingLokasi(item);
    setFormData({
      nama: item.nama,
      deskripsi: item.deskripsi
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus lokasi ini?')) {
      try {
        await koleksiService.deleteKoleksi(id);
        loadLokasi();
        alert('Lokasi berhasil dihapus!');
      } catch (error) {
        console.error('Error deleting lokasi:', error);
        alert('Gagal menghapus lokasi');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-green-800">Kelola Lokasi</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Tambah Lokasi
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">
                {editingLokasi ? 'Edit Lokasi' : 'Tambah Lokasi'}
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Nama Lokasi</label>
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={(e) => setFormData({...formData, nama: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Deskripsi</label>
                  <textarea
                    value={formData.deskripsi}
                    onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    rows="3"
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
                  >
                    {editingLokasi ? 'Update' : 'Simpan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingLokasi(null);
                      setFormData({ nama: '', deskripsi: '' });
                    }}
                    className="flex-1 bg-gray-500 text-white py-2 rounded-md hover:bg-gray-600"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Lokasi List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-lg">Memuat data...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lokasi.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2">{item.nama}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.deskripsi}</p>
                  <p className="text-xs text-gray-500 mb-4">ID: {item.id}</p>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && lokasi.length === 0 && (
          <div className="text-center text-gray-600 mt-8">
            Belum ada lokasi. Klik "Tambah Lokasi" untuk memulai.
          </div>
        )}
      </div>
    </div>
  );
}