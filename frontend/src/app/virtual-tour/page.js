// 'use client';
// import { useEffect } from 'react';

// export default function VirtualTourViewer() {
//   useEffect(() => {
//     // PASANG CSS PANNELLUM
//     const style = document.createElement('link');
//     style.rel = 'stylesheet';
//     style.href = 'https://cdn.jsdelivr.net/npm/pannellum/build/pannellum.css';
//     document.head.appendChild(style);

//     // PASANG SCRIPT PANNELLUM
//     const script = document.createElement('script');
//     script.src = 'https://cdn.jsdelivr.net/npm/pannellum/build/pannellum.js';
//     script.async = true;

//     script.onload = () => {
//       if (window.pannellum) {
//         window.pannellum.viewer('panorama', {
//           type: 'equirectangular',
//           panorama: '/virtual/images/Gate1.JPG',
//           autoLoad: true,
//         });
//       } else {
//         console.error("Pannellum gagal dimuat");
//       }
//     };

//     document.body.appendChild(script);

//     return () => {
//       document.body.removeChild(script);
//     };
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-semibold mb-4 text-[#16341B]">Virtual Tour</h1>

//       <div
//         id="panorama"
//         style={{
//           width: '100%',
//           height: '85vh',
//           background: '#000',
//           borderRadius: '8px',
//         }}
//       ></div>
//     </div>
//   );
// }

'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { virtualTourService } from '../../../lib/services/virtualTour';

export default function VirtualTourViewer() {
  const viewerRef = useRef(null);
  const [tours, setTours] = useState([]);
  const [currentTour, setCurrentTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      const data = await virtualTourService.getAllTours();
      const tours = Array.isArray(data) ? data : (data.data || []);
      setTours(tours);
      if (tours.length > 0) {
        setCurrentTour(tours[0]);
      }
    } catch (error) {
      console.error('Error loading tours:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPanorama = (tour) => {
    if (typeof window !== 'undefined' && window.pannellum && tour) {
      try {
        const imageUrl = tour.image_path?.startsWith('/') 
          ? `http://localhost:5000${tour.image_path}` 
          : tour.image_path || '/virtual/images/Gate1.JPG';
        
        window.pannellum.viewer('panorama', {
          type: 'equirectangular',
          panorama: imageUrl,
          autoLoad: true,
          pitch: Number(tour.pitch) || 0,
          yaw: Number(tour.yaw) || 0,
          hfov: Number(tour.hfov) || 100,
          showControls: true,
        });
      } catch (error) {
        console.error('Error loading panorama:', error);
      }
    }
  };

  const handleTourChange = (tour) => {
    setCurrentTour(tour);
    loadPanorama(tour);
  };


  if (!mounted) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-4 text-[#16341B]">Virtual Tour</h1>
        <div className="flex justify-center items-center h-96">
          <div className="text-lg">Memuat...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6" suppressHydrationWarning>
      <Script 
        src="https://cdn.jsdelivr.net/npm/pannellum/build/pannellum.js" 
        strategy="afterInteractive"
        onLoad={() => {
          if (currentTour) {
            setTimeout(() => loadPanorama(currentTour), 500);
          }
        }}
      />

      <h1 className="text-2xl font-semibold mb-4 text-[#16341B]">Virtual Tour</h1>

      {loading ? (
        <div className="flex justify-center items-center h-96">
          <div className="text-lg">Memuat virtual tour...</div>
        </div>
      ) : (
        <>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pannellum/build/pannellum.css" />
          
          {/* Tour Selection */}
          {tours.length > 1 && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Pilih Lokasi:</label>
              <select 
                value={currentTour?.id || ''} 
                onChange={(e) => {
                  const tour = tours.find(t => t.id === parseInt(e.target.value));
                  handleTourChange(tour);
                }}
                className="px-3 py-2 border rounded-md"
              >
                {tours.map(tour => (
                  <option key={tour.id} value={tour.id}>
                    {tour.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Current Tour Info */}
          {currentTour && (
            <div className="mb-4 p-4 bg-green-50 rounded-lg">
              <h2 className="text-lg font-semibold text-green-800">{currentTour.title}</h2>
              <p className="text-green-600">{currentTour.description}</p>
            </div>
          )}

          {/* Panorama Viewer */}
          <div
            id="panorama"
            style={{
              width: '100%',
              height: '85vh',
              background: '#000',
              borderRadius: '8px',
            }}
          />
        </>
      )}
    </div>
  );
}
