import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { fadeUp, staggerContainer } from '../utils/motion'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 text-center md:mb-16"
        >
          <motion.p variants={fadeUp} className="font-semibold tracking-wider text-gold-600">
            PROYECTOS
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
            Proyectos <span className="text-gold-600">Destacados</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base text-gray-700 sm:text-lg">
            Selección de trabajos que representan excelencia técnica y diseño.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:grid-cols-2 xl:grid-cols-3 xl:gap-8"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

export default Projects
