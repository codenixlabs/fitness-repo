import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown, HiPlay } from 'react-icons/hi'

const heroImages = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80',
]

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Preload images
  useEffect(() => {
    heroImages.forEach((src) => {
      const img = new Image()
      img.src = src
    })
    setImageLoaded(true)
  }, [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Images with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImages[currentImage]})` }}
          />
          {/* Dark overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/70 via-dark-900/50 to-dark-900" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-5 sm:px-8 lg:px-16 xl:px-24 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-4 sm:mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border border-neon/50 text-neon text-[10px] sm:text-xs uppercase tracking-ultra-wide font-medium">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-neon rounded-full animate-pulse" />
              Now Open 24/7
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] mb-4 sm:mb-6 tracking-tight"
          >
            <span className="block text-white">TRAIN HARD.</span>
            <span className="block text-neon glow-neon">STAY CONSISTENT.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-gray-300 text-base sm:text-lg lg:text-xl max-w-xl mb-6 sm:mb-8 leading-relaxed"
          >
            Where legends are forged. Join the community of athletes, dreamers, 
            and hustlers who refuse to settle for average.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            {/* Primary CTA */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(57, 255, 20, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-neon text-dark-900 font-bold text-sm sm:text-base uppercase tracking-wider overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start Your Journey
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </motion.button>

            {/* Secondary CTA */}
            <motion.button
              whileHover={{ scale: 1.02, borderColor: '#39ff14' }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 border border-white/30 text-white font-medium text-sm sm:text-base uppercase tracking-wider hover:bg-white/5 transition-all duration-300"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/50 flex items-center justify-center group-hover:border-neon group-hover:text-neon transition-colors">
                <HiPlay className="w-3 h-3 sm:w-4 sm:h-4 ml-0.5" />
              </div>
              Watch Video
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Side Stats */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute right-6 sm:right-8 lg:right-16 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-8"
      >
        {[
          { value: '5K+', label: 'Members' },
          { value: '15+', label: 'Trainers' },
          { value: '8', label: 'Years' },
        ].map((stat, index) => (
          <div key={index} className="text-right">
            <p className="font-display text-3xl xl:text-4xl text-neon">{stat.value}</p>
            <p className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Image indicators */}
      <div className="absolute bottom-24 sm:bottom-28 left-5 sm:left-8 lg:left-16 xl:left-24 flex gap-2 sm:gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-1 transition-all duration-500 ${
              index === currentImage 
                ? 'w-8 sm:w-12 bg-neon' 
                : 'w-4 sm:w-6 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToAbout}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 cursor-pointer group"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-1 sm:gap-2"
        >
          <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider group-hover:text-neon transition-colors">
            Scroll
          </span>
          <HiChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-neon transition-colors" />
        </motion.div>
      </motion.div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-32 sm:w-48 lg:w-64 h-32 sm:h-48 lg:h-64">
        <div className="absolute top-6 sm:top-8 right-6 sm:right-8 w-16 sm:w-24 lg:w-32 h-[1px] bg-gradient-to-l from-neon to-transparent" />
        <div className="absolute top-6 sm:top-8 right-6 sm:right-8 w-[1px] h-16 sm:h-24 lg:h-32 bg-gradient-to-b from-neon to-transparent" />
      </div>
    </section>
  )
}

export default Hero
