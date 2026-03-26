'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

export default function Kontak() {
  const [formData, setFormData] = useState({
    nama: '',
    asalSekolah: '',
    noWhatsapp: '',
    email: '',
    program: '',
    pesan: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const message = `Assalamualaikum, saya ingin mendaftar di Ponpes Al-Madina.

*Nama:* ${formData.nama}
*Asal Sekolah:* ${formData.asalSekolah}
*No WhatsApp:* ${formData.noWhatsapp}
*Email:* ${formData.email || '-'}
*Program:* ${formData.program || '-'}
*Pesan:* ${formData.pesan || '-'}

Terima kasih.`

    const waLink = `https://wa.me/6282174464100?text=${encodeURIComponent(message)}`
    window.open(waLink, '_blank')
    setIsSubmitting(false)
  }

  return (
    <section id="kontak" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
            Kontak
          </span>
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-dark mb-4">
            Hubungi Kami
          </h2>
          <p className="font-opensans text-gray-600 max-w-2xl mx-auto">
            Punya pertanyaan? Ingin mendaftar? Hubungi kami langsung form di bawah atau langsung WhatsApp
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-light rounded-xl p-6">
              <h3 className="font-poppins font-semibold text-lg text-dark mb-4">
                Informasi Kontak
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Alamat</p>
                    <p className="text-sm text-gray-600">
                      Jl. Laa Tahzan, Gn. Ibul, Prabumulih Timur, Sumsel 31146
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Telepon</p>
                    <a href="tel:+6282174464100" className="text-sm text-primary hover:underline">
                      +62 821-7446-4100
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Email</p>
                    <a href="mailto:info@ponpesalmadina.sch.id" className="text-sm text-primary hover:underline">
                      info@ponpesalmadina.sch.id
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Jam Operasional</p>
                    <p className="text-sm text-gray-600">
                      Senin - Sore: 08.00 - 17.00 WIB
                      <br />
                      Sabtu - Minggu: 08.00 - 15.00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-light rounded-xl p-6">
              <h3 className="font-poppins font-semibold text-lg text-dark mb-4">
                Ikuti Kami
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/ponpesalmadinaprabumulih"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-purple-500 to-p-2 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.193 12.032 6.107c-5.003 6.037 6.103 5.027-.101c-.766.604-.002-1.819-1.814-.604-.599-.766-.604-.002-1.892 1.892 1.642 1.351.271-1.351 1.643-.174.266 1.639.30-.40-.783-.0-1.6-3.867 3.15-.035.608-.389-2.34 1.83l2.34-1.84-.608 2.6 4.176-1.6 3.389-3.84-2.176 1.032-2.82-.598-.702-.436-.672 1.799 3.42l1.524c5.032 2.28 4.25-5.51 4.25-8 1.017-.237-.16-1.3-.598-.266 1.3-.651-3.25-.84.67-.64-.27.714 3.757-.1c-1.1-.16 3.152-.145 3.152-.172c-.237.198-.046 2.15c0 .046 2.15-.39-.266-1.716-.599-2.313-.213-.084-.47-.082 2.062 3.067-1.857-2.676-.382c2.612-.763-1.399-.348-2.08-2.634-.736-3.217-.682-.034 2.12-.224-.003.22-.064.238.116c-3.9641.063-.478-.106.102.813-2.464-6.07c.714-1.852.514-2.032-3.083-.66 2.032-3.083-.66 2.11c3.083-.508.666.082 3.863-.448.377-2.258-.42 3.146-.257 2.146.292-.36.257-2.146.292.36.257-2.146.094-.089-2.146.053-2.146.149 2.146-.058-.249 2.398-.574.723-5.396 4.34 3.083-.66-4.34-3.083-.66-4.34-3.083-.58 4.34-1.258.34-1.25 0-.25-.49-.006 0 .078c2.065.104.176.102 3.793 4.855 0 3.793-.79.367-2.065-.105.051-.068.714-2.065.026.1.25 0-.25.556-2.065-.03-.424-.006 2.065.164-.127c2.065.037.065 2.065-.103.036-2.065.035.051-.065.22 2.065.081.05.018h3.329 2.065.064.086 1.87-.062.103-1.871-1.672-.038 1.871.038 1.871-.026 1.871 1.675-1.871-.01-1.871.096-1.871.007-.035-1.87 0 .035.051-.065.006 0 .078c2.065.164.122c2.065.035.051-.065 2.065.026.2-.434 0 .122c0 .124-.434 0-.18-.434-.026-.18-.434.024-.434.01l-.434.008-.434-.016-.30-.486-.16-.462-.007c0-.007-.462.007c0-.012-.462.007-.012-.462.007-.012-.462.007c0-.01.462.007c0-.017.462-.006.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.012-.462.006-.016-.012-. 3.56-3" />
                  </a>
                </div>
              </a>
            </div>

            {/* Google Maps */}
            <div className="lg:col-span-2">
              <div className="rounded-xl overflow-hidden h-full min-h-[300px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m14!382111.7446-4100!9e63831.7714607,-5.43903'
                  width="100%"
                  height="300"
                  style="border:0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Registration Form */}
            <div className="bg-light rounded-xl p-6">
              <h3 className="font-poppins font-semibold text-lg text-dark mb-4">
                Form Pendaftaran
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-opensans text-gray-700 mb-1">
                    Nama Lengkap <span className="text-red-500 text-xs">*</span>
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Nama Lengkap"
                  />
                </div>
                <div>
                  <label className="block text-sm font-opensans text-gray-700 mb-1">
                    Asal Sekolah
                  </label>
                  <input
                    type="text"
                    name="asalSekolah"
                    value={formData.asalSekolah}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Asal Sekolah"
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-opensans text-gray-700 mb-1">
                      No WhatsApp <span className="text-red-500 text-xs">*</span>
                    <input
                      type="tel"
                      name="noWhatsapp"
                      value={formData.noWhatsapp}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="08xx-xxxx-xxxx
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-opensans text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-opensans text-gray-700 mb-1">
                    Program yang Diminati
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Pilih Program</option>
                    <option value="tahfidz">Tahfidz Al-Quran</option>
                    <option value="smp-swt">SMP / SW (Formal)</option>
                    <option value="sma-sa">SMA / SA (Formal)</option>
                    <option value="mahad-aly">Ma&apos;had Aly (S1)</option>
                    <option value="ekskulakuler">Ekstrakurikuler</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-opensans text-gray-700 mb-1">
                    Pesan (opsional)
                  </label>
                  <textarea
                    name="pesan"
                    value={formData.pesan}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Tulis pesan di sini..."
                  />
                </div>
                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                    {isSubmitting ? 'Mengirim...' : 'Kirim via WhatsApp'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
