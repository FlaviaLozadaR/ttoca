const TECH = [
  'React',
  'TypeScript',
  'Python',
  '.NET Core',
  'Flutter',
  'Dart',
  'Node.js',
  'Tailwind CSS',
  'REST APIs',
  'LLM / IA',
  'FastAPI',
  'Vite',
]

function TechMarquee() {
  const track = [...TECH, ...TECH]

  return (
    <div className="relative w-full overflow-hidden border-y border-gold-500/20 py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="animate-marquee flex w-max items-center gap-3">
        {track.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-gray-600"
          >
            <span className="text-gold-500">•</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default TechMarquee
