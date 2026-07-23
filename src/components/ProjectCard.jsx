import { motion } from 'framer-motion'
import ProjectImage from './ProjectImage'
import { fadeUp } from '../utils/motion'

function ProjectCard({ project, onOpen }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-gold-500/30 bg-white shadow-lg transition-colors hover:border-gold-500"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(project)}
    >
      <div className="aspect-[16/10] w-full overflow-hidden">
        <ProjectImage
          project={project}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-1.5 p-3 sm:space-y-3 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-black sm:text-2xl">{project.title}</h3>
          <span className="hidden whitespace-nowrap rounded-full border border-gold-500/20 bg-cream px-2.5 py-1 text-xs font-medium text-gray-600 sm:inline-block">
            {project.category}
          </span>
        </div>
        <p className="text-xs font-semibold text-gold-600 sm:text-base">{project.subtitle}</p>
        <p className="hidden text-gray-700 sm:block">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-1 sm:gap-2">
          {project.tags.slice(0, 3).map((tag, i) => (
            <span
              key={tag}
              className={`rounded-full border border-gold-500/20 bg-cream px-2 py-0.5 text-[10px] text-black sm:px-3 sm:py-1 sm:text-sm ${
                i > 0 ? 'hidden sm:inline-block' : ''
              }`}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 1 && (
            <span className="rounded-full border border-gold-500/20 bg-cream px-2 py-0.5 text-[10px] text-black sm:hidden">
              +{project.tags.length - 1}
            </span>
          )}
          {project.tags.length > 3 && (
            <span className="hidden rounded-full border border-gold-500/20 bg-cream px-3 py-1 text-sm text-black sm:inline-block">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard
