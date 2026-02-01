import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { contactInfo } from '../data'
import { HiLocationMarker, HiPhone, HiMail, HiClock } from 'react-icons/hi'

const Contact = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-36 bg-dark-900 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 to-dark-900" />

      <div ref={sectionRef} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-neon text-xs sm:text-sm uppercase tracking-ultra-wide font-medium mb-3 sm:mb-4"
          >
            Find Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 sm:mb-6"
          >
            VISIT <span className="text-neon">US</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative aspect-square lg:aspect-auto lg:h-full min-h-[300px] sm:min-h-[400px]"
          >
            <div className="absolute inset-0 bg-dark-700 overflow-hidden">
              {/* Map background */}
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="Location map"
                className="w-full h-full object-cover opacity-40 grayscale"
                loading="lazy"
                onLoad={(e) => e.target.classList.add('loaded')}
              />

              {/* Grid overlay */}
              <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(rgba(57, 255, 20, 0.1) 1px, transparent 1px), 
                                 linear-gradient(90deg, rgba(57, 255, 20, 0.1) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }} />

              {/* Center marker */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-neon flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.5)]">
                    <HiLocationMarker className="w-7 h-7 sm:w-8 sm:h-8 text-dark-900" />
                  </div>
                  {/* Pulse effect */}
                  <div className="absolute inset-0 bg-neon animate-ping opacity-30" />
                </motion.div>
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
            </div>

            {/* Border accent */}
            <div className="absolute inset-3 sm:inset-4 border border-neon/30 pointer-events-none" />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-6 sm:mb-8"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neon/10 border border-neon/30 flex items-center justify-center flex-shrink-0">
                  <HiLocationMarker className="w-5 h-5 sm:w-6 sm:h-6 text-neon" />
                </div>
                <div>
                  <p className="text-neon text-xs sm:text-sm uppercase tracking-wider mb-1 sm:mb-2 font-medium">Address</p>
                  <p className="text-white text-sm sm:text-base">{contactInfo.address.street}</p>
                  <p className="text-gray-400 text-sm sm:text-base">{contactInfo.address.area}</p>
                  <p className="text-gray-400 text-sm sm:text-base">{contactInfo.address.city}</p>
                </div>
              </div>
            </motion.div>

            {/* Phone & Email */}
            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neon/10 border border-neon/30 flex items-center justify-center flex-shrink-0">
                    <HiPhone className="w-5 h-5 sm:w-6 sm:h-6 text-neon" />
                  </div>
                  <div>
                    <p className="text-neon text-xs sm:text-sm uppercase tracking-wider mb-1 sm:mb-2 font-medium">Phone</p>
                    <p className="text-white text-sm sm:text-base">{contactInfo.phone}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neon/10 border border-neon/30 flex items-center justify-center flex-shrink-0">
                    <HiMail className="w-5 h-5 sm:w-6 sm:h-6 text-neon" />
                  </div>
                  <div>
                    <p className="text-neon text-xs sm:text-sm uppercase tracking-wider mb-1 sm:mb-2 font-medium">Email</p>
                    <p className="text-white text-sm sm:text-base break-all">{contactInfo.email}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mb-8 sm:mb-10"
            >
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-neon/10 border border-neon/30 flex items-center justify-center flex-shrink-0">
                  <HiClock className="w-5 h-5 sm:w-6 sm:h-6 text-neon" />
                </div>
                <div className="flex-1">
                  <p className="text-neon text-xs sm:text-sm uppercase tracking-wider mb-2 sm:mb-3 font-medium">Hours</p>
                  {contactInfo.hours.map((schedule, idx) => (
                    <div key={idx} className="flex justify-between gap-4 mb-1 text-sm sm:text-base">
                      <span className="text-white">{schedule.days}</span>
                      <span className="text-gray-400">{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(57, 255, 20, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-neon text-dark-900 font-bold text-xs sm:text-sm uppercase tracking-wider"
              >
                Get Directions
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, borderColor: '#39ff14' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/30 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white/5 transition-colors"
              >
                Book a Tour
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
