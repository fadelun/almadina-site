'use client'

import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const fasilitasItems = [
  {
    id: 1,
    title: 'Asrama Putra/Putri',
    description: 'Tempat tinggal nyaman dengan pengawasan 24 jam',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80',
  },
  {
    id: 2,
    title: 'Masjid',
    description: 'Masjid utama untuk ibadah dan kegiatan keagamaan',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600&q=80',
  },
  {
    id: 3,
    title: 'Ruang Kelas',
    description: 'Kelas modern dengan fasilitas pembelajaran lengkap',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80',
  },
  {
    id: 4,
    title: 'Perpustakaan',
    description: 'Koleksi buku islami dan umum yang lengkap',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80',
  },
  {
    id: 5,
    title: 'Lab Komputer',
    description: 'Fasilitas teknologi untuk pembelajaran modern',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
  },
  {
    id: 6,
    title: 'Lapangan Olahraga',
    description: 'Area bermain dan olahraga untuk santri',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80',
  },
  {
    id: 7,
    title: 'Dapur & Kantin',
    description: 'Sajian makanan sehat dan halal untuk santri',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
  },
  {
    id: 8,
    title: 'Aula Serbaguna',
    description: 'Untuk acara besar dan kegiatan santri',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
  },
]

export default function Fasilitas() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const openLightbox = (id: number) => setSelectedImage(id)
  const closeLightbox = () => setSelectedImage(null)

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return
    const currentIndex = fasilitasItems.findIndex((item) => item.id === selectedImage)
    let newIndex

    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? fasilitasItems.length - 1 : currentIndex - 1
    } else {
      newIndex = currentIndex === fasilitasItems.length - 1 ? 0 : currentIndex + 1
    }

    setSelectedImage(fasilitasItems[newIndex].id)
  }

  const currentImage = fasilitasItems.find((item) => item.id === selectedImage)

  return (
    <section id="fasilitas" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Fasilitas
          </span>
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-dark mb-4">
            Fasilitas Lengkap
          </h2>
          <p className="font-opensans text-gray-600 max-w-2xl mx-auto">
            Kami menyediakan fasilitas lengkap dan nyaman untuk menunjang kegiatan belajar
            dan kehidupan santri sehari-hari.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {fasilitasItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-xl cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => openLightbox(item.id)}
            >
              {/* [TODO: Ganti dengan foto fasilitas asli] */}
              <img
                src={item.image}
                alt={item.title}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 ? 'h-full min-h-[300px] md:min-h-[400px]' : 'h-48'
                }`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="font-poppins font-semibold text-white text-lg">
                  {item.title}
                </h4>
                <p className="text-white/80 text-sm hidden md:block">{item.description}</p>
              </div>
              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && currentImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Tutup"
          >
            <X size={32} />
          </button>

          {/* Navigation Buttons */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateImage('prev')
            }}
            aria-label="Sebelumnya"
          >
            <ChevronLeft size={48} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateImage('next')
            }}
            aria-label="Selanjutnya"
          >
            <ChevronRight size={48} />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.image}
              alt={currentImage.title}
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <h3 className="font-poppins font-bold text-white text-xl mb-1">
                {currentImage.title}
              </h3>
              <p className="text-white/80">{currentImage.description}</p>
            </div>
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {fasilitasItems.findIndex((item) => item.id === selectedImage) + 1} / {fasilitasItems.length}
          </div>
        </div>
      )}
    </section>
  )
}
