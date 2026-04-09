import Link from 'next/link';

export default function EmergencyPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center px-4 py-10">
      <div className="max-w-md w-full">

        {/* Banner */}
        <div className="bg-red-600 text-white text-center rounded-2xl px-6 py-5 mb-8">
          <p className="text-lg font-bold">Kamu tidak sendirian.</p>
          <p className="text-sm mt-1 opacity-90">Bantuan tersedia sekarang. Kamu berhak mendapat dukungan. 💙</p>
        </div>

        {/* Hotline */}
        <h2 style={{ color: '#1E3A5F' }} className="text-sm font-semibold uppercase tracking-wide mb-3">
          Hubungi Sekarang
        </h2>
        <div className="flex flex-col gap-3 mb-8">
          <a
            href="tel:119"
            className="flex items-center justify-between bg-white border-2 border-red-400 rounded-2xl px-5 py-4 hover:bg-red-50 transition"
          >
            <div>
              <p className="font-semibold text-gray-800">Into The Light Indonesia</p>
              <p className="text-sm text-gray-500">119 ext 8</p>
            </div>
            <span className="text-2xl">📞</span>
          </a>
          <a
            href="tel:02178842580"
            className="flex items-center justify-between bg-white border-2 border-red-400 rounded-2xl px-5 py-4 hover:bg-red-50 transition"
          >
            <div>
              <p className="font-semibold text-gray-800">Yayasan Pulih</p>
              <p className="text-sm text-gray-500">(021) 788-42580</p>
            </div>
            <span className="text-2xl">📞</span>
          </a>
        </div>

        {/* Langkah pertama */}
        <h2 style={{ color: '#1E3A5F' }} className="text-sm font-semibold uppercase tracking-wide mb-3">
          Langkah Pertama Jika Kamu Merasa Krisis
        </h2>
        <div className="flex flex-col gap-3 mb-8">
          {[
            { num: '1', text: 'Tarik napas dalam pelan-pelan. Kamu aman sekarang.' },
            { num: '2', text: 'Hubungi orang yang kamu percaya — teman, keluarga, siapapun.' },
            { num: '3', text: 'Hubungi salah satu hotline di atas. Mereka siap membantu.' },
          ].map((step) => (
            <div key={step.num} className="flex gap-4 bg-white rounded-2xl px-5 py-4 border border-gray-200">
              <span
                style={{ backgroundColor: '#1E3A5F' }}
                className="w-7 h-7 rounded-full text-white text-sm font-bold flex items-center justify-center flex-shrink-0"
              >
                {step.num}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        {/* Back to chat */}
        <Link
          href="/chat"
          style={{ backgroundColor: '#1E3A5F' }}
          className="block w-full text-center py-3 rounded-xl text-white font-medium hover:opacity-90 transition"
        >
          💬 Kembali ke Chat MIRA
        </Link>

      </div>
    </div>
  );
}