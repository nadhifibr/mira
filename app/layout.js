import { Geist } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const geist = Geist({ subsets: ['latin'] });

export const metadata = {
  title: 'MIRA — Someone to talk to',
  description: 'Teman curhat kesehatan mental kamu',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={geist.className}>
        <nav style={{ backgroundColor: '#1E3A5F' }} className="px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-white font-bold text-lg">MIRA</span>
            <span className="text-blue-300 text-xs ml-2">Someone to talk to</span>
          </div>
          <div className="flex gap-6">
            <Link href="/" className="text-white text-sm hover:text-blue-300">Beranda</Link>
            <Link href="/chat" className="text-white text-sm hover:text-blue-300">Chat MIRA</Link>
            <Link href="/emergency" className="text-red-400 text-sm hover:text-red-300 font-medium">Bantuan Darurat</Link>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}