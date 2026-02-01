import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { features } from '../data'
import { HiOutlineUserGroup, HiOutlineCube, HiOutlineChartBar, HiOutlineClock } from 'react-icons/hi'

const iconMap = {
  trainer: HiOutlineUserGroup,
  equipment: HiOutlineCube,
  results: HiOutlineChartBar,
  access: HiOutlineClock,
}

// Animated counter component
const Counter = ({ value, suffix = '', duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const WhyChoose = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section className="relative py-20 sm:py-28 lg:py-36 bg-dark-900 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon/5 rounded-full blur-3xl" />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-neon text-xs sm:text-sm uppercase tracking-ultra-wide font-medium mb-3 sm:mb-4"
          >
            Why Choose Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 sm:mb-6"
          >
            BUILT FOR <span className="text-neon">RESULTS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto"
          >
            We don't just provide equipment—we provide an experience that transforms.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon]
            const isHovered = hoveredId === feature.id

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                onMouseEnter={() => setHoveredId(feature.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative bg-dark-800 border border-dark-600 p-5 sm:p-6 lg:p-8 hover:border-neon/50 transition-all duration-500"
              >
                {/* Glow effect on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  className="absolute inset-0 bg-gradient-to-br from-neon/10 to-transparent pointer-events-none"
                />

                {/* Stat */}
                <div className="mb-4 sm:mb-6">
                  <motion.span
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="font-display text-4xl sm:text-5xl lg:text-6xl text-neon inline-block"
                  >
                    <Counter 
                      value={parseInt(feature.stat.replace(/[^0-9]/g, ''))} 
                      suffix={feature.stat.replace(/[0-9]/g, '')}
                    />
                  </motion.span>
                  <p className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider mt-1">
                    {feature.statLabel}
                  </p>
                </div>

                {/* Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 border border-neon/30 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-neon/10 transition-colors duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-neon" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl sm:text-2xl text-white mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[30px] sm:border-b-[40px] border-b-neon/20 border-l-[30px] sm:border-l-[40px] border-l-transparent group-hover:border-b-neon/40 transition-colors duration-300" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12 sm:mt-16 lg:mt-20"
        >
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-white/80 italic">
            "The only bad workout is the one that{' '}
            <span className="text-neon not-italic">didn't happen.</span>"
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChoose
