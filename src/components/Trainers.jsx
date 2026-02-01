import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { trainers } from '../data'
import { FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa'

const Trainers = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="trainers" className="relative py-20 sm:py-28 lg:py-36 bg-dark-800">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-neon text-xs sm:text-sm uppercase tracking-ultra-wide font-medium mb-3 sm:mb-4"
          >
            Meet The Team
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 sm:mb-6"
          >
            ELITE <span className="text-neon">TRAINERS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto"
          >
            Our certified professionals are here to guide, motivate, and push you beyond your limits.
          </motion.p>
        </div>

        {/* Trainers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trainers.map((trainer, index) => {
            const isHovered = hoveredId === trainer.id

            return (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                onMouseEnter={() => setHoveredId(trainer.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-dark-700">
                  <motion.img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.6 }}
                    loading="lazy"
                    onLoad={(e) => e.target.classList.add('loaded')}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />

                  {/* Neon overlay on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-neon/20 to-transparent"
                  />
                </div>

                {/* Content - Always visible */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-6">
                  {/* Social links - show on hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-3 mb-3 sm:mb-4"
                  >
                    {[FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, idx) => (
                      <motion.a
                        key={idx}
                        href="#"
                        whileHover={{ scale: 1.1 }}
                        className="w-8 h-8 sm:w-9 sm:h-9 bg-dark-900/80 flex items-center justify-center text-white hover:bg-neon hover:text-dark-900 transition-colors duration-300"
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </motion.a>
                    ))}
                  </motion.div>

                  {/* Name & Role */}
                  <h3 className="font-display text-xl sm:text-2xl text-white mb-1">
                    {trainer.name}
                  </h3>
                  <p className="text-neon text-xs sm:text-sm mb-2">{trainer.role}</p>

                  {/* Details - show on hover */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ 
                      opacity: isHovered ? 1 : 0, 
                      height: isHovered ? 'auto' : 0 
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-400 text-xs sm:text-sm mb-2">
                      {trainer.specialty}
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                      {trainer.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-dark-700 text-[10px] sm:text-xs text-gray-300"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-500 text-[10px] sm:text-xs italic">
                      "{trainer.quote}"
                    </p>
                  </motion.div>
                </div>

                {/* Experience badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0, 
                    scale: isHovered ? 1 : 0.8 
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-neon text-dark-900 px-2 sm:px-3 py-1 sm:py-1.5"
                >
                  <span className="text-[10px] sm:text-xs font-bold uppercase">{trainer.experience}</span>
                </motion.div>

                {/* Border accent */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-neon origin-left"
                />
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10 sm:mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02, borderColor: '#39ff14' }}
            whileTap={{ scale: 0.98 }}
            className="px-6 sm:px-10 py-3 sm:py-4 border-2 border-white/30 text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white/5 transition-all duration-300"
          >
            Book a Session
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Trainers
