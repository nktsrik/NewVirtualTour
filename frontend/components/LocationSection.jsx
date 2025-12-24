'use client';

import { useState, useEffect } from 'react';
import { virtualTourService } from '../lib/services/virtualTour';

export default function LocationSection() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    try {
      const data = await virtualTourService.getAllTours();
      const tours = Array.isArray(data) ? data : (data.data || []);
      setLocations(tours.slice(0, 3));
    } catch (error) {
      console.error('Error loading locations:', error);
      setLocations([
        {
          title: "Taman Rhododendron",
          description: "Area koleksi tanaman Rhododendron dengan pemandangan indah.",
          image_path: "/TamanRhododendron.jpg",
        },
        {
          title: "Taman Kaktus",
          description: "Koleksi berbagai jenis kaktus dari berbagai daerah.",
          image_path: "/images/lokasi2.jpg",
        },
        {
          title: "Taman Panca Yadnya",
          description: "Area edukasi budaya dan tanaman upacara Bali.",
          image_path: "/images/lokasi3.jpg",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="lokasi" className="w-full bg-[#F2E4DB]">
      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* Judul */}
        <h2 className="text-3xl font-bold text-[#6C584C] mb-2">Lokasi</h2>

        <div className="h-[6px] w-[300px] rounded-full mb-10"
            style={{
            background: "linear-gradient(to right, #6C584C 0 80px, #6C584C66 80px 300px)"
            }}>
        </div>


        {/* Card lokasi */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-lg text-gray-600">Memuat lokasi...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {locations.map((loc, index) => (
              <div
                key={loc.id || index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => window.location.href = '/virtual-tour'}
              >
                <img
                  src={loc.image_path?.startsWith('/') ? `http://localhost:5000${loc.image_path}` : loc.image_path}
                  alt={loc.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold text-xl text-[#6C584C]">
                    {loc.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2">{loc.description || loc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
