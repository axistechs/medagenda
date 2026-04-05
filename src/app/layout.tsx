import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MedAgenda — Agendamiento Inteligente para Clínicas',
  description: 'Sistema inteligente de agendamiento de citas médicas. Gestiona doctores, pacientes y citas de forma eficiente.',
  keywords: ['agendamiento médico', 'citas médicas', 'clínica', 'salud', 'Chile'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className={`${inter.className} h-full bg-gray-50 antialiased`}>
        {children}
      </body>
    </html>
  );
}
