import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../utils/motion'
import { projects } from '../data/projects'

const TOTAL_TECH = new Set(projects.flatMap((p) => p.tags)).size

const STATS = [
  { key: 'experience', label: 'Años de experiencia', end: 1, prefix: '+' },
  { key: 'projects', label: 'Proyectos completados', end: 20, prefix: '+' },
  { key: 'tech', label: 'Tecnologías dominadas', end: TOTAL_TECH, prefix: '+' },
  { key: 'lines', label: 'Líneas de código', end: 100000, prefix: '+', suffix: 'k', divisor: 1000 },
]

function useCountUp(active) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(STATS.map((s) => [s.key, 0]))
  )
  const rafRefs = useRef({})

  useEffect(() => {
    if (!active) return

    STATS.forEach((stat, i) => {
      const duration = 900 + i * 150
      const startTime = performance.now()
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const value = Math.round(stat.end * progress)
        setValues((prev) => ({ ...prev, [stat.key]: value }))
        if (progress < 1) rafRefs.current[stat.key] = requestAnimationFrame(step)
      }
      rafRefs.current[stat.key] = requestAnimationFrame(step)
    })

    const refs = rafRefs.current
    return () => Object.values(refs).forEach((id) => id && cancelAnimationFrame(id))
  }, [active])

  return values
}

function About() {
  const statsRef = useRef(null)
  const [started, setStarted] = useState(false)
  const values = useCountUp(started)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStarted(true)),
      { threshold: 0.3 }
    )
    if (statsRef.current) io.observe(statsRef.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id="about" className="bg-white/90 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <motion.p variants={fadeUp} className="font-semibold tracking-wider text-gold-600">
                SOBRE MÍ
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
                Pasión por la <span className="text-gold-600">innovación</span> digital
              </motion.h2>
            </div>
            <motion.div variants={fadeUp} className="space-y-4 text-base leading-relaxed text-gray-700 sm:space-y-6 sm:text-lg">
              <p>
                Apasionada por la innovación digital y la creación de soluciones tecnológicas que
                combinan elegancia visual con funcionalidad excepcional. Me especializo en
                desarrollo Full-Stack trabajando con React, Tailwind CSS, Node.js, Flutter y Dart,
                integrando APIs REST, automatización de procesos con IA y principios sólidos de
                UX/UI.
              </p>
              <p>
                Cada proyecto lo abordo con enfoque en el usuario, buscando transformar
                necesidades reales en productos intuitivos, escalables y listos para producción.
                Me caracterizo por aprender rápido, comunicar con claridad y entregar soluciones
                que generan impacto real.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            ref={statsRef}
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 content-start gap-4"
          >
            {STATS.map((stat) => {
              const raw = values[stat.key]
              const display = stat.divisor ? Math.floor(raw / stat.divisor) : raw
              return (
                <motion.div
                  key={stat.key}
                  variants={fadeUp}
                  className="rounded-2xl border-2 border-transparent bg-cream p-8 shadow-lg transition-all hover:border-gold-500 hover:bg-gold-500/5"
                >
                  <div className="stat-number mb-2 text-3xl font-bold text-gold-600">
                    {stat.prefix}
                    {display}
                    {stat.suffix ?? ''}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
