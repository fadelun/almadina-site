import { BookOpen, GraduationCap, Award, Palette } from 'lucide-react'

const programs = [
  {
    icon: BookOpen,
    title: 'Tahfidz Al-Quran',
    description:
      'Program unggulan menghafal Al-Quran 30 Juz dengan metode mutqin dan talaqqi bersama ustadz/ustadzah berpengalaman.',
    features: ['Target 30 Juz', 'Metode Mutqin', 'Muraja\'ah Harian'],
    color: 'bg-green-500',
  },
  {
    icon: GraduationCap,
    title: 'Pendidikan Formal',
    description:
      'Kurikulum nasional terpadu dengan nilai-nilai Islam. Tersedia jenjang SMP dan SMA terakreditasi.',
    features: ['SMP/SW', 'SMA/SA', 'Kurikulum Merdeka'],
    color: 'bg-blue-500',
  },
  {
    icon: Award,
    title: 'Ma\'had Aly (S1)',
    description:
      'Pendidikan tinggi setara S1 dengan fokus kajian kitab kuning dan ilmu keislaman mendalam.',
    features: ['Ijazah S1', 'Kajian Kitab', 'Bimbingan Tahsin'],
    color: 'bg-purple-500',
  },
  {
    icon: Palette,
    title: 'Ekstrakurikuler',
    description:
      'Pengembangan bakat dan keterampilan melalui berbagai kegiatan positif untuk membentuk santri yang seimbang.',
    features: ['Bahasa Arab & Inggris', 'Pencak Silat', 'Tilawah & Kaligrafi'],
    color: 'bg-orange-500',
  },
]

export default function Program() {
  return (
    <section id="program" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Program Kami
          </span>
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-dark mb-4">
            Program Unggulan
          </h2>
          <p className="font-opensans text-gray-600 max-w-2xl mx-auto">
            Berbagai program pendidikan yang dirancang untuk mencetak santri yang Qur\'ani,
            berilmu, dan siap menghadapi tantangan zaman.
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Card Header with Icon */}
              <div className={`${program.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
                <program.icon className="w-12 h-12 relative z-10" />
                <h3 className="font-poppins font-bold text-xl mt-4 relative z-10">
                  {program.title}
                </h3>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="font-opensans text-gray-600 text-sm leading-relaxed mb-4">
                  {program.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-dark">
                      <svg
                        className="w-4 h-4 text-primary flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6">
                <a
                  href="https://wa.me/6282174464100?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20program%20${program.title}"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:text-primary-dark font-semibold text-sm group-hover:underline"
                >
                  Pelajari Lebih Lanjut
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-center text-white">
          <h3 className="font-poppins font-bold text-2xl mb-3">
            Bingung Pilih Program yang Tepat?
          </h3>
          <p className="font-opensans text-white/90 mb-6 max-w-xl mx-auto">
            Konsultasikan gratis dengan tim kami untuk mengetahui program yang paling sesuai
            untuk putra/putri Anda.
          </p>
          <a
            href="https://wa.me/6282174464100?text=Assalamualaikum,%20saya%20ingin%20konsultasi%20tentang%20program%20ponpes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-3 rounded-full hover:bg-accent hover:text-dark transition-colors duration-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Konsultasi Gratis
          </a>
        </div>
      </div>
    </section>
  )
}
