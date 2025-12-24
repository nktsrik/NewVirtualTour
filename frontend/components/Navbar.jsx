'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import BackendStatus from './BackendStatus';

export default function Navbar() {
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const token = Cookies.get('token');
    if (token) {
      setIsLogin(true);
    }
  }, []);

  return (
    <>
      <nav className="w-full bg-white flex justify-center py-4 shadow-sm">
        <div className="w-[90%] max-w-7xl flex justify-between items-center">

          {/* LEFT — LOGO */}
          <div className="flex items-center gap-5 bg-[#2F5233] px-6 py-3 rounded-xl">
            <Image src="/logo.jpeg" width={45} height={45} alt="Logo" style={{width: 'auto', height: '45px'}} />
            <span className="text-white text-xl font-semibold">
              Kebun Raya Eka Karya
            </span>
          </div>

          {/* RIGHT — MENU */}
          <div className="flex items-center bg-white px-6 py-3 rounded-xl shadow">

            <Link href="/" className="mx-3 text-green-700 font-medium hover:text-green-900">
              Beranda
            </Link>

            <Link href="/virtual-tour" className="mx-3 text-green-700 font-medium hover:text-green-900">
              Virtual Tour
            </Link>

            <Link href="/koleksi" className="mx-3 text-green-700 font-medium hover:text-green-900">
              Koleksi
            </Link>

            <a
              href="https://tiketkebunraya.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-3 text-green-700 font-medium hover:text-green-900"
            >
              Pesan Tiket
            </a>

            {/* Kalau BELUM login */}
            {!isLogin && (
              <>
                <Link href="/login" className="mx-3 text-green-700 font-bold hover:text-green-900">
                  Login
                </Link>
              </>
            )}

            {/* Kalau SUDAH login */}
            {isLogin && (
              <>
                <Link href="/pengelola" className="mx-3 text-green-700 font-medium hover:text-green-900">
                  Kelola
                </Link>

                <button
                  onClick={() => {
                    Cookies.remove('token');
                    setIsLogin(false);
                    window.location.href = "/";
                  }}
                  className="mx-3 text-red-600 font-semibold hover:text-red-800"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </div>
      </nav>
      
      {/* Backend Status Bar */}
      <div className="w-full bg-gray-100 py-2">
        <div className="max-w-7xl mx-auto px-4">
          <BackendStatus />
        </div>
      </div>
    </>
  );
}
