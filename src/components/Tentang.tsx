import { Target, Eye, Clock } from 'lucide-react'

const tentangCards = [
  {
    icon: Eye,
    title: 'Visi',
    description:
      'Mencetak generasi Qur\'ani yang berakhlak mulia, berilmu luas, dan bermanfaat bagi umat dan bangsa.',
  },
  {
    icon: Target,
    title: 'Misi',
    description:
      'Menyelenggarakan pendidikan Islam terpadu yang mengintegrasikan nilai-nilai Al-Quran dengan ilmu pengetahuan modern.',
  },
  {
    icon: Clock,
    title: 'Sejarah',
    description:
      'Berdiri sejak tahun 2009, Ponpes Al-Madina telah berkontribusi dalam mencetak ribuan santri yang tersebar di seluruh Indonesia.',
  },
]

export default function Tentang() {
  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Tentang Kami
          </span>
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-dark mb-4">
            Mengenal Lebih Dekat
          </h2>
          <p className="font-opensans text-gray-600 max-w-2xl mx-auto">
            Pondok Pesantren Al-Madina Al-Islami Prabumulih adalah lembaga pendidikan Islam
            yang berkomitmen mencetak generasi Qur\'ani berakhlak mulia.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            {/* [TODO: Ganti dengan foto pengasuh ponpes] */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1585036156171-384164a8c675?w=600&q=80"
                alt="Pengasuh Ponpes Al-Madina"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-poppins font-bold text-xl">K.H. [Nama Pengasuh]</h3>
                <p className="text-white/80 text-sm">Pengasuh Ponpes Al-Madina</p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
          </div>

          {/* Cards Side */}
          <div className="space-y-6">
            {tentangCards.map((card, index) => (
              <div
                key={index}
                className="group bg-light hover:bg-white border border-transparent hover:border-primary/20 rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 group-hover:bg-primary rounded-xl flex items-center justify-center transition-colors duration-300">
                      <card.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-xl text-dark mb-2">
                      {card.title}
                    </h3>
                    <p className="font-opensans text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quote */}
            <blockquote className="bg-gradient-to-br from-primary to-secondary text-white p-6 rounded-xl mt-8">
              <p className="font-opensans italic text-lg mb-4">
                &ldquo;Sebaik-baik kalian adalah yang mempelajari Al-Qur\'an dan mengajarkannya.&rdquo;
              </p>
              <footer className="text-sm text-white/80">— HR. Bukhari</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
