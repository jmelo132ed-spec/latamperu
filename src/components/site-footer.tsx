import Link from "next/link";

const columns = [
  {
    title: "Vuelos",
    links: [
      { href: "/rutas", label: "Todas las rutas" },
      { href: "/destinos", label: "Destinos" },
      { href: "/experiencia", label: "Cabinas" },
      { href: "/informacion", label: "Antes de volar" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { href: "/contacto", label: "Contacto" },
      { href: "/preguntas", label: "Preguntas frecuentes" },
      { href: "https://www.latam.com/es_pe/", label: "latam.com", external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacidad", label: "Privacidad" },
      { href: "/terminos", label: "Términos" },
      { href: "/cookies", label: "Cookies" },
      { href: "/creditos", label: "Créditos de fotos" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#120e45] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-heading text-2xl">LATAM Perú</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
            Rutas, destinos e información de vuelos desde Lima y el resto del
            Perú. Horarios y tarifas se confirman al reservar.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-medium tracking-wide text-white/90">
              {column.title}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {column.links.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-white">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 LATAM Perú. Información referencial de rutas.</p>
          <p>LATAM es una marca de LATAM Airlines Group.</p>
        </div>
      </div>
    </footer>
  );
}
