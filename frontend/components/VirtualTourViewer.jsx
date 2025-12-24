'use client';
import { useEffect, useRef } from 'react';

export default function VirtualTourViewer({ imageUrl, hotspots, infoPoints, pitch = 0, yaw = 0, hfov = 100 }) {
  const viewerRef = useRef(null);
  const pannellumInstance = useRef(null);

  useEffect(() => {
    // Load Pannellum from CDN
    const loadPannellum = () => {
      if (window.pannellum) {
        initViewer();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';
      script.async = true;
      document.body.appendChild(script);

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';
      document.head.appendChild(link);

      script.onload = () => {
        initViewer();
      };

      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      };
    };

    const initViewer = () => {
      if (pannellumInstance.current) {
        pannellumInstance.current.destroy();
      }

      const formattedHotspots = hotspots.map(h => ({
        pitch: parseFloat(h.pitch),
        yaw: parseFloat(h.yaw),
        type: 'scene',
        text: h.text,
        sceneId: h.target_tour_id
      }));

      const formattedInfoPoints = infoPoints.map(ip => ({
        pitch: parseFloat(ip.pitch),
        yaw: parseFloat(ip.yaw),
        type: 'info',
        text: ip.judul,
        description: ip.deskripsi
      }));

      pannellumInstance.current = window.pannellum.viewer(viewerRef.current, {
        type: 'equirectangular',
        panorama: imageUrl,
        autoLoad: true,
        pitch: pitch,
        yaw: yaw,
        hfov: hfov,
        hotSpots: [...formattedHotspots, ...formattedInfoPoints],
        showControls: true,
        mouseZoom: true,
        draggable: true,
      });
    };

    loadPannellum();

    return () => {
      if (pannellumInstance.current) {
        pannellumInstance.current.destroy();
      }
    };
  }, [imageUrl, hotspots, infoPoints, pitch, yaw, hfov]);

  return (
    <div 
      ref={viewerRef} 
      className="w-full h-[calc(100vh-80px)]"
      style={{ background: '#000' }}
    />
  );
}