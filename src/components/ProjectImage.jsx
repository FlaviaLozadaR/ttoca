function ProjectImage({ project, className = '' }) {
  if (!project.image) {
    return (
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br ${project.accent} ${className}`}
      >
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />
        <span className="relative font-serif text-5xl font-bold tracking-wide text-white drop-shadow-lg">
          {project.title
            .split(' ')
            .map((w) => w[0])
            .slice(0, 2)
            .join('')}
        </span>
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      className={`object-cover ${className}`}
    />
  )
}

export default ProjectImage
