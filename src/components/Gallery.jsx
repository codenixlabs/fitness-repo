import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { galleryImages } from '../data'
import { HiOutlineZoomIn } from 'react-icons/hi'

const Gallery = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [selectedImage, setSelectedImage] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)

  // Grid layout classes for asymmetric layout
  const gridClasses = [
    'sm:col-span-2 sm:row-span-2', // Large
    '', // Normal
    '', // Normal
    'sm:col-span-2', // Wide
    '', // Normal
    '', // Normal
    'sm:col-span-2', // Wide
    '', // Normal
  ]

  return (
    <section id="gallery" className="relative py-20 sm:py-28 lg:py-36 bg-dark-900">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-neon text-xs sm:text-sm uppercase tracking-ultra-wide font-medium mb-3 sm:mb-4"
          >
            Our Space
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white mb-4 sm:mb-6"
          >
            THE <span className="text-neon">GYM</span> FLOOR
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto"
          >
            Step inside our world-class facility designed for serious athletes.
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
          {galleryImages.map((image, index) => {
            const isHovered = hoveredId === image.id

            return (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * index }}
                onMouseEnter={() => setHoveredId(image.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedImage(image)}
                className={`group relative overflow-hidden cursor-pointer ${gridClasses[index]}`}
              >
                <div className={`relative overflow-hidden ${
                  index === 0 ? 'aspect-square' : 
                  gridClasses[index].includes('col-span-2') && !gridClasses[index].includes('row-span-2') 
                    ? 'aspect-video' 
                    : 'aspect-[4/5]'
                }`}>
                  <motion.img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.6 }}
                    loading="lazy"
                    onLoad={(e) => e.target.classList.add('loaded')}
                  />

                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-dark-900/60 flex items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="w-12 h-12 sm:w-14 sm:h-14 border-2 border-neon flex items-center justify-center"
                    >
                      <HiOutlineZoomIn className="w-5 h-5 sm:w-6 sm:h-6 text-neon" />
                    </motion.div>
                  </motion.div>

                  {/* Category tag */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: isHovered ? 1 : 0, 
                      y: isHovered ? 0 : 20 
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4"
                  >
                    <span className="px-2 sm:px-3 py-1 bg-neon text-dark-900 text-[10px] sm:text-xs font-bold uppercase">
                      {image.category}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-dark-900/95 flex items-center justify-center p-4 sm:p-8"
        >
          <motion.button
            className="absolute top-4 sm:top-8 right-4 sm:right-8 text-white hover:text-neon transition-colors text-2xl sm:text-3xl"
            whileHover={{ scale: 1.1, rotate: 90 }}
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </motion.button>

          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
          >
            <span className="px-4 py-2 bg-neon text-dark-900 text-xs sm:text-sm font-bold uppercase">
              {selectedImage.category}
            </span>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Gallery
