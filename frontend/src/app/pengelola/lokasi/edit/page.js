'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditLokasi() {
  const { id } = useParams(); // menangkap id dari URL
  const router = useRouter();
  const [nama, setNama] = useState('');
  const [status, setStatus] = useState('draft');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/lokasi/${id}`);
        const data = await res.json();
        if (data.success) {
          setNama(data.data.nama);
          setStatus(data.data.status_nama);
        }
      } catch (err) {
        console.error('Gagal fetch lokasi:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:5000/api/lokasi/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama, status_nama: status }),
      });
      router.push('/pengelola/lokasi'); // navigasi tanpa reload
    } catch (err) {
      console.error('Gagal update lokasi:', err);
    }
  };

  if (loading)
    return <div className="p-8 text-[#16341B]">Loading data lokasi...</div>;

  return (
    <div className="p-8 text-[#16341B]">
      <h1 className="text-2xl font-bold mb-4">Edit Lokasi</h1>

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block mb-1">Nama Lokasi</label>
          <input
            type="text"
            className="border p-2 w-full rounded-md"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1">Status</label>
          <select
            className="border p-2 w-full rounded-md"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="draft">Draft</option>
            <option value="pending">Pending</option>
            <option value="published">Published</option>
          </select>
        </div>

        <button className="bg-[#16341B] text-white px-4 py-2 rounded-md">
          Update
        </button>
      </form>
    </div>
  );
}
