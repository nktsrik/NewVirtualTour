'use client';
import { useState, useEffect } from 'react';

export default function TambahLokasiPage() {
  const [form, setForm] = useState({
    nama: '',
    kategori_id: '',
    deskripsi: '',
    audioFile: null,
    thumbnail: null,
  });

  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Ambil kategori
  useEffect(() => {
    fetch('http://localhost:5000/api/kategori-lokasi')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setKategoriList(data.data);
        }
      })
      .catch((err) => {
        console.error('Gagal ambil kategori:', err);
      });
  }, []);

  // Handle input
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files.length > 0) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Submit ke server
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        alert('❌ Kamu belum login');
        return;
      }

      const formData = new FormData();
      formData.append('nama', form.nama);
      formData.append('kategori_id', form.kategori_id);
      formData.append('deskripsi', form.deskripsi);

      if (form.thumbnail) {
        formData.append('thumbnail', form.thumbnail);
      }

      if (form.audioFile) {
        formData.append('audio', form.audioFile);
      }

      // ✅ PENTING: paksa status jadi DRAFT
      formData.append('status', 'draft');

      const res = await fetch('http://localhost:5000/api/lokasi/admin', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const result = await res.json();

      if (!res.ok) {
        alert('❌ Gagal: ' + (result.message || 'Server error'));
        return;
      }

      alert('✅ Lokasi berhasil disimpan sebagai DRAFT!');

      // Reset form
      setForm({
        nama: '',
        kategori_id: '',
        deskripsi: '',
        audioFile: null,
        thumbnail: null,
      });
    } catch (err) {
      console.error(err);
      alert('❌ Error saat mengirim ke server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full bg-white p-6">
      <div className="max-w-3xl mx-auto border-2 border-gray-400 rounded-xl p-8">
        <h1 className="text-lg font-semibold mb-6">Tambah Lokasi</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nama */}
          <div>
            <label className="block font-medium mb-1">
              Nama Lokasi <span className="text-red-600">*</span>
            </label>
            <input type="text" name="nama" value={form.nama} onChange={handleChange} className="w-full border border-gray-400 rounded-md p-2" required />
          </div>

          {/* Kategori */}
          <div>
            <label className="block font-medium mb-1">
              Kategori Lokasi <span className="text-red-600">*</span>
            </label>
            <select name="kategori_id" value={form.kategori_id} onChange={handleChange} className="w-full border border-gray-400 rounded-md p-2 bg-white" required>
              <option value="">-- Pilih Kategori --</option>
              {kategoriList.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nama}
                </option>
              ))}
            </select>
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block font-medium mb-1">
              Deskripsi <span className="text-red-600">*</span>
            </label>
            <textarea name="deskripsi" value={form.deskripsi} onChange={handleChange} rows={4} maxLength={250} className="w-full border border-gray-400 rounded-md p-2" required />
            <p className="text-sm text-gray-500 text-right">Maksimal 250 karakter</p>
          </div>

          {/* Audio */}
          <div>
            <label className="block font-medium mb-1">Audio (Opsional)</label>
            <input type="file" name="audioFile" accept="audio/*" onChange={handleChange} className="w-full" />
          </div>

          {/* Thumbnail */}
          <div>
            <label className="block font-medium mb-1">
              Thumbnail <span className="text-red-600">*</span>
            </label>
            <div className="border-2 border-dashed border-gray-400 rounded-md p-6 text-center">
              <input type="file" name="thumbnail" accept="image/*" onChange={handleChange} required className="block mx-auto" />
              <p className="text-sm text-gray-500 mt-2">Maksimal 5 MB</p>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-4">
            <button type="submit" disabled={loading} className="bg-red-600 text-white px-6 py-2 rounded-md disabled:opacity-60">
              {loading ? 'Menyimpan...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
