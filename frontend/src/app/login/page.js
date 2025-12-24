'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { authService } from '../../../lib/services/auth';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    
    if (!form.password) {
      newErrors.password = 'Password wajib diisi';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setErrors({});

    try {
      const response = await authService.login(form.email, form.password);
      
      // Debug: log response data
      console.log('Login response:', response);
      console.log('Response data:', response.data);
      console.log('User data:', response.data?.user);
      console.log('Role name:', response.data?.user?.role_name);
      
      // Validasi response data
      if (!response || !response.success) {
        throw new Error('Login gagal');
      }
      
      // Ambil user data dari response.data
      const userData = response.data;
      if (!userData || !userData.user) {
        throw new Error('Data user tidak ditemukan');
      }
      
      const user = userData.user;
      // Fallback untuk role_name jika tidak ada
      const roleName = user.role_name || user.role || (user.role_id === 1 ? 'admin' : user.role_id === 2 ? 'pengelola' : 'visitor');
      
      if (!roleName) {
        console.error('User object:', user);
        throw new Error('Role user tidak ditemukan');
      }
      
      alert('Login berhasil!');
      
      // arahkan sesuai role_name
      const userRole = roleName;
      if (userRole === 'pengelola') {
        router.push('/pengelola');
      } else if (userRole === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    } catch (err) {
      console.error('Login error:', err);
      const errorMessage = err?.response?.data?.message || err?.message || 'Gagal login';
      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen flex items-center justify-center bg-gray-900 relative">
        {/* Background */}
        <div className="absolute inset-0 bg-cover bg-center brightness-50" style={{ backgroundImage: "url('/CandiKR.jpg')" }} />

        {/* Card Login */}
        <div className="relative z-10 bg-[#0f4d1b] w-full max-w-md rounded-3xl p-10 shadow-lg text-white">
          <div className="text-center mb-6">
            <h2 className="text-lg font-semibold">Kebun Raya Bedugul</h2>
          </div>

          {errors.general && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {errors.general}
            </div>
          )}

          {/* Email */}
          <label htmlFor="email" className="block text-sm mb-1">Alamat Email</label>
          <input 
            id="email"
            type="email" 
            name="email" 
            value={form.email} 
            onChange={handleChange} 
            placeholder="Masukkan email" 
            className={`w-full mb-1 p-3 rounded-full bg-white text-black focus:outline-none focus:ring-2 ${
              errors.email ? 'border-2 border-red-500 focus:ring-red-500' : 'focus:ring-green-400'
            }`}
            required
          />
          {errors.email && <p className="text-red-300 text-sm mb-3">{errors.email}</p>}

          {/* Password */}
          <label htmlFor="password" className="block text-sm mb-1">Kata Sandi</label>
          <div className="relative mb-1">
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Masukkan kata sandi"
              className={`w-full p-3 rounded-full bg-white text-black pr-10 focus:outline-none focus:ring-2 ${
                errors.password ? 'border-2 border-red-500 focus:ring-red-500' : 'focus:ring-green-400'
              }`}
              required
            />
            {/* Icon mata (dekoratif) */}
            <span className="absolute right-4 top-3 text-gray-500">👁️</span>
          </div>
          {errors.password && <p className="text-red-300 text-sm mb-3">{errors.password}</p>}

          {/* Lupa Password - Disabled for now */}
          <div className="text-right mb-4">
            <span className="text-xs text-gray-400">
              Lupa Kata Sandi? (Segera hadir)
            </span>
          </div>

          {/* Tombol Masuk */}
          <button 
            onClick={handleLogin} 
            disabled={loading}
            className="w-full bg-[#7ca94f] hover:bg-[#6b9344] disabled:opacity-50 text-white py-3 rounded-full font-semibold mb-6"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>

          {/* Ilustrasi */}
          <div className="flex justify-center gap-4">
            <img src="/karakter-bali.png" alt="Ilustrasi" className="w-20" />
          </div>
        </div>
      </section>
    </>
  );
}
