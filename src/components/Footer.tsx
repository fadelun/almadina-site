import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react'

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '#home' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Program', href: '#program' },
    { name: 'Fasilitas', href: '#fasilitas' },
    { name: 'Kontak', href: '#kontak' },
  ],
  social: [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/ponpesalmadinaprabumulih' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/ponpesalmadina' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/@ponpesalmadina' },
  ],
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Tagline */}
          <div className="mb-8 md:mb-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-poppins font-bold text-xl">A</span>
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-lg">Ponpes Al-Madina</h3>
                <p className="text-sm text-white/80">
                  Mencetak Generasi Qur&apos;ani Berakhlak Mulia
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-poppins font-semibold text-sm mb-4">Ikuti Kami</h4>
            <ul className="flex gap-4">
              {footerLinks.social.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white/80 hover:text-white transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-poppins font-semibold text-sm mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white/60" />
                <a
                  href="https://maps.app.goo.gl/4DsJkMnxUPi7x7ct9"
                  target="_blank"
                  className="hover:text-accent transition-colors"
                >
                  Jl. Laa Tahzan, Gn. Ibul, Prabumulih Timur
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-white/60" />
                <a href="tel:+6282174464100" className="hover:text-accent transition-colors">
                  +62 821-7446-4100
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/60" />
                <a href="mailto:info@ponpesalmadina.sch.id" className="hover:text-accent transition-colors">
                  info@ponpesalmadina.sch.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <p className="text-center text-white/60 text-sm">
            &copy; {currentYear} Ponpes Al-Madina Prabumulih. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
