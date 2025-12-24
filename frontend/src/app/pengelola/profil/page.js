'use client';

import { useState, useEffect } from 'react';

export default function ProfilPage() {
  const [profile, setProfile] = useState({ nama: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    // Fetch data profile pengelola
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/pengelola/me'); // endpoint profile pengelola
        const data = await res.json();
        if (data.success) {
          setProfile(data.data);
        }
      } catch (err) {
        console.error('Gagal fetch profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await fetch('http://localhost:5000/api/pengelola/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      alert('Profile berhasil diperbarui');
    } catch (err) {
      console.error('Gagal update profile:', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="p-8 text-[#16341B]">Loading...</div>;

  return (
    <div className="p-8 text-[#16341B]">
      <h1 className="text-2xl font-bold mb-4">Profil Pengelola</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block mb-1">Nama</label>
          <input
            type="text"
            className="border p-2 w-full rounded-md"
            value={profile.nama}
            onChange={(e) => setProfile({ ...profile, nama: e.target.value })}
          />
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            className="border p-2 w-full rounded-md"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />
        </div>

        {/* Bisa tambah password dsb. */}

        <button
          type="submit"
          disabled={updating}
          className="bg-[#16341B] text-white px-4 py-2 rounded-md"
        >
          {updating ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </form>
    </div>
  );
}
