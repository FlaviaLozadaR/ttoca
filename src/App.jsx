export default function App() {
  return (
    <div className="min-h-screen relative overflow-x-clip bg-white text-gray-900">
      {/* ======= FONDO DECORATIVO (blobs pastel) ======= */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-24 w-[36rem] h-[36rem] rounded-full bg-rosep blur-3xl opacity-70" />
        <div className="absolute -top-20 right-[-6rem] w-[28rem] h-[28rem] rounded-full bg-lilac blur-[100px] opacity-70" />
        <div className="absolute top-[32rem] -left-20 w-[30rem] h-[30rem] rounded-full bg-mint blur-[110px] opacity-70" />
        <div className="absolute top-[48rem] right-[-4rem] w-[28rem] h-[28rem] rounded-full bg-skyc blur-3xl opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.9),rgba(255,255,255,0))]" />
      </div>

      {/* ======= NAV ======= */}
      <header className="sticky top-0 z-50 border-b border-zinc-100/60 bg-white/70 backdrop-blur">
        <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-serif text-xl tracking-wide">
            <span className="text-gold">María Flavia</span>
            <span className="text-gray-700"> Lozada Rueda</span>
          </a>
          <ul className="hidden md:flex items-center gap-6 text-sm">
            <li><a href="#home" className="text-gray-700 hover:text-gold transition">Inicio</a></li>
            <li><a href="#about" className="text-gray-700 hover:text-gold transition">Sobre mí</a></li>
            <li><a href="#projects" className="text-gray-700 hover:text-gold transition">Proyectos</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-gold transition">Contacto</a></li>
          </ul>
          <a href="#contact" className="hidden md:inline-flex items-center rounded-xl px-3 py-2 border border-gold text-gold text-sm hover:bg-rosep transition">
            Contactar
          </a>
        </nav>
      </header>

      {/* ======= HERO ======= */}
      <section id="home" className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Texto */}
            <div>
              <p className="text-sm tracking-wider text-gold uppercase">Bienvenida</p>
              <h1 className="font-serif text-[40px] sm:text-[52px] leading-[1.1] mt-2">
                Hola, soy <span className="text-gold">María Flavia</span>,<br/>
                desarrolladora de software.
              </h1>
              <p className="mt-4 text-lg text-gray-700">
                Construyo productos limpios, útiles y lindos: foco en UX, calidad y resultados medibles.
                Me encantan las UIs cuidadas, la simplicidad y la automatización.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="rounded-xl px-5 py-2.5 bg-gold text-white shadow-soft hover:brightness-110 transition">Ver proyectos</a>
                <a href="#contact" className="rounded-xl px-5 py-2.5 border border-gold text-gold hover:bg-rosep transition">Hablemos</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-xs text-gray-600">
                <span className="px-3 py-1 rounded-full bg-white/70 border border-zinc-200">React</span>
                <span className="px-3 py-1 rounded-full bg-white/70 border border-zinc-200">Python</span>
                <span className="px-3 py-1 rounded-full bg-white/70 border border-zinc-200">FastAPI / Flask</span>
                <span className="px-3 py-1 rounded-full bg-white/70 border border-zinc-200">TailwindCSS</span>
                <span className="px-3 py-1 rounded-full bg-white/70 border border-zinc-200">SymPy / OCR</span>
              </div>
            </div>

            {/* Avatar / Monograma */}
            <div className="relative md:justify-self-end md:mr-4">
              <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-[28px] bg-gradient-to-br from-rosep via-white to-skyc border border-white/60 shadow-soft flex items-center justify-center">
                <div className="text-6xl font-serif text-gold">MF</div>
              </div>
              <div className="absolute -z-10 -top-6 -right-6 w-80 h-80 rounded-full bg-rosep opacity-60 blur-3xl" aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* ======= SOBRE MÍ ======= */}
      <section id="about" className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-3xl mb-3">Sobre mí</h2>
              <div className="rounded-2xl bg-white/70 border border-zinc-200 p-6 shadow-soft">
                <p className="text-gray-700 leading-relaxed">
                  Soy <strong>María Flavia Lozada Rueda</strong>, desarrolladora con afinidad por
                  el front y el detalle visual. Me gusta transformar ideas en interfaces claras,
                  accesibles y agradables, manteniendo código ordenado y mantenible.
                </p>
                <p className="text-gray-700 mt-4 leading-relaxed">
                  Actualmente trabajo en proyectos personales como <em>TTOCA</em> (gestión de turnos con QR)
                  y <em>Derivabot</em> (demo educativa tipo Photomath con OCR + SymPy).
                  Busco oportunidades donde pueda aportar diseño, UX y automatización.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <span className="px-3 py-1 rounded-full bg-blush/70 border border-rosep/70">UI & UX</span>
                  <span className="px-3 py-1 rounded-full bg-lilac/70 border border-lilac">Componentes reutilizables</span>
                  <span className="px-3 py-1 rounded-full bg-mint/70 border border-mint">Prácticas limpias</span>
                  <span className="px-3 py-1 rounded-full bg-skyc/70 border border-skyc">Docs y feedback</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl bg-white/70 border border-zinc-200 p-5 shadow-soft">
                <h3 className="font-serif text-xl">Stack favorito</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-700">
                  <li>⚡ React + Vite + Tailwind</li>
                  <li>🐍 Python (FastAPI / Flask)</li>
                  <li>🧮 SymPy, Tesseract OCR</li>
                  <li>🧰 Git & GitHub</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white/70 border border-zinc-200 p-5 shadow-soft">
                <h3 className="font-serif text-xl">Intereses</h3>
                <p className="mt-2 text-sm text-gray-700">
                  Diseño minimalista, accesibilidad web, animaciones sutiles y experiencias
                  que hacen sonreír 😄
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======= PROYECTOS ======= */}
      <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl">Proyectos</h2>
          <span className="text-sm text-gray-500">2 seleccionados</span>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-8">
          {/* TTOCA */}
          <article className="group rounded-2xl border border-zinc-200 overflow-hidden bg-white/80 backdrop-blur hover:shadow-xl transition">
            <div className="h-36 bg-gradient-to-br from-rosep to-white flex items-center justify-between px-6">
              <h3 className="font-serif text-2xl">TTOCA</h3>
              <div className="text-xs text-gold font-medium tracking-wide">Turnos con QR</div>
            </div>
            <img src="/ttoca.png" alt="TTOCA" className="w-full h-48 object-cover" loading="lazy" />
            <div className="p-6">
              <p className="text-gray-700">
                Gestión de turnos virtuales con <strong>QR</strong>, cola en tiempo real, monitor de sala y panel admin.
                Reduce filas y mejora la atención.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                <li className="px-3 py-1 rounded-full bg-zinc-100">React</li>
                <li className="px-3 py-1 rounded-full bg-zinc-100">API REST</li>
                <li className="px-3 py-1 rounded-full bg-zinc-100">WebSockets</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a href="https://ttoca.online" target="_blank" rel="noopener noreferrer" className="rounded-xl px-4 py-2 bg-gold text-white hover:brightness-110 transition">Demo</a>
                <a href="https://github.com/TU_REPO_TTOCA" target="_blank" rel="noopener noreferrer" className="rounded-xl px-4 py-2 border border-gold text-gold hover:bg-rosep transition">Código</a>
              </div>
            </div>
          </article>

          {/* Derivabot */}
          <article className="group rounded-2xl border border-zinc-200 overflow-hidden bg-white/80 backdrop-blur hover:shadow-xl transition">
            <div className="h-36 bg-gradient-to-br from-white to-rosep flex items-center justify-between px-6">
              <h3 className="font-serif text-2xl">Derivabot</h3>
              <div className="text-xs text-gold font-medium tracking-wide">Tipo Photomath</div>
            </div>
            <img src="/derivabot.png" alt="Derivabot" className="w-full h-48 object-cover" loading="lazy" />
            <div className="p-6">
              <p className="text-gray-700">
                Demo educativa: subes una foto del ejercicio, el OCR lo reconoce y <strong>SymPy</strong>
                genera pasos y resultados explicados.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                <li className="px-3 py-1 rounded-full bg-zinc-100">Python</li>
                <li className="px-3 py-1 rounded-full bg-zinc-100">Tesseract OCR</li>
                <li className="px-3 py-1 rounded-full bg-zinc-100">SymPy</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a href="https://deribot.onrender.com" target="_blank" rel="noopener noreferrer" className="rounded-xl px-4 py-2 bg-gold text-white hover:brightness-110 transition">Demo</a>
                <a href="https://github.com/TU_REPO_DERIVABOT" target="_blank" rel="noopener noreferrer" className="rounded-xl px-4 py-2 border border-gold text-gold hover:bg-rosep transition">Código</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ======= CONTACTO (Formspree) ======= */}
      <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="font-serif text-3xl">Contacto</h2>
            <p className="mt-2 text-gray-700">
              ¿Tienes un proyecto? Hablemos. También puedes escribirme a{" "}
              <a className="text-gold underline underline-offset-4" href="mailto:flavialozadar@gmail.com">
                flavialozadar@gmail.com
              </a>.
            </p>
          </div>

          <form action="https://formspree.io/f/mldpgaze" method="POST" className="bg-white/80 border border-zinc-200 rounded-2xl p-6 shadow-soft backdrop-blur">
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
            <input type="hidden" name="_subject" value="Nuevo mensaje desde el Portafolio" />
            <label className="block text-sm text-gray-700">Nombre</label>
            <input name="name" required className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gold" placeholder="Tu nombre" />
            <label className="block text-sm text-gray-700 mt-4">Email</label>
            <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gold" placeholder="tucorreo@ejemplo.com" />
            <label className="block text-sm text-gray-700 mt-4">Mensaje</label>
            <textarea name="message" rows={4} required className="mt-1 w-full rounded-xl border border-zinc-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gold" placeholder="Cuéntame de tu idea" />
            <button type="submit" className="mt-6 w-full rounded-xl px-4 py-2 bg-gold text-white hover:brightness-110 transition">
              Enviar
            </button>
            <p className="mt-2 text-xs text-gray-500">* Envíos gestionados por Formspree</p>
          </form>
        </div>
      </section>

      {/* ======= FOOTER ======= */}
      <footer className="border-t border-zinc-100 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between text-sm text-gray-600">
          <p>© {new Date().getFullYear()} María Flavia Lozada Rueda</p>
          <div className="flex gap-4">
            <a href="https://github.com/TU_USUARIO" target="_blank" rel="noopener noreferrer" className="hover:text-gold">GitHub</a>
            <a href="https://www.linkedin.com/in/TU_PERFIL" target="_blank" rel="noopener noreferrer" className="hover:text-gold">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
