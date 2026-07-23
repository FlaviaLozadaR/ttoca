import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { fadeUp, staggerContainer } from '../utils/motion'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mnjadrnl'

// lucide-react ya no incluye logos de marca (Github/LinkedIn) por temas de
// trademark, así que esos dos usan una insignia de texto en vez de ícono.
const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'flavialozadar@gmail.com',
    href: 'mailto:flavialozadar@gmail.com',
  },
  {
    badge: 'in',
    label: 'LinkedIn',
    value: 'Conectar en LinkedIn',
    href: 'https://linkedin.com/in/flavia-lozada-rueda-75a89a300/',
  },
  {
    badge: 'GH',
    label: 'GitHub',
    value: 'Ver repositorios',
    href: 'https://github.com/FlaviaLozadaR',
  },
]

function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-[#fbf7ea] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="space-y-2 sm:space-y-3">
              <motion.p variants={fadeUp} className="font-semibold tracking-wider text-gold-600">
                CONTACTO
              </motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
                Trabajemos <span className="text-gold-600">juntos</span>
              </motion.h2>
            </div>
            <motion.p variants={fadeUp} className="text-base text-gray-700 sm:text-lg">
              ¿Tenés un proyecto en mente? Escribime y trabajemos juntos para hacerlo realidad.
            </motion.p>

            <div className="space-y-3 sm:space-y-4">
              {CONTACT_LINKS.map(({ icon: Icon, badge, label, value, href }) => (
                <motion.a
                  key={label}
                  variants={fadeUp}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 rounded-2xl border border-gold-500/20 bg-white p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gold-500 text-sm font-semibold text-black sm:h-10 sm:w-10 sm:text-base">
                    {Icon ? <Icon size={16} /> : badge}
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 sm:text-sm">{label}</p>
                    <p className="text-sm font-semibold text-black transition-colors hover:text-gold-600 sm:text-base">
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-gold-500/20 bg-white p-5 shadow-xl sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
              <input type="hidden" name="_subject" value="Nuevo mensaje desde el Portafolio - María Flavia" />

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Nombre Completo</label>
                <input
                  name="name"
                  required
                  disabled={status === 'sending'}
                  className="w-full rounded-lg border border-gold-500/30 bg-white px-4 py-3 text-black placeholder-gray-400 transition-all focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 disabled:opacity-60"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  disabled={status === 'sending'}
                  className="w-full rounded-lg border border-gold-500/30 bg-white px-4 py-3 text-black placeholder-gray-400 transition-all focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 disabled:opacity-60"
                  placeholder="tu.email@ejemplo.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Mensaje</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  disabled={status === 'sending'}
                  className="w-full resize-none rounded-lg border border-gold-500/30 bg-white px-4 py-3 text-black placeholder-gray-400 transition-all focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/50 disabled:opacity-60"
                  placeholder="Cuéntame sobre tu proyecto, objetivos y timeline..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gold-500/20 bg-black py-4 font-semibold text-gold-500 shadow-lg transition-all hover:scale-105 hover:bg-gray-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar Mensaje'}
                {status !== 'sending' && <Send size={18} />}
              </button>

              {status === 'success' && (
                <p className="flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <CheckCircle2 size={18} /> ¡Mensaje enviado! Te responderé pronto.
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center gap-2 text-sm font-medium text-red-600">
                  <AlertCircle size={18} /> No se pudo enviar. Escribime directo a
                  flavialozadar@gmail.com mientras tanto.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
