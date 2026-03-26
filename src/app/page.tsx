import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Tentang from '@/components/Tentang'
import Program from '@/components/Program'
import Fasilitas from '@/components/Fasilitas'
import Testimoni from '@/components/Testimoni'
import Kontak from '@/components/Kontak'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Tentang />
        <Program />
        <Fasilitas />
        <Testimoni />
        <Kontak />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
