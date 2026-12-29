import { useState } from 'react'
import { Link } from 'react-router'

const STACK = ['Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Zod', 'Neon', 'React', 'Git']
const LINK_CLASS =
  'border-2 border-line px-3 py-1 text-accent outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent'

export default function Home() {
  const [stackQuery, setStackQuery] = useState('')
  const normalizedQuery = stackQuery.trim().toLowerCase()
  const filteredStack = STACK.filter((item) => item.toLowerCase().includes(normalizedQuery))

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-3xl font-bold">Nahuel Córdoba</h1>
        <p className="text-muted">Full-stack Developer</p>
      </header>

      <p className="leading-relaxed">
        Diseño APIs, modelo bases de datos y construyo la infraestructura que sostiene las
        aplicaciones, con foco en la consistencia y el rendimiento.
      </p>

      <div>
        <h2 className="mb-2 font-display text-lg text-accent">Stack</h2>
        <label className="sr-only" htmlFor="stack-search">
          Buscar tecnologías
        </label>
        <input
          id="stack-search"
          type="search"
          value={stackQuery}
          onChange={(event) => setStackQuery(event.target.value)}
          placeholder="Buscar tecnologías..."
          className="mb-3 w-full border-2 border-line bg-panel px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-accent"
        />
        <ul className="flex flex-wrap gap-2 text-sm">
          {filteredStack.map((item) => (
            <li key={item} className="border-2 border-line px-2 py-0.5">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-muted" role="status">
          {filteredStack.length === 0
            ? 'No se encontraron tecnologías.'
            : `Se muestran ${filteredStack.length} de ${STACK.length} tecnologías.`}
        </p>
      </div>

      <nav aria-label="Siguientes pasos" className="flex flex-wrap gap-3 text-sm">
        <Link to="/proyectos" className={LINK_CLASS}>
          Ver proyectos
        </Link>
        <Link to="/contacto" className={LINK_CLASS}>
          Contacto
        </Link>
        <a
          href="https://github.com/nahuelcba22"
          target="_blank"
          rel="noreferrer"
          className={LINK_CLASS}
        >
          GitHub
        </a>
      </nav>
    </section>
  )
}
