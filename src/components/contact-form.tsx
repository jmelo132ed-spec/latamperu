"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          topic: data.get("topic"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error ?? "No se pudo enviar la consulta.");
        return;
      }
      setStatus("ok");
      setMessage(
        "Formulario enviado. Para comprar o cambiar un pasaje, usa latam.com.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage("No hay conexión para enviar el formulario. Inténtalo de nuevo.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="company">Empresa</Label>
        <Input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <Label htmlFor="name">Nombre</Label>
        <Input id="name" name="name" required maxLength={80} className="mt-2 h-10 bg-white" />
      </div>
      <div>
        <Label htmlFor="email">Correo</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={120}
          className="mt-2 h-10 bg-white"
        />
      </div>
      <div>
        <Label htmlFor="topic">Tema</Label>
        <Input
          id="topic"
          name="topic"
          required
          maxLength={80}
          placeholder="Ruta, destino o información de vuelo"
          className="mt-2 h-10 bg-white"
        />
      </div>
      <div>
        <Label htmlFor="message">Mensaje</Label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={1200}
          rows={5}
          className="mt-2 bg-white"
        />
      </div>
      <Button
        type="submit"
        disabled={status === "loading"}
        className="h-10 bg-[#1a1464] px-5 text-white hover:bg-[#120e45]"
      >
        {status === "loading" ? "Enviando..." : "Enviar consulta"}
      </Button>
      {message ? (
        <p
          role="status"
          className={status === "error" ? "text-sm text-[#b42318]" : "text-sm text-[#1a1464]"}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
