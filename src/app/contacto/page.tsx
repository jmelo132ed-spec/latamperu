import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Envía una consulta sobre rutas, destinos o información de vuelos LATAM desde Perú.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-sm tracking-[0.18em] text-[#d4534a] uppercase">Contacto</p>
        <h1 className="mt-2 font-heading text-4xl">Consultas sobre rutas y vuelos</h1>
        <p className="mt-4 text-base leading-7 text-[#5c6573]">
          Usa este formulario para preguntar por un destino o por la información
          publicada en esta página. Para comprar, cambiar o anular un pasaje,
          ingresa a latam.com con tu código de reserva.
        </p>
        <p className="mt-4 text-sm leading-6 text-[#5c6573]">
          No envíes números de tarjeta, claves ni datos de pago.
        </p>
      </div>
      <div className="rounded-2xl border border-[#e2d9cc] bg-[#fffcf8] p-6">
        <ContactForm />
      </div>
    </div>
  );
}
