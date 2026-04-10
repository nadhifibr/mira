import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'] });

export const metadata = {
  title: 'MIRA — Someone to talk to',
  description: 'Teman curhat kesehatan mental kamu',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={geist.className}>
        <main>{children}</main>
      </body>
    </html>
  );
}