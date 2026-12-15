import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PageSwitcher } from "@/components/PageSwitcher";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://contrato.latin"),
  title: "contrato — Compra y vende negocios con total confianza",
  description:
    "La plataforma de compra-venta de negocios certificados en Latinoamérica.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={inter.variable}>
      <body>
        <div className="overflow-x-auto">{children}</div>
        <PageSwitcher />
      </body>
    </html>
  );
}
