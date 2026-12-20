import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Condiciones de uso de la información de rutas y vuelos publicada en este sitio.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Términos de uso">
      <p>
        Este sitio publica información referencial de rutas, destinos y vuelos
        LATAM desde el Perú: fotos, aeropuertos, distancias y duraciones
        aproximadas.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Información de vuelos</h2>
      <p>
        Los tiempos, distancias y destinos pueden cambiar. La disponibilidad, el
        horario, la tarifa y las condiciones del pasaje se confirman únicamente
        al reservar en latam.com o en otro canal oficial de LATAM.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Uso del sitio</h2>
      <p>
        Puedes consultar el contenido para planificar un viaje. No está
        permitido usar el formulario para enviar publicidad, datos de terceros
        sin autorización o intentos de acceso indebido.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Marcas</h2>
      <p>
        LATAM es una marca de LATAM Airlines Group. Las fotografías de destinos
        se usan con fines informativos y sus créditos están en la página de
        créditos.
      </p>
    </LegalPage>
  );
}
