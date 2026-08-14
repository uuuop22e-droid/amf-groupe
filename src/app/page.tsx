import type { Metadata } from "next";
import SimpleVideoTest from "@/components/SimpleVideoTest";

export const metadata: Metadata = {
  title: "AMF Groupe — Test vidéo",
  description: "Test temporaire du système de vidéos d'entrée.",
};

export default function HomePage() {
  return <SimpleVideoTest />;
}
