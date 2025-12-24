'use client';
import { useState } from 'react';
import api from '../../../lib/api';
import Cookies from 'js-cookie';

export default function TestAuth() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testBackend = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/virtual-tour');
      const data = await response.json();
      setResult(`Backend Status: ${response.status}\nResponse: ${JSON.stringify(data, null, 2)}`);
    } catch (error) {
      setResult(`Backend Error: ${error.message}`);
    }
    setLoading(false);
  };

  const testAuth = async () => {
    setLoading(true);
    try {
      const response = await api.get('/virtual-tour');
      setResult(`Auth Test Success: ${JSON.stringify(response.data, null, 2)}`);
    } catch (error) {
      setResult(`Auth Test Error: ${error.response?.status} - ${error.response?.data?.message || error.message}`);
    }
    setLoading(false);
  };

  const checkToken = () => {
    const token = Cookies.get('token');
    setResult(`Token: ${token || 'No token found'}`);
  };

  const testCreateTour = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('nama', 'Test Tour');
      formData.append('deskripsi', 'Test Description');
      formData.append('lokasi_id', '1');
      formData.append('pitch', '0');
      formData.append('yaw', '0');
      formData.append('hfov', '100');
      
      // Create a dummy image file for testing
      const blob = new Blob(['dummy image data'], { type: 'image/jpeg' });
      formData.append('image', blob, 'test.jpg');
      
      const response = await api.post('/virtual-tour', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(`Create Success: ${JSON.stringify(response.data, null, 2)}`);
    } catch (error) {
      setResult(`Create Error: ${error.response?.status}\nMessage: ${error.response?.data?.message}\nFull Error: ${JSON.stringify(error.response?.data, null, 2)}`);
    }
    setLoading(false);
  };

  const testLokasi = async () => {
    setLoading(true);
    try {
      const response = await api.get('/lokasi');
      setResult(`Lokasi Data: ${JSON.stringify(response.data, null, 2)}`);
    } catch (error) {
      setResult(`Lokasi Error: ${error.response?.status} - ${error.response?.data?.message || error.message}`);
    }
    setLoading(false);
  };

  const clearToken = () => {
    Cookies.remove('token');
    setResult('Token cleared');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Authentication Test</h1>
      
      <div className="space-y-4 mb-6">
        <button 
          onClick={testBackend}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Backend
        </button>
        
        <button 
          onClick={testAuth}
          disabled={loading}
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Auth API
        </button>
        
        <button 
          onClick={checkToken}
          className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
        >
          Check Token
        </button>
        
        <button 
          onClick={clearToken}
          className="bg-red-500 text-white px-4 py-2 rounded mr-2"
        >
          Clear Token
        </button>
        
        <button 
          onClick={testCreateTour}
          disabled={loading}
          className="bg-purple-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Create Tour
        </button>
        
        <button 
          onClick={testLokasi}
          disabled={loading}
          className="bg-orange-500 text-white px-4 py-2 rounded mr-2"
        >
          Test Lokasi
        </button>
      </div>

      <div className="bg-gray-100 p-4 rounded">
        <h3 className="font-bold mb-2">Result:</h3>
        <pre className="whitespace-pre-wrap">{result}</pre>
      </div>
    </div>
  );
}