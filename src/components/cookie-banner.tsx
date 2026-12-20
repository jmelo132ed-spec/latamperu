"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const KEY = "latam-peru-cookies";
const EVENT = "latam-peru-cookies-change";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(KEY);
}

function getServerSnapshot() {
  return "accepted";
}

export function CookieBanner() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (stored) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e2d9cc] bg-[#fffcf8] p-4 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-[#3d4654]">
          Usamos almacenamiento local solo para recordar esta preferencia. No
          instalamos cookies de publicidad.{" "}
          <Link href="/cookies" className="underline underline-offset-2">
            Ver política de cookies
          </Link>
          .
        </p>
        <Button
          className="h-9 bg-[#1a1464] px-4 text-white hover:bg-[#120e45]"
          onClick={() => {
            window.localStorage.setItem(KEY, "accepted");
            window.dispatchEvent(new Event(EVENT));
          }}
        >
          Entendido
        </Button>
      </div>
    </div>
  );
}
