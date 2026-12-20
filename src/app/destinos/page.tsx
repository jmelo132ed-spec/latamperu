import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { featuredSlugs, getRoute, routes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinos",
  description:
    "Fotos y fichas de destinos LATAM desde Perú: Cusco, Arequipa, Iquitos, Miami, Madrid y más.",
};

export default function DestinationsPage() {
  const featured = featuredSlugs
    .map((slug) => getRoute(slug))
    .filter((route) => route !== undefined);
  const gallery = routes.filter(
    (route, index, list) =>
      list.findIndex((item) => item.destinationCode === route.destinationCode) ===
      index,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">Destinos</p>
      <h1 className="mt-2 font-heading text-4xl">Lugares a los que puedes volar</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6573]">
        Cada destino tiene una ficha con foto, aeropuerto y la ruta desde Lima.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {featured.map((route) => (
          <Link
            key={route.slug}
            href={`/rutas/${route.slug}`}
            className="relative min-h-72 overflow-hidden rounded-2xl"
          >
            <Image
              src={route.photo}
              alt={route.photoAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120e45]/85 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs tracking-[0.16em] uppercase text-white/75">
                {route.destinationCode}
              </p>
              <h2 className="mt-1 font-heading text-3xl">{route.destinationCity}</h2>
              <p className="mt-2 text-sm text-white/85">{route.duration} desde Lima</p>
            </div>
          </Link>
        ))}
      </div>

      <h2 className="mt-14 font-heading text-3xl">Todos los destinos</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((route) => (
          <li key={route.slug}>
            <Link
              href={`/rutas/${route.slug}`}
              className="flex items-center justify-between rounded-xl border border-[#e2d9cc] bg-[#fffcf8] px-4 py-3 text-sm hover:bg-white"
            >
              <span>
                {route.destinationCity}
                <span className="ml-2 text-[#5c6573]">{route.destinationCode}</span>
              </span>
              <span className="text-[#1a1464]">{route.duration}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
