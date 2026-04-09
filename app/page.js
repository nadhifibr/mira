'use client';
import { useState } from 'react';
import Link from 'next/link';

const moods = [
  { label: 'Senang', emoji: '😊', value: 'senang', color: 'bg-yellow-100 hover:bg-yellow-200 border-yellow-300' },
  { label: 'Netral', emoji: '😐', value: 'netral', color: 'bg-blue-100 hover:bg-blue-200 border-blue-300' },
  { label: 'Sedih', emoji: '😢', value: 'sedih', color: 'bg-purple-100 hover:bg-purple-200 border-purple-300' },
];

export default function Home() {
  const [confirmed, setConfirmed] = useState('');

  async function handleMood(mood) {
    await fetch('/api/mood', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mood }),
    });
    setConfirmed(mood);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <h1 style={{ color: '#1E3A5F' }} className="text-2xl font-bold mb-2">
          Halo! Gimana perasaanmu hari ini?
        </h1>
        <p className="text-gray-500 text-sm mb-8">Cerita dulu sama MIRA, yuk.</p>

        <div className="flex gap-4 justify-center mb-6">
          {moods.map((m) => (
            <button
              key={m.value}
              onClick={() => handleMood(m.value)}
              className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${m.color}`}
            >
              <span className="text-4xl mb-1">{m.emoji}</span>
              <span className="text-sm font-medium text-gray-700">{m.label}</span>
            </button>
          ))}
        </div>

        {confirmed && (
          <p className="text-green-600 text-sm mb-6">
            Mood <strong>{confirmed}</strong> tercatat! Makasih udah sharing 🙏
          </p>
        )}

        <div className="flex flex-col gap-3 mt-4">
          <Link
            href="/chat"
            style={{ backgroundColor: '#1E3A5F' }}
            className="w-full py-3 rounded-xl text-white font-medium hover:opacity-90 transition"
          >
            💬 Ngobrol sama MIRA
          </Link>
          <Link
            href="/emergency"
            className="w-full py-3 rounded-xl text-red-600 font-medium border-2 border-red-400 hover:bg-red-50 transition"
          >
            🆘 Butuh Bantuan Segera?
          </Link>
        </div>
      </div>
    </div>
  );
}