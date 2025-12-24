'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '../../../lib/api';

export default function PengelolaDashboard() {
  const [stats, setStats] = useState({
    totalTours: 0,
    totalHotspots: 0,
    totalInfoPoints: 0,
    recentTours: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load virtual tours
      const toursResponse = await api.get('/virtual-tour');
      const tours = Array.isArray(toursResponse.data?.data) ? toursResponse.data.data : [];
      
      // Load hotspots
      let hotspots = [];
      try {
        const hotspotsResponse = await api.get('/hotspot');
        hotspots = Array.isArray(hotspotsResponse.data?.data) ? hotspotsResponse.data.data : [];
      } catch (error) {
        console.log('Hotspots endpoint not available');
      }
      
      // Load info points
      let infoPoints = [];
      try {
        const infoPointsResponse = await api.get('/info-point');
        infoPoints = Array.isArray(infoPointsResponse.data?.data) ? infoPointsResponse.data.data : [];
      } catch (error) {
        console.log('Info points endpoint not available');
      }
      
      setStats({
        totalTours: tours.length,
        totalHotspots: hotspots.length,
        totalInfoPoints: infoPoints.length,
        recentTours: tours.slice(0, 3) // Show last 3 tours
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard Pengelola</h1>
              <p className="text-gray-600">Kelola Virtual Tour Kebun Raya Bedugul</p>
            </div>
            <div className="flex gap-3">
              <Link href="/pengelola/virtual" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                Kelola Virtual Tour
              </Link>
              <Link href="/pengelola/hotspots" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Kelola Hotspots
              </Link>
              <Link href="/pengelola/info-points" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                Kelola Info Points
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Virtual Tour</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalTours}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Hotspots</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalHotspots}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Info Points</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalInfoPoints}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Tours */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Virtual Tour Terbaru</h3>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="text-center py-4">Memuat data...</div>
              ) : stats.recentTours.length > 0 ? (
                <div className="space-y-4">
                  {stats.recentTours.map((tour) => (
                    <div key={tour.id} className="flex items-center space-x-4">
                      <img
                        src={`http://localhost:5000${tour.image_path}`}
                        alt={tour.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{tour.nama || tour.title}</h4>
                        <p className="text-sm text-gray-500">{tour.deskripsi || tour.description}</p>
                      </div>
                    </div>
                  ))}
                  <Link href="/pengelola/virtual" className="block text-center text-green-600 hover:text-green-700 font-medium">
                    Lihat Semua Virtual Tour →
                  </Link>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Belum ada virtual tour</p>
                  <Link href="/pengelola/virtual" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                    Buat Virtual Tour Pertama
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Aksi Cepat</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <Link href="/pengelola/virtual" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">Tambah Virtual Tour</p>
                      <p className="text-sm text-gray-500">Buat virtual tour baru</p>
                    </div>
                  </div>
                </Link>

                <Link href="/pengelola/hotspots" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">Kelola Hotspots</p>
                      <p className="text-sm text-gray-500">Tambah navigasi antar tour</p>
                    </div>
                  </div>
                </Link>

                <Link href="/pengelola/info-points" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">Kelola Info Points</p>
                      <p className="text-sm text-gray-500">Tambah informasi detail</p>
                    </div>
                  </div>
                </Link>

                <Link href="/virtual-tour" className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">Preview Virtual Tour</p>
                      <p className="text-sm text-gray-500">Lihat hasil virtual tour</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}