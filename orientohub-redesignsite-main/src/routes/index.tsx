import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { EcosystemSection } from "@/components/EcosystemSection";
import { ProofAndFooter } from "@/components/ProofAndFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OrientoHub — Tire sua ideia do papel" },
      {
        name: "description",
        content:
          "Sem clareza para decidir e apoio para executar, boas oportunidades ficam no papel. Conheça o ecossistema OrientoHub.",
      },
      { property: "og:title", content: "OrientoHub — Tire sua ideia do papel" },
      {
        property: "og:description",
        content:
          "Sem clareza para decidir e apoio para executar, boas oportunidades ficam no papel. Conheça o ecossistema OrientoHub.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <EcosystemSection />
        <ProofAndFooter />
      </main>
    </div>
  );
}
