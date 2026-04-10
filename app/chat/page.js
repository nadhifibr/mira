'use client';
import { useState } from 'react';
import Link from 'next/link';

const initialMessages = [
  { role: 'assistant', content: 'Halo! Aku MIRA, teman curhatmu. Apa yang ingin kamu ceritakan hari ini? 😊' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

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
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <div 
        className={`hidden md:flex h-full border-r border-gray-200 flex-col py-6 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-[25%] px-4' : 'w-[5%] px-2 items-center'}`}
        style={{ background: 'linear-gradient(to bottom, #FCFEFF 0%, #E4F2FF 100%)' }}
      >
        <div className={`flex ${isSidebarOpen ? 'justify-between' : 'justify-center'} items-center mb-4 px-2 w-full`}>
          {isSidebarOpen && <img src="/logo.svg" alt="Logo MIRA" className="h-10 w-auto transition-opacity duration-300" />}
          <img 
            src="/burger.svg" 
            alt="Menu" 
            className="h-8 w-8 cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0" 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          />
        </div>
        
        {isSidebarOpen && (
          <div className="flex flex-col w-full h-full">
            <div className="flex flex-col gap-2">
              {/* Buat Chat Baru */}
              <button 
                onClick={() => setMessages(initialMessages)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition-colors text-gray-700 font-medium w-full text-left"
              >
                <img src="/addfile.svg" alt="Buat chat baru" className="h-8 w-8 opacity-100 flex-shrink-0" />
                <span className="whitespace-nowrap">Buat chat baru</span>
              </button>

              {/* Cari Chat */}
              <button 
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-50 transition-colors text-gray-700 font-medium w-full text-left"
              >
                <img src="/findchat.svg" alt="Cari chat" className="h-8 w-8 opacity-100 flex-shrink-0" />
                <span className="whitespace-nowrap">Cari chat</span>
              </button>
            </div>

            <div className="mt-4 flex-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-4 whitespace-nowrap">Riwayat Percakapan</p>
              <div className="px-4 text-sm text-gray-500 italic whitespace-nowrap">
                Belum ada riwayat.
              </div>
            </div>
          </div>
        )}

        <div className={`mt-auto ${isSidebarOpen ? 'w-full px-2' : ''}`}>
          <Link 
            href="/" 
            className={`flex items-center gap-3 py-3 rounded-xl hover:bg-white/50 transition-colors text-gray-700 font-medium ${isSidebarOpen ? 'px-2' : 'justify-center w-full'}`}
            title="Beranda"
          >
            <img src="/backpage.svg" alt="Kembali" className="h-6 w-6 flex-shrink-0" />
            {isSidebarOpen && <span>Beranda</span>}
          </Link>
        </div>
      </div>

      {/* Main Chat Area */}
      <div 
        className={`w-full h-full relative flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${isSidebarOpen ? 'md:w-[75%]' : 'md:w-[95%]'}`}
        style={{ background: 'linear-gradient(to bottom, #FFFFFF 0%, #CCE6FF 67%, #C2E1FF 87%, #9DB7DF 100%)' }}
      >
        {/* Main Chat Area Header */}
        <div className="absolute top-0 left-0 w-full flex justify-between items-center p-6 px-8 z-10 pointer-events-none">
          <img src="/warning.svg" alt="Warning" className="h-6 w-auto cursor-pointer pointer-events-auto opacity-70 hover:opacity-100 transition-opacity" />
          <img src="/menukebab.svg" alt="Menu" className="h-6 w-auto cursor-pointer pointer-events-auto opacity-70 hover:opacity-100 transition-opacity" />
        </div>

        {/* Background logo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <img src="/backgroundmira.svg" alt="Background MIRA" className="h-32 w-32 object-contain opacity-100" />
        </div>
        
        {/* Chat window container */}
        <div className="w-full max-w-3xl h-full flex flex-col justify-between px-4 pb-4 pt-12 z-10">
          
          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-4 no-scrollbar pr-2">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] md:max-w-[75%] px-5 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' ? 'rounded-br-sm' : 'rounded-bl-sm shadow-sm border border-gray-100'
                  }`}
                  style={
                    msg.role === 'user'
                      ? {
                          background: 'linear-gradient(to bottom, #0053CE 0%, #002A68 100%)',
                          color: '#FFFFFF',
                        }
                      : {
                          backgroundColor: '#FFFFFF',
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
                <div className="text-sm px-5 py-3 rounded-2xl rounded-bl-sm italic shadow-sm border border-gray-100" style={{ backgroundColor: '#FFFFFF', color: '#002A68', opacity: 0.8 }}>
                  MIRA sedang mengetik...
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="pt-4">
            <div className="flex gap-2 items-end">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ketik yang kamu rasakan saat ini..."
                className="flex-1 bg-white border border-gray-300 rounded-2xl px-12 py-4 text-sm text-[#0F172A] shadow-sm placeholder:text-[#D5D5D5] focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all w-full"
                style={{
                  backgroundImage: "url('/addfile.svg')",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: '16px center',
                  backgroundSize: '20px 20px',
                }}
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={loading}
                className="h-[54px] w-[54px] rounded-2xl hover:opacity-90 disabled:opacity-50 transition-all flex-shrink-0"
                style={{
                  backgroundColor: 'transparent',
                  backgroundImage: "url('/sendchat.svg')",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  backgroundSize: '40px 40px',
                }}
                aria-label="Kirim"
              />
            </div>
            <p className="mt-3 text-xs text-center text-[#6581AC]">
              MIRA <span className="font-semibold text-[#2F4D79]">bukan</span> pengganti psikolog/psikiater, dan tidak memberikan diagnosis medis
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}