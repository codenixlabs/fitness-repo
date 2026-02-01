import { motion } from 'framer-motion'
import { FaInstagram, FaTwitter, FaYoutube, FaTiktok } from 'react-icons/fa'
import { navLinks, contactInfo } from '../data'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaYoutube, href: '#', label: 'YouTube' },
    { icon: FaTiktok, href: '#', label: 'TikTok' },
  ]

  return (
    <footer className="bg-dark-800 border-t border-dark-600">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#home" className="inline-block mb-4 sm:mb-6">
              <span className="font-display text-2xl sm:text-3xl text-white tracking-wider">
                PULSE<span className="text-neon">.</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 sm:mb-6">
              Where champions are made. Train hard, stay consistent, achieve greatness.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ y: -3, borderColor: '#39ff14' }}
                  className="w-9 h-9 sm:w-10 sm:h-10 border border-dark-500 flex items-center justify-center text-gray-400 hover:text-neon transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-neon text-xs uppercase tracking-wider font-medium mb-4 sm:mb-6">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-neon text-xs uppercase tracking-wider font-medium mb-4 sm:mb-6">
              Programs
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Strength Training', 'Cardio Burn', 'Personal Training', 'HIIT Classes'].map((item) => (
                <li key={item}>
                  <a
                    href="#programs"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-neon text-xs uppercase tracking-wider font-medium mb-4 sm:mb-6">
              Contact
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-sm">
              <li className="text-gray-400">
                {contactInfo.address.street}
              </li>
              <li className="text-gray-400">
                {contactInfo.address.city}
              </li>
              <li>
                <a href={`tel:${contactInfo.phone}`} className="text-gray-400 hover:text-neon transition-colors">
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="text-gray-400 hover:text-neon transition-colors">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-600">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} Pulse Fitness. All rights reserved.
            </p>

            <div className="flex items-center gap-4 sm:gap-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs sm:text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs sm:text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Neon Line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-neon to-transparent" />
    </footer>
  )
}

export default Footer
