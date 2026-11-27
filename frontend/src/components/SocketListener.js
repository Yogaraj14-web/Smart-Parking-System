// components/SocketListener.js
"use client";
import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { API_URL } from '@/config';

export default function SocketListener() {
  useEffect(() => {
    const socket = io(API_URL, {
      transports: ['polling'],
      extraHeaders: { 'bypass-tunnel-reminder': 'true' }
    });

    socket.on('live_update', (data) => {
      console.log("⚡ Global Live Update Received:", data);
      window.dispatchEvent(new Event('refresh_parking_data'));
    });

    socket.on('connect_error', (err) => {
      console.error("SocketListener connection error:", err.message);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return null;
}