import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { programs } from '../data'
import { HiOutlineLightningBolt, HiOutlineHeart, HiOutlineUserGroup, HiOutlineFire } from 'react-icons/hi'

const iconMap = {
  strength: HiOutlineLightningBolt,
  cardio: HiOutlineHeart,
  personal: HiOutlineUserGroup,
  hiit: HiOutlineFire,
}

const colorMap = {
  neon: 'from-neon to-neon/50',
  electric: 'from-electric to-electric/50',
  'hot-red': 'from-hot-red to-hot-red/50',
  'hot-purple': 'from-hot-purple to-hot-purple/50',
}

const Programs = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="programs" className="relative py-20 sm:py-28 lg:py-36 bg-dark-800">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(rgba(57, 255, 20, 0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(57, 255, 20, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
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
            Our Programs
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 sm:mb-6"
          >
            FIND YOUR <span className="text-neon">FIRE</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto"
          >
            Choose from our range of high-intensity programs designed to push your limits 
            and unlock your full potential.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {programs.map((program, index) => {
            const Icon = iconMap[program.icon]
            const isHovered = hoveredId === program.id

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                onMouseEnter={() => setHoveredId(program.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative bg-dark-700 overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <motion.img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.6 }}
                    loading="lazy"
                    onLoad={(e) => e.target.classList.add('loaded')}
                  />

                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${colorMap[program.color]} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    className={`w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 flex items-center justify-center border ${
                      program.color === 'neon' ? 'border-neon text-neon' :
                      program.color === 'electric' ? 'border-electric text-electric' :
                      program.color === 'hot-red' ? 'border-hot-red text-hot-red' :
                      'border-hot-purple text-hot-purple'
                    }`}
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="font-display text-2xl sm:text-3xl text-white mb-1">
                    {program.title}
                  </h3>
                  <p className={`text-xs sm:text-sm mb-2 sm:mb-3 ${
                    program.color === 'neon' ? 'text-neon' :
                    program.color === 'electric' ? 'text-electric' :
                    program.color === 'hot-red' ? 'text-hot-red' :
                    'text-hot-purple'
                  }`}>
                    {program.subtitle}
                  </p>

                  {/* Description - shows on hover */}
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0, height: isHovered ? 'auto' : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 overflow-hidden"
                  >
                    {program.description}
                  </motion.p>

                  {/* Meta info */}
                  <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-500">
                    <span>{program.duration}</span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full" />
                    <span>{program.level}</span>
                  </div>

                  {/* Hover arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
                    className="absolute top-4 sm:top-6 right-4 sm:right-6 text-white"
                  >
                    <span className="text-xl sm:text-2xl">→</span>
                  </motion.div>
                </div>

                {/* Border accent on hover */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute bottom-0 left-0 right-0 h-1 origin-left ${
                    program.color === 'neon' ? 'bg-neon' :
                    program.color === 'electric' ? 'bg-electric' :
                    program.color === 'hot-red' ? 'bg-hot-red' :
                    'bg-hot-purple'
                  }`}
                />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10 sm:mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 sm:px-10 py-3 sm:py-4 bg-neon text-dark-900 font-bold text-xs sm:text-sm uppercase tracking-wider hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] transition-shadow duration-300"
          >
            View All Programs
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Programs
