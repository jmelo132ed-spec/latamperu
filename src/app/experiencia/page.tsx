import type { Metadata } from "next";
import Image from "next/image";
import { cabins } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experiencia a bordo",
  description:
    "Cabinas LATAM: Economy, Premium Economy y Premium Business en vuelos desde el Perú.",
};

export default function ExperiencePage() {
  return (
    <div>
      <div className="relative h-72 bg-[#120e45]">
        <Image
          src="/fotos/avion.jpg"
          alt="Avión en vuelo"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#120e45]/55" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 text-white sm:px-6">
          <h1 className="font-heading text-4xl">Experiencia a bordo</h1>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="max-w-2xl text-base leading-7 text-[#5c6573]">
          LATAM ofrece distintas cabinas según la ruta y el avión. La
          disponibilidad de cada cabina se confirma al elegir el vuelo.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {cabins.map((cabin) => (
            <article
              key={cabin.name}
              className="rounded-2xl border border-[#e2d9cc] bg-[#fffcf8] p-6"
            >
              <h2 className="font-heading text-2xl">{cabin.name}</h2>
              <p className="mt-3 text-sm leading-6 text-[#5c6573]">{cabin.text}</p>
            </article>
          ))}
        </div>
        <section className="mt-12 rounded-2xl bg-[#1a1464] p-6 text-white sm:p-8">
          <h2 className="font-heading text-3xl">Programa de viajes</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
            LATAM Pass permite acumular millas en vuelos y canjearlas según las
            condiciones vigentes del programa. El detalle de categorías,
            equipaje y beneficios se consulta en latam.com antes de reservar.
          </p>
        </section>
      </div>
    </div>
  );
}
