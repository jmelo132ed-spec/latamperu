import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin, Plane } from "lucide-react";
import { cabins, faqs, featuredSlugs, getRoute, routes } from "@/lib/data";

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => getRoute(slug))
    .filter((route) => route !== undefined);
  const nationalCount = routes.filter((route) => route.kind === "nacional").length;
  const internationalCount = routes.filter(
    (route) => route.kind === "internacional",
  ).length;

  return (
    <>
      <section className="relative isolate min-h-[78vh] overflow-hidden bg-[#120e45] text-white">
        <Image
          src="/fotos/hero-lima.jpg"
          alt="Costa de Lima al atardecer, punto de partida de los vuelos"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120e45]/90 via-[#120e45]/70 to-[#120e45]/25" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm tracking-[0.24em] text-white/75 uppercase">
            Vuelos desde el Perú
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight sm:text-6xl">
            LATAM Perú. Rutas, destinos y la información de cada vuelo.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
            Explora la red desde Lima: fotos de cada destino, aeropuertos,
            duración referencial y los datos que necesitas antes de reservar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/rutas"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[#d4534a] px-5 text-sm font-medium text-white hover:bg-[#bf463e]"
            >
              Ver rutas y vuelos
            </Link>
            <Link
              href="/destinos"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-white/40 bg-white/10 px-5 text-sm font-medium text-white hover:bg-white/20"
            >
              Ver destinos
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e2d9cc] bg-[#fffcf8]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          <Stat icon={Plane} label="Rutas publicadas" value={`${routes.length}`} />
          <Stat icon={MapPin} label="Destinos nacionales" value={`${nationalCount}`} />
          <Stat
            icon={Clock3}
            label="Destinos internacionales"
            value={`${internationalCount}`}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">
              Destinos destacados
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl">
              Fotos y vuelos de las rutas más buscadas
            </h2>
          </div>
          <Link href="/destinos" className="inline-flex items-center gap-2 text-sm text-[#1a1464]">
            Ver todos los destinos <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((route) => (
            <Link
              key={route.slug}
              href={`/rutas/${route.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#e2d9cc] bg-[#fffcf8]"
            >
              <div className="relative h-52">
                <Image
                  src={route.photo}
                  alt={route.photoAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs tracking-[0.16em] text-[#5c6573] uppercase">
                  {route.originCode} → {route.destinationCode}
                </p>
                <h3 className="mt-2 font-heading text-2xl">{route.destinationCity}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c6573]">{route.summary}</p>
                <p className="mt-4 text-sm font-medium text-[#1a1464]">
                  {route.duration} · {route.distanceKm} km
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#1a1464] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div className="relative min-h-72 overflow-hidden rounded-2xl">
            <Image
              src="/fotos/avion.jpg"
              alt="Ala de avión sobre las nubes durante el vuelo"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm tracking-[0.18em] text-[#f0b2ab] uppercase">
              Información de ruta
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl">
              Cada vuelo, con origen, aeropuerto y duración
            </h2>
            <p className="mt-4 text-base leading-7 text-white/80">
              En cada ficha encontrarás el aeropuerto de salida y de llegada, el
              código IATA, la distancia aproximada y el tiempo de vuelo
              referencial. Los horarios del día se confirman en la reserva.
            </p>
            <Link
              href="/rutas"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-white px-5 text-sm font-medium text-[#1a1464] hover:bg-[#f6f3ee]"
            >
              Consultar una ruta
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">
          Experiencia a bordo
        </p>
        <h2 className="mt-2 font-heading text-3xl sm:text-4xl">Cabinas LATAM</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {cabins.map((cabin) => (
            <article
              key={cabin.name}
              className="rounded-2xl border border-[#e2d9cc] bg-[#fffcf8] p-6"
            >
              <h3 className="font-heading text-2xl">{cabin.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5c6573]">{cabin.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#e2d9cc] bg-[#fffcf8]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-heading text-3xl">Preguntas frecuentes</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {faqs.slice(0, 4).map((item) => (
              <article key={item.q} className="rounded-2xl bg-[#f6f3ee] p-5">
                <h3 className="font-medium">{item.q}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5c6573]">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Plane;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex size-11 items-center justify-center rounded-full bg-[#f3e4dc] text-[#1a1464]">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="font-heading text-3xl">{value}</p>
        <p className="text-sm text-[#5c6573]">{label}</p>
      </div>
    </div>
  );
}
