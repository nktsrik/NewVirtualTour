'use client';

import { useState, useEffect } from 'react';
import api from '../lib/api';

export default function BackendStatus() {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('Mengecek koneksi...');

  useEffect(() => {
    checkBackendStatus();
  }, []);

  const checkBackendStatus = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`);
      if (response.ok) {
        setStatus('connected');
        setMessage('Backend terhubung');
      } else {
        throw new Error('Health check failed');
      }
    } catch (error) {
      setStatus('disconnected');
      setMessage('Backend tidak terhubung');
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return 'text-green-600';
      case 'disconnected': return 'text-red-600';
      default: return 'text-yellow-600';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'connected': return '✅';
      case 'disconnected': return '❌';
      default: return '⏳';
    }
  };

  return (
    <div className={`flex items-center gap-2 text-sm ${getStatusColor()}`}>
      <span>{getStatusIcon()}</span>
      <span>{message}</span>
    </div>
  );
}