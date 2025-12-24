"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function AuthSection() {
  const router = useRouter();
  const [form, setForm] = useState({
    nama: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.nama.trim()) {
      newErrors.nama = 'Nama pengguna wajib diisi';
    }
    
    if (!form.email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    
    if (!form.password) {
      newErrors.password = 'Password wajib diisi';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Registrasi berhasil, silakan login.");
        router.push("/login");
      } else {
        setErrors({ general: data.message || 'Registrasi gagal' });
      }
    } catch (err) {
      console.error('Registration error:', err);
      setErrors({ general: 'Terjadi kesalahan jaringan. Silakan coba lagi.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen flex items-center justify-center bg-gray-900 relative">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center brightness-50"
          style={{
            backgroundImage: "url('/CandiKR.jpg')",
          }}
        />

        {/* Card */}
        <div className="relative z-10 bg-[#0f4d1b] w-full max-w-4xl rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10 shadow-lg">
          
          {/* FORM KIRI */}
          <div className="w-full md:w-1/2 text-white">
            <h2 className="text-xl font-semibold text-center mb-6">
              AUTENTIKASI
            </h2>

            {errors.general && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {errors.general}
              </div>
            )}

            <label htmlFor="nama" className="block text-sm mb-1">Nama Pengguna</label>
            <input
              id="nama"
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              className={`w-full mb-1 p-3 rounded-full bg-white text-black focus:outline-none focus:ring-2 ${
                errors.nama ? 'border-2 border-red-500 focus:ring-red-500' : 'focus:ring-green-500'
              }`}
              placeholder="Masukkan nama"
              required
            />
            {errors.nama && <p className="text-red-300 text-sm mb-3">{errors.nama}</p>}

            <label htmlFor="email" className="block text-sm mb-1">Alamat Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full mb-1 p-3 rounded-full bg-white text-black pr-10 focus:outline-none focus:ring-2 ${
                errors.email ? 'border-2 border-red-500 focus:ring-red-500' : 'focus:ring-green-500'
              }`}
              placeholder="Masukkan email"
              required
            />
            {errors.email && <p className="text-red-300 text-sm mb-3">{errors.email}</p>}

            <label htmlFor="password" className="block text-sm mb-1">Kata Sandi</label>
            <div className="relative mb-1">
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className={`w-full p-3 rounded-full bg-white text-black pr-10 focus:outline-none focus:ring-2 ${
                  errors.password ? 'border-2 border-red-500 focus:ring-red-500' : 'focus:ring-green-500'
                }`}
                placeholder="Masukkan password"
                required
                minLength={6}
              />
            </div>
            {errors.password && <p className="text-red-300 text-sm mb-3">{errors.password}</p>}

            <p className="text-sm text-center mb-6">
              Sudah punya akun?{" "}
              <a href="/login" className="text-green-300 underline">
                Masuk
              </a>
            </p>

            <button
              onClick={handleRegister}
              disabled={isLoading}
              className={`w-full py-3 rounded-full font-semibold ${
                isLoading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-[#7ca94f] hover:bg-[#6b9344] text-white'
              }`}
            >
              {isLoading ? 'Mendaftar...' : 'Daftar'}
            </button>
          </div>


          <div className="w-full md:w-1/2 flex flex-col items-center text-white">
            <img
              src="/karakter-bali.png"
              alt="Karakter"
              className="w-48 mb-4"
            />

            <button className="flex items-center gap-2 bg-[#7ca94f] px-5 py-2 rounded-full text-sm hover:bg-[#6b9344]">
              Masuk dengan Google
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
