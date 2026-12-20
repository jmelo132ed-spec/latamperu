import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Uso de almacenamiento local en este sitio de rutas y vuelos.",
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <p>
        Este sitio no usa cookies de publicidad ni de analítica de terceros.
      </p>
      <p>
        Solo guarda en el almacenamiento local del navegador la preferencia del
        aviso de cookies, para no volver a mostrarlo en la misma visita. También
        usa el almacenamiento de sesión para no repetir el aviso de una misma
        página durante la visita. Puedes borrar esos datos desde la
        configuración de tu navegador.
      </p>
      <p>
        Si sales hacia latam.com, ese sitio puede usar sus propias cookies.
      </p>
    </LegalPage>
  );
}
