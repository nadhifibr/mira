'use client';
import { useState } from 'react';

const initialMessages = [
  { role: 'assistant', content: 'Halo! Aku MIRA, teman curhatmu. Apa yang ingin kamu ceritakan hari ini? 😊' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await res.json();
    setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
    setLoading(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="relative flex min-h-[calc(100vh-64px)] overflow-hidden items-center justify-center px-4">
      <div className="w-full max-w-xl">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
          <img src="/backgroundmira.svg" alt="Background MIRA" className="h-80 w-80 object-contain opacity-20" />
        </div>
        {/* Chat messages */}
        <div className="overflow-y-auto py-6 flex flex-col gap-3 no-scrollbar max-h-[calc(100vh-64px-150px)]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'rounded-br-sm'
                  : 'rounded-bl-sm'
              }`}
              style={
                msg.role === 'user'
                  ? {
                      background: 'linear-gradient(to bottom, #0053CE 0%, #002A68 100%)',
                      color: '#FFFFFF',
                    }
                  : {
                      backgroundColor: '#F9FBFF',
                      color: '#002A68',
                    }
              }
            >
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="text-sm px-4 py-2 rounded-2xl rounded-bl-sm italic" style={{ backgroundColor: '#F9FBFF', color: '#002A68' }}>
              MIRA sedang mengetik...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="py-4">
        <div className="flex gap-2 items-end">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik yang kamu rasakan saat ini"
            className="flex-1 bg-white border border-gray-300 rounded-xl px-12 py-3 text-sm text-[#0F172A] placeholder:text-[#D5D5D5] focus:outline-none focus:border-blue-400"
            style={{
              backgroundImage: "url('/addfile.svg')",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: '14px center',
              backgroundSize: '16px 16px',
            }}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={loading}
            className="h-14 w-14 rounded-xl hover:opacity-90 disabled:opacity-50 transition"
            style={{
              backgroundColor: 'transparent',
              backgroundImage: "url('/sendchat.svg')",
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundSize: '32px 32px',
            }}
            aria-label="Kirim"
          />
        </div>
        <p className="mt-3 text-sm text-[#6581AC]">
          MIRA <span className="font-semibold text-[#2F4D79]">bukan</span> pengganti psikolog/psikiater, dan tidak memberikan diagnosis medis
        </p>
      </div>
    </div>
  </div>
  );
}