'use client';
import Link from "next/link";

export default function BreadcrumbSection() {
  return (
    <div className="w-full bg-green-700 py-3">
      <div className="max-w-6xl mx-auto px-4 text-white font-semibold flex justify-center gap-12">

        <Link href="/" className="hover:text-gray-200">
          Beranda
        </Link>

        <Link href="#lokasi" className="hover:text-gray-200">
          Lokasi
        </Link>

        <Link href="/galeri" className="hover:text-gray-200">
          Galeri Media
        </Link>

        <Link href="/tentang" className="hover:text-gray-200">
          Tentang
        </Link>

      </div>
    </div>
  );
}
