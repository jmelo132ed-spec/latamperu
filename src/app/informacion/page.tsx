import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Información para volar",
  description:
    "Datos prácticos para vuelos LATAM desde Perú: aeropuerto de Lima, documentos, equipaje y llegada.",
};

const blocks = [
  {
    title: "Aeropuerto de Lima",
    text: "Los vuelos salen del Aeropuerto Internacional Jorge Chávez (LIM), en el Callao. Los vuelos nacionales e internacionales usan flujos distintos dentro de la terminal. Llega con anticipación: en vuelos nacionales suele recomendarse estar 2 horas antes, y en internacionales 3 horas antes.",
  },
  {
    title: "Documentos",
    text: "Para volar dentro del Perú, el documento habitual es el DNI vigente. Para salir del país necesitas pasaporte vigente y, si el destino lo exige, visa o permiso electrónico. Revisa los requisitos del país de llegada antes de comprar.",
  },
  {
    title: "Equipaje",
    text: "El equipaje de mano y el documentado dependen de la tarifa y de la ruta. Revisa en tu reserva el peso, las piezas incluidas y las restricciones de artículos antes de llegar al aeropuerto.",
  },
  {
    title: "Check-in",
    text: "El check-in se abre en los canales de LATAM antes del vuelo. Ten a mano el código de reserva y el documento con el que compraste el pasaje.",
  },
  {
    title: "Conexiones",
    text: "Si tu viaje tiene escala, confirma en la reserva si el equipaje queda documentado hasta el destino final y cuánto tiempo hay entre vuelos.",
  },
  {
    title: "Horarios",
    text: "Las duraciones de esta página son referenciales. El horario publicado en tu tarjeta de embarque es el que debes seguir el día del viaje.",
  },
];

export default function InfoPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">Antes de volar</p>
      <h1 className="mt-2 font-heading text-4xl">Información de vuelos</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6573]">
        Datos prácticos para preparar un viaje con LATAM desde el Perú.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {blocks.map((block) => (
          <article
            key={block.title}
            className="rounded-2xl border border-[#e2d9cc] bg-[#fffcf8] p-6"
          >
            <h2 className="font-heading text-2xl">{block.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#5c6573]">{block.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
