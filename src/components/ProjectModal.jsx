import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'
import ProjectImage from './ProjectImage'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-gold-500/20 bg-white"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/20 bg-cream text-gray-600 transition-all hover:bg-gold-500/20 hover:text-gold-600"
              aria-label="Cerrar modal"
            >
              <X size={22} />
            </button>

            <div className="grid gap-8 p-8 lg:grid-cols-2">
              <div className="space-y-6">
                <ProjectImage
                  project={project}
                  className="aspect-[16/10] w-full rounded-2xl border border-gold-500/20 shadow-lg"
                />
                <div>
                  <h3 className="mb-3 text-2xl font-bold text-black">Tecnologías Utilizadas</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-gold-500/20 bg-cream px-3 py-2 text-sm text-black"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 id="modal-title" className="mb-1 text-3xl font-bold text-black">
                    {project.title}
                  </h2>
                  <p className="mb-3 text-lg font-semibold text-gold-600">{project.subtitle}</p>
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-sm font-medium text-gold-700">
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                    {project.category}
                  </span>
                </div>

                <p id="modal-desc" className="leading-relaxed text-gray-700">
                  {project.longDescription}
                </p>

                <div>
                  <h4 className="mb-2 text-lg font-semibold text-black">Características Principales</h4>
                  <ul className="list-disc space-y-2 pl-5 text-gray-700 marker:text-gold-600">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-gold-500/20 bg-black py-4 text-center font-semibold text-gold-500 shadow-lg transition-all hover:scale-105 hover:bg-gray-800 active:scale-95"
                >
                  Ver Demo en Vivo
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
