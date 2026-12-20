import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Origen de las fotografías de destinos usadas en el sitio.",
};

export default function CreditsPage() {
  return (
    <LegalPage title="Créditos de fotos">
      <p>
        Las fotografías de destinos y de vuelo provienen de Unsplash y Pexels,
        bajo sus licencias de uso libre. Se usan para ilustrar los lugares de
        cada ruta.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Lima: Unsplash</li>
        <li>Machu Picchu y Cusco: Unsplash</li>
        <li>Arequipa: Pexels, Daniel Reynaga</li>
        <li>Iquitos: Pexels, Mycroft Roxton</li>
        <li>Chan Chan y Trujillo: Pexels, Maria Camila Castaño</li>
        <li>Lago Titicaca: Pexels, Elizabeth Diaz-Kendall</li>
        <li>Puerto Maldonado: Pexels, Timon Cornelissen</li>
        <li>Quito: Pexels, tommy picone</li>
        <li>Madrid, Miami, Buenos Aires, Nueva York, Cancún, Cartagena, Ciudad de México, Río de Janeiro, Los Ángeles, Bogotá y São Paulo: Unsplash</li>
      </ul>
    </LegalPage>
  );
}
