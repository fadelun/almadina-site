import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ponpes Al-Madina Prabumulih - Mencetak Generasi Qur\'ani Berakhlak Mulia',
  description: 'Pondok Pesantren Al-Madina Al-Islami Prabumulih, Sumatera Selatan. Mencetak generasi Qur\'ani berakhlak mulia melalui program Tahfidz, Pendidikan Formal, dan Ma\'had Aly.',
  keywords: 'ponpes prabumulih, pondok pesanten sumsel, tahfidz, ma\'had aly, al-madina, pendidikan islam',
  authors: [{ name: 'Ponpes Al-Madina' }],
  openGraph: {
    title: 'Ponpes Al-Madina Prabumulih',
    description: 'Mencetak Generasi Qur\'ani Berakhlak Mulia',
    url: 'https://ponpesalmadina.sch.id',
    siteName: 'Ponpes Al-Madina Prabumulih',
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="bg-light text-dark antialiased">
        {children}
      </body>
    </html>
  )
}
