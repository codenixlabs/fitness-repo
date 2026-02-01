import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-36 bg-dark-900 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-neon/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                  alt="Gym interior"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onLoad={(e) => e.target.classList.add('loaded')}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
              </div>

              {/* Floating accent image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 lg:-bottom-12 lg:-right-12 w-32 sm:w-40 lg:w-56 aspect-square border-4 border-dark-900 shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1549476464-37392f717541?w=400&q=80"
                  alt="Training session"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onLoad={(e) => e.target.classList.add('loaded')}
                />
              </motion.div>

              {/* Neon accent lines */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-20 sm:w-32 h-20 sm:h-32">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-neon" />
                <div className="absolute top-0 left-0 w-[2px] h-full bg-neon" />
              </div>
            </div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute top-4 sm:top-8 right-4 sm:right-8 lg:-right-4 bg-neon text-dark-900 p-3 sm:p-4 lg:p-6"
            >
              <p className="font-display text-3xl sm:text-4xl lg:text-5xl leading-none">8+</p>
              <p className="text-[10px] sm:text-xs uppercase tracking-wider font-bold">Years</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            {/* Section tag */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-block text-neon text-xs sm:text-sm uppercase tracking-ultra-wide font-medium mb-4 sm:mb-6"
            >
              About Us
            </motion.span>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[0.95] mb-4 sm:mb-6"
            >
              MORE THAN
              <span className="block text-neon">A GYM.</span>
            </motion.h2>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="w-16 sm:w-20 h-1 bg-neon mb-5 sm:mb-8 origin-left"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-8"
            >
              We're a community of driven individuals who believe in pushing limits, 
              breaking barriers, and achieving greatness together. At Pulse Fitness, 
              every drop of sweat counts.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-10"
            >
              Our state-of-the-art facility combines premium equipment, expert coaching, 
              and an electric atmosphere to help you become the best version of yourself.
            </motion.p>

            {/* Feature points */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10"
            >
              {[
                'Elite Training',
                'Modern Equipment',
                'Expert Coaches',
                'Strong Community',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2 h-2 bg-neon flex-shrink-0" />
                  <span className="text-white text-xs sm:text-sm font-medium">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(57, 255, 20, 0.3)' }}
              whileTap={{ scale: 0.98 }}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-neon text-neon font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-neon hover:text-dark-900 transition-all duration-300"
            >
              Learn More About Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
