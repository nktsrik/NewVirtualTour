'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { MdPhoto, MdMap, MdImage, MdAdminPanelSettings } from 'react-icons/md';
import Cookies from 'js-cookie';
import { authService } from '../../../lib/services/auth';

export default function PengelolaLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = Cookies.get('token');
      if (!token) {
        router.push('/login');
        return;
      }
      
      try {
        await authService.getProfile();
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Auth check failed:', error);
        Cookies.remove('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, [router]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Memuat...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const menu = [
    { name: 'Profil', path: '/pengelola/profil', icon: <FaUserCircle size={20} /> },
    { name: 'Lokasi', path: '/pengelola/lokasi', icon: <MdMap size={20} /> },
    { name: 'Galeri Media', path: '/pengelola/galeri', icon: <MdImage size={20} /> },
    { name: 'Virtual Tour', path: '/pengelola/virtual', icon: <MdPhoto size={20} /> },
    { name: 'Akses Pengelola', path: '/pengelola/akses', icon: <MdAdminPanelSettings size={20} /> },
  ];

  return (
    <div className="flex h-screen">
      {/* SIDEBAR */}
      <div className="w-64 bg-[#f7f7f7] flex flex-col">
        {/* Sidebar Top — logo */}
        <div className="h-16 bg-[#13511E] flex items-center px-4">
          <Image src="/logo.jpeg" alt="Kebun Raya Logo" width={150} height={150} className="mr-2" />
        </div>

        {/* Menu */}
        <div className="p-5 pt-6 text-[#16341B] flex-1">
          <ul className="space-y-3">
            {menu.map((item) => {
              const active = pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 p-3 rounded-lg transition cursor-pointer 
                      ${active ? 'bg-[#e0e9e3] font-semibold' : 'hover:bg-gray-200'}`}
                  >
                    <span className="text-[#16341B]">{item.icon}</span>
                    <span className="text-[#16341B]">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-[#13511E] text-white flex items-center px-6 shadow-md">
          {/* Kosongkan sisi kiri karena logo sudah di sidebar */}
          <div className="w-1/4"></div>

          {/* Search bar */}
          <div className="flex-1 flex justify-center">
            <input
              type="text"
              placeholder="Cari Lokasi"
              className="w-4/5 p-2 rounded-full border border-white bg-transparent text-white
                    placeholder-white px-4"
            />
          </div>

          {/* Profile */}
          <div className="w-1/4 flex justify-end items-center gap-4">
            <button onClick={() => router.push('/pengelola/profil')} className="cursor-pointer text-white">
              <FaUserCircle size={36} />
            </button>
            <button 
              onClick={handleLogout}
              className="text-white hover:text-gray-300 text-sm"
            >
              Logout
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6 overflow-auto bg-white text-[#16341B]">{children}</main>
      </div>
    </div>
  );
}
