import type { Metadata } from "next";
import NotFound from "../not-found";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NoEncontrado() {
  return <NotFound />;
}
