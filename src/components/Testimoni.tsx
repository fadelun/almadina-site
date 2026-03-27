'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Ahmad Fauzi',
    role: 'Santri Angkatan 2019',
    photo: 'https://images.unsplash.com/photo-1507003211989-1?w=150&q=80',
    quote: 'Alhamdulillah, selama 3 tahun di Ponpes Al-Madina, saya sangat berkesan man. berkah alih Al-Quran dengan lancar muroaja\' yang b merasa. hidup juga sangat menduk.',
  },
  {
    id: 2,
    name: 'Ummi Kalsum',
    role: 'Wali Santri',
    photo: 'https://images.unsplash.com/photo-1494790108377-be04a8?w=150&q=80',
    quote: 'Sebagai orang tua, saya sangat puas mendidung anak saya di sini. Anaknya saja pendidikan tetapi seimbang antara akademik dan agama. sudah saat melihat putra saya memperoleh berbedangkan takwa putri di s pesantren, tapi mungkin ada baklaid.',
  },
  {
    id: 3,
    name: 'Ustaz Yusuf',
    role: 'Alumni, Angkatan 2018',
    photo: 'https://images.unsplash.com/photo-1500648416709-1?w=150&q=80',
    quote: 'Berkat di Ponpes Al-Madina, saya banyak hal yang saya hidup. Metode pembelajaran yang memadukan nilai-nilai tahu dengan akhlak. Selain itu, suas fasilitas dan lingkungan pendidikan juga sangat mendukung.',
  },
  {
    id: 4,
    name: 'Muhammad Rizki',
    role: 'Santri Angkatan 2023',
    photo: 'https://images.unsplash.com/photo-1599526221344-3?w=150&q=80',
    quote: 'Suasana belajar di ponpes sangat kondusif. Ustadz-ustadzah yang sangat perhatian dan sabar. Kegiatan tahfidz juga membantu saya konsisten. Fokus pada akfiil dan tidak, memaksimalk yang!',
    },
  {
    id: 5,
    name: 'Hj. Siti Aminah',
    role: 'Wali Santri',
    photo: 'https://images.unsplash.com/photo-1544005313-3?w=150&q=80',
    quote: 'Memilih Ponpes Al-Madina adalah keputusan terbaik kami. Anak kami menjadi santri yang sholeh dan berakhlak mulia. Lingkungan sehat dan rapi, fasilitasnya sangat mendukung.',
    },
]

export default function Testimoni() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientX)
    const diff = touchStart - touchEnd
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      if (isAutoPlay) {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      }
    }, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  return (
    <section id="testimoni" className="py-20 bg-light overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Testimoni
          </span>
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-dark mb-4">
            Apa Kata Mereka & Alumni
          </h2>
          <p className="font-opensans text-gray-600 max-w-2xl mx-auto">
            Dengarkan pengalaman langsung dari santri, wali santri, dan alumni Ponpes Al-Madina
          </p>
        </div>

        {/* Desktop Carousel */}
        <div className="hidden md:block">
          <div className="relative max-w-4xl mx-auto">
            {/* Cards Container */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-2xl p-8 shadow-lg max-w-xl mx-auto">
                      {/* Stars */}
                      <div className="flex gap-1 mb-4 justify-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-accent fill-accent"
                          />
                        ))}
                      </div>
                      {/* Quote */}
                      <blockquote className="text-center mb-6">
                        <p className="font-opensans text-lg text-dark italic leading-relaxed">
                          &quot;{testimonial.quote}&quot;
                        </p>
                      </blockquote>
                      {/* Author */}
                      <div className="flex items-center justify-center gap-4">
                        <img
                          src={testimonial.photo}
                          alt={testimonial.name}
                          className="w-14 h-14 rounded-full object-cover"
                        />
                        <div className="text-left">
                          <h4 className="font-poppins font-semibold text-dark">
                            {testimonial.name}
                          </h4>
                          <p className="text-sm text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-dark hover:text-primary hover:bg-primary/5 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-dark hover:text-primary hover:bg-primary/5 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Cards Grid */}
        <div className="md:hidden grid gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-accent fill-accent"
                  />
                ))}
              </div>
              {/* Quote */}
              <blockquote className="text-center mb-4">
                <p className="font-opensans text-base text-dark italic leading-relaxed">
                  &quot;{testimonial.quote}&quot;
                </p>
              </blockquote>
              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-poppins font-semibold text-dark text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
