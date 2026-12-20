"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/rutas", label: "Rutas" },
  { href: "/destinos", label: "Destinos" },
  { href: "/experiencia", label: "Experiencia" },
  { href: "/informacion", label: "Información" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120e45]/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-heading text-2xl tracking-tight">LATAM</span>
          <span className="text-xs tracking-[0.22em] text-white/70 uppercase">
            Perú
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Principal">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/80 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="https://www.latam.com/es_pe/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex"
          >
            <Button className="h-9 bg-[#d4534a] px-4 text-white hover:bg-[#bf463e]">
              Reservar
            </Button>
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 md:hidden"
                  aria-label="Abrir menú"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#120e45] text-white">
              <SheetHeader>
                <SheetTitle className="text-white">Menú</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-4 px-4" aria-label="Móvil">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg text-white/90"
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="https://www.latam.com/es_pe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-2 text-lg text-[#f0b2ab]"
                >
                  Reservar en latam.com
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
