import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">404</p>
      <h1 className="mt-3 font-heading text-4xl">Esta página no existe</h1>
      <p className="mt-4 text-sm leading-6 text-[#5c6573]">
        La ruta que buscas no está publicada. Vuelve al inicio o revisa la lista
        de vuelos.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/">
          <Button className="h-10 bg-[#1a1464] px-4 text-white">Ir al inicio</Button>
        </Link>
        <Link href="/rutas">
          <Button variant="outline" className="h-10 px-4">
            Ver rutas
          </Button>
        </Link>
      </div>
    </div>
  );
}
