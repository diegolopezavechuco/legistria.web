import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LEGISTRÍA CONSULTORÍA | Asesoría jurídica y trámites en Hermosillo',
  description:
    'Divorcios, asesoría jurídica, trámites notariales, pensión alimenticia, cancelación de hipoteca, permisos y licencias. Agenda tu cita por WhatsApp.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
