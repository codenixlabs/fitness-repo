import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { stats } from '../data'

// Animated counter with proper formatting
const AnimatedCounter = ({ value, suffix = '', isInView }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime
    const duration = 2000 // 2 seconds

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      // Ease out quart
      const easeOut = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOut * value))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value])

  return (
    <span>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const Stats = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section className="relative py-16 sm:py-20 lg:py-28 bg-dark-800 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-electric/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(rgba(57, 255, 20, 0.2) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(57, 255, 20, 0.2) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-neon text-xs sm:text-sm uppercase tracking-ultra-wide font-medium mb-3 sm:mb-4 block">
            Our Community
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white">
            STRENGTH IN <span className="text-neon">NUMBERS</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="relative group"
            >
              <div className="bg-dark-700/50 border border-dark-600 p-6 sm:p-8 lg:p-10 text-center hover:border-neon/50 transition-colors duration-500">
                {/* Number */}
                <div className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-neon mb-2 sm:mb-3">
                  <AnimatedCounter 
                    value={stat.value} 
                    suffix={stat.suffix} 
                    isInView={isInView}
                  />
                </div>

                {/* Label */}
                <p className="text-gray-400 text-xs sm:text-sm uppercase tracking-wider">
                  {stat.label}
                </p>

                {/* Decorative line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + 0.1 * index }}
                  className="w-12 sm:w-16 h-0.5 bg-neon/30 mx-auto mt-4 sm:mt-6 origin-center"
                />
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-neon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 sm:mt-16"
        >
          <p className="text-gray-400 text-sm sm:text-base mb-5 sm:mb-6">
            Join the community that's crushing goals every single day.
          </p>
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(57, 255, 20, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="px-8 sm:px-12 py-3 sm:py-4 bg-neon text-dark-900 font-bold text-xs sm:text-sm uppercase tracking-wider"
          >
            Become a Member
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
