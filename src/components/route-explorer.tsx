"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { routes, type RouteKind } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RouteExplorer({
  initialKind = "todas",
}: {
  initialKind?: RouteKind | "todas";
}) {
  const [kind, setKind] = useState<RouteKind | "todas">(initialKind);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return routes.filter((route) => {
      const matchesKind = kind === "todas" || route.kind === kind;
      const haystack = `${route.destinationCity} ${route.destinationCode} ${route.country} ${route.originCity}`.toLowerCase();
      return matchesKind && (!needle || haystack.includes(needle));
    });
  }, [kind, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-[#e2d9cc] bg-[#fffcf8] p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Label htmlFor="buscar-ruta">Buscar destino o código</Label>
          <Input
            id="buscar-ruta"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cusco, MIA, Madrid..."
            className="mt-2 h-10 bg-white"
          />
        </div>
        <div className="flex gap-2">
          {(
            [
              ["todas", "Todas"],
              ["nacional", "Nacionales"],
              ["internacional", "Internacionales"],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              type="button"
              variant={kind === value ? "default" : "outline"}
              className={
                kind === value
                  ? "h-10 bg-[#1a1464] text-white hover:bg-[#120e45]"
                  : "h-10"
              }
              onClick={() => setKind(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-[#e2d9cc] bg-white/60 px-5 py-10 text-center text-sm text-[#5c6573]">
          No hay rutas que coincidan con esa búsqueda. Prueba con otra ciudad o
          código de aeropuerto.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-[#e2d9cc] overflow-hidden rounded-2xl border border-[#e2d9cc] bg-[#fffcf8]">
          {filtered.map((route) => (
            <li key={route.slug}>
              <Link
                href={`/rutas/${route.slug}`}
                className="grid gap-2 px-4 py-4 transition hover:bg-[#f6f3ee] sm:grid-cols-[1fr_auto_auto] sm:items-center sm:px-5"
              >
                <div>
                  <p className="font-medium text-[#142033]">
                    {route.originCity} ({route.originCode}) → {route.destinationCity}{" "}
                    ({route.destinationCode})
                  </p>
                  <p className="text-sm text-[#5c6573]">
                    {route.destinationAirport} · {route.country}
                  </p>
                </div>
                <p className="text-sm text-[#1a1464]">{route.duration}</p>
                <p className="text-sm text-[#5c6573]">{route.distanceKm} km</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
