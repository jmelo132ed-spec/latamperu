import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo se tratan los datos enviados desde el formulario de contacto.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        Esta página informa cómo se tratan los datos personales enviados a
        través del formulario de contacto, conforme a la Ley N.° 29733, Ley de
        Protección de Datos Personales del Perú, y su reglamento.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Datos que se piden</h2>
      <p>
        El formulario solicita nombre, correo, tema y mensaje. No solicites ni
        envíes datos de pago, números de tarjeta ni contraseñas.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Para qué se usan</h2>
      <p>
        Los datos se usan solo para leer y responder la consulta sobre rutas o
        información de vuelos. El servidor valida el envío y no guarda el
        mensaje en una base de datos de este sitio.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Conservación y derechos</h2>
      <p>
        Como el mensaje no se almacena en este sitio, no hay un archivo
        permanente que consultar o borrar aquí. Puedes ejercer tus derechos de
        acceso, rectificación, cancelación y oposición escribiendo desde la
        página de contacto.
      </p>
      <h2 className="font-heading text-2xl text-[#142033]">Enlaces externos</h2>
      <p>
        Los botones de reserva llevan a latam.com. Ese sitio tiene su propia
        política de privacidad.
      </p>
    </LegalPage>
  );
}
