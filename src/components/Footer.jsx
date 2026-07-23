function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-white py-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="text-center lg:text-left">
            <div className="mb-1 text-2xl font-bold text-black">María Flavia Lozada Rueda</div>
            <p className="text-gray-600">Desarrolladora Full-Stack & Especialista en UX/UI</p>
          </div>
          <div className="flex gap-6">
            <a
              href="https://github.com/FlaviaLozadaR"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 transition-colors hover:text-gold-600"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/flavia-lozada-rueda-75a89a300/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 transition-colors hover:text-gold-600"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-6 border-t border-gold-500/20 pt-6 text-center">
          <p className="text-gray-600">
            © {new Date().getFullYear()} María Flavia Lozada Rueda. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
