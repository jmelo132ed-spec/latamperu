import type { Metadata } from "next";
import { RouteExplorer } from "@/components/route-explorer";

export const metadata: Metadata = {
  title: "Rutas y vuelos",
  description:
    "Lista de rutas LATAM desde Lima con destino, aeropuerto, duración referencial y distancia.",
};

export default function RoutesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">Red de vuelos</p>
      <h1 className="mt-2 font-heading text-4xl">Rutas LATAM desde Lima</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#5c6573]">
        Consulta vuelos nacionales e internacionales. Los tiempos son
        referenciales; el horario de tu fecha se confirma al reservar.
      </p>
      <div className="mt-8">
        <RouteExplorer />
      </div>
    </div>
  );
}
