"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/", label: "Landing" },
  { href: "/negocios", label: "Marketplace" },
  { href: "/negocios/la-trattoria-gourmet", label: "Detalle de negocio" },
  { href: "/publicar", label: "Publicar negocio" },
];

export function PageSwitcher() {
  const path = usePathname();
  return (
    <nav
      aria-label="Páginas"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-[#1E293B] bg-[#151E2E]/90 p-1.5 text-[13px] font-medium backdrop-blur"
    >
      {pages.map((p) => (
        <Link
          key={p.href}
          href={p.href}
          className={`rounded-full px-3.5 py-2 text-[#F1F5F9] ${path === p.href ? "bg-[#2D7FF9]" : ""}`}
        >
          {p.label}
        </Link>
      ))}
    </nav>
  );
}
