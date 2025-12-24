'use client';

import { useState, useEffect } from 'react';
import { virtualTourService } from '../../../../lib/services/virtualTour';
import { koleksiService } from '../../../../lib/services/koleksi';

export default function PengelolaVirtualTourPage() {
  const [tours, setTours] = useState([]);
  const [lokasi, setLokasi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    lokasi_id: '',
    pitch: 0,
    yaw: 0,
    hfov: 100,
    image: null
  });

  useEffect(() => {
    loadTours();
    loadLokasi();
  }, []);

  const loadLokasi = async () => {
    try {
      const data = await koleksiService.getAllKoleksi();
      const lokasiList = Array.isArray(data) ? data : (data.data || []);
      setLokasi(lokasiList);
    } catch (error) {
      console.error('Error loading lokasi:', error);
    }
  };

  const loadTours = async () => {
    try {
      const data = await virtualTourService.getAllTours();
      const tours = Array.isArray(data) ? data : (data.data || []);
      setTours(tours);
    } catch (error) {
      console.error('Error loading tours:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.lokasi_id) {
      alert('Pilih lokasi terlebih dahulu!');
      return;
    }
    
    try {
      if (editingTour) {
        await virtualTourService.updateTour(editingTour.id, formData);
      } else {
        await virtualTourService.createTour(formData);
      }
      
      setShowForm(false);
      setEditingTour(null);
      setFormData({ title: '', description: '', lokasi_id: '', pitch: 0, yaw: 0, hfov: 100, image: null });
      loadTours();
      alert('Virtual tour berhasil disimpan!');
    } catch (error) {
      console.error('Error saving tour:', error);
      alert('Gagal menyimpan virtual tour');
    }
  };

  const handleEdit = (tour) => {
    setEditingTour(tour);
    setFormData({
      title: tour.nama || tour.title,
      description: tour.deskripsi || tour.description,
      lokasi_id: tour.lokasi_id,
      pitch: tour.pitch,
      yaw: tour.yaw,
      hfov: tour.hfov,
      image: null
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus virtual tour ini?')) {
      try {
        await virtualTourService.deleteTour(id);
        loadTours();
        alert('Virtual tour berhasil dihapus!');
      } catch (error) {
        console.error('Error deleting tour:', error);
        alert('Gagal menghapus virtual tour');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-green-800">Kelola Virtual Tour</h1>
          <div className="flex gap-3">
            <a href="/pengelola/lokasi" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Kelola Lokasi
            </a>
            <button
              onClick={() => setShowForm(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Tambah Virtual Tour
            </button>
          </div>
        </div>

        {/* Info Alert */}
        {lokasi.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">
              ⚠️ Belum ada lokasi tersedia. 
              <a href="/pengelola/lokasi" className="font-medium underline ml-1">
                Tambah lokasi terlebih dahulu
              </a> sebelum membuat virtual tour.
            </p>
          </div>
        )}

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">
                {editingTour ? 'Edit Virtual Tour' : 'Tambah Virtual Tour'}
              </h2>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Lokasi</label>
                  <select
                    value={formData.lokasi_id}
                    onChange={(e) => setFormData({...formData, lokasi_id: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  >
                    <option value="">Pilih Lokasi</option>
                    {lokasi.map(loc => (
                      <option key={loc.id} value={loc.id}>
                        {loc.nama} (ID: {loc.id})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Judul</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Deskripsi</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    rows="3"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Pitch</label>
                    <input
                      type="number"
                      value={formData.pitch}
                      onChange={(e) => setFormData({...formData, pitch: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Yaw</label>
                    <input
                      type="number"
                      value={formData.yaw}
                      onChange={(e) => setFormData({...formData, yaw: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">HFOV</label>
                    <input
                      type="number"
                      value={formData.hfov}
                      onChange={(e) => setFormData({...formData, hfov: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border rounded-md"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Gambar 360°</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                    className="w-full px-3 py-2 border rounded-md"
                    required={!editingTour}
                  />
                  <p className="text-xs text-gray-500 mt-1">Max 50MB. Format: JPG, PNG</p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
                    disabled={lokasi.length === 0}
                  >
                    {editingTour ? 'Update' : 'Simpan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingTour(null);
                      setFormData({ title: '', description: '', lokasi_id: '', pitch: 0, yaw: 0, hfov: 100, image: null });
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

        {/* Tours List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-lg">Memuat data...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <div key={tour.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                  src={`http://localhost:5000${tour.image_path}`}
                  alt={tour.nama || tour.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2">{tour.nama || tour.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{tour.deskripsi || tour.description}</p>
                  <p className="text-xs text-gray-500 mb-4">
                    Lokasi ID: {tour.lokasi_id} | Tour ID: {tour.id}
                  </p>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(tour)}
                      className="flex-1 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(tour.id)}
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

        {!loading && tours.length === 0 && (
          <div className="text-center text-gray-600 mt-8">
            Belum ada virtual tour. Klik "Tambah Virtual Tour" untuk memulai.
          </div>
        )}
      </div>
    </div>
  );
}