import type { Metadata } from 'next';
import './globals.css';
import { AdminProvider } from '@/lib/auth';
import AudioPlayer from './AudioPlayer';

export const metadata: Metadata = {
  title: 'Cartas Perronas',
  description: 'Juego de cartas épico',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AdminProvider>
          <AudioPlayer />
          {children}
        </AdminProvider>
      </body>
    </html>
  );
}
