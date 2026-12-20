import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getRoute, routes } from "@/lib/data";

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/rutas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) return { title: "Ruta no encontrada" };
  return {
    title: `Vuelo ${route.originCity} a ${route.destinationCity}`,
    description: `${route.originCode} a ${route.destinationCode}: ${route.duration}, ${route.destinationAirport}. ${route.summary}`,
  };
}

export default async function RouteDetailPage({
  params,
}: PageProps<"/rutas/[slug]">) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  return (
    <article>
      <div className="relative h-[42vh] min-h-72 bg-[#120e45]">
        <Image
          src={route.photo}
          alt={route.photoAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120e45]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 text-white sm:px-6">
          <p className="text-sm tracking-[0.18em] uppercase text-white/75">
            {route.kind === "nacional" ? "Vuelo nacional" : "Vuelo internacional"}
          </p>
          <h1 className="mt-2 font-heading text-4xl sm:text-5xl">
            {route.originCity} a {route.destinationCity}
          </h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-base leading-7 text-[#3d4654]">{route.summary}</p>
          {route.note ? (
            <p className="mt-4 rounded-xl bg-[#f3e4dc] px-4 py-3 text-sm text-[#1a1464]">
              {route.note}
            </p>
          ) : null}
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <Info label="Origen" value={`${route.originAirport} (${route.originCode})`} />
            <Info
              label="Destino"
              value={`${route.destinationAirport} (${route.destinationCode})`}
            />
            <Info label="Duración referencial" value={route.duration} />
            <Info label="Distancia aproximada" value={`${route.distanceKm} km`} />
            <Info label="País" value={route.country} />
            <Info label="Tipo de ruta" value={route.kind === "nacional" ? "Nacional" : "Internacional"} />
          </dl>
        </div>
        <aside className="h-fit rounded-2xl border border-[#e2d9cc] bg-[#fffcf8] p-6">
          <h2 className="font-heading text-2xl">Reservar este vuelo</h2>
          <p className="mt-3 text-sm leading-6 text-[#5c6573]">
            La tarifa, el horario y los asientos disponibles se confirman en
            latam.com para la fecha de tu viaje.
          </p>
          <a
            href="https://www.latam.com/es_pe/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex"
          >
            <Button className="h-10 bg-[#d4534a] px-4 text-white hover:bg-[#bf463e]">
              Ir a latam.com
            </Button>
          </a>
          <Link href="/rutas" className="mt-4 block text-sm text-[#1a1464] underline">
            Volver a todas las rutas
          </Link>
        </aside>
      </div>
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#e2d9cc] bg-[#fffcf8] p-4">
      <dt className="text-xs tracking-[0.14em] text-[#5c6573] uppercase">{label}</dt>
      <dd className="mt-2 text-sm leading-6 text-[#142033]">{value}</dd>
    </div>
  );
}
