import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { scrollToId, fadeUp, staggerContainer } from '../utils/motion'
import TechMarquee from './TechMarquee'

function Hero({ onLogoClick }) {
  return (
    <section id="home" className="pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.p variants={fadeUp} className="font-semibold tracking-wider text-gold-600">
                DESARROLLADORA FULL-STACK
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="text-4xl font-bold leading-tight text-black sm:text-5xl lg:text-7xl"
              >
                María Flavia
                <span className="mt-2 block text-gold-600">Lozada Rueda</span>
              </motion.h1>

              {/* En mobile/tablet la foto flota a la derecha y el párrafo la rodea */}
              <motion.button
                type="button"
                onClick={onLogoClick}
                variants={fadeUp}
                className="profile-card-photo-float lg:hidden"
                aria-label="Ir al inicio"
              >
                <img
                  src="/mf-portrait.jpg"
                  alt="María Flavia"
                  className="profile-card-img"
                  loading="lazy"
                  draggable={false}
                />
                <span className="profile-card-mf">MF</span>
              </motion.button>

              <motion.p variants={fadeUp} className="text-base leading-relaxed text-gray-700 sm:text-lg lg:max-w-2xl lg:text-xl">
                Desarrolladora Full-Stack enfocada en crear aplicaciones web modernas, eficientes y
                bien diseñadas. Trabajo con React, APIs REST y automatización de procesos con IA,
                cuidando la experiencia de usuario, el rendimiento y la calidad del código. Me
                adapto rápido, comunico avances con claridad y entrego soluciones orientadas a
                resultados reales.
              </motion.p>
              <div className="clear-both" />
            </div>

            <motion.div variants={fadeUp} className="flex gap-3 sm:gap-4">
              <button
                onClick={() => scrollToId('projects')}
                className="btn-primary glow-on-hover flex-1 px-4 py-2.5 text-center text-sm sm:flex-none sm:px-6 sm:py-3 sm:text-base"
              >
                Explorar Proyectos
              </button>
              <button
                onClick={() => scrollToId('contact')}
                className="btn-secondary flex-1 px-4 py-2.5 text-center text-sm sm:flex-none sm:px-6 sm:py-3 sm:text-base"
              >
                Iniciar Proyecto
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="hero-photo-slot hidden lg:flex"
          >
            <button type="button" onClick={onLogoClick} className="profile-card-photo" aria-label="Ir al inicio">
              <img
                src="/mf-portrait.jpg"
                alt="María Flavia"
                className="profile-card-img"
                loading="lazy"
                draggable={false}
              />
              <span className="profile-card-mf">MF</span>
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-10 md:mt-14"
      >
        <TechMarquee />
      </motion.div>

      <div className="mx-auto hidden max-w-7xl px-6 pb-12 pt-10 lg:block">
        <motion.button
          onClick={() => scrollToId('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mx-auto flex flex-col items-center gap-2 text-gray-500 transition-colors hover:text-gold-600"
          aria-label="Ir a la sección Sobre Mí"
        >
          <span className="text-xs font-medium tracking-wider">DESCUBRÍ MÁS</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown size={18} />
          </motion.span>
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
