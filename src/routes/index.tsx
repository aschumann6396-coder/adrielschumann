import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Missao } from "@/components/site/Missao";
import { AlcanceParcerias } from "@/components/site/AlcanceParcerias";
import { Beneficios } from "@/components/site/Beneficios";
import { DesafioSolucao } from "@/components/site/DesafioSolucao";
import { ResultadosComprovados } from "@/components/site/ResultadosComprovados";
import { Processo } from "@/components/site/Processo";
import { Segmentos } from "@/components/site/Segmentos";
import { Contato } from "@/components/site/Contato";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Humacred — Crédito com agilidade e um olhar genuinamente humano",
      },
      {
        name: "description",
        content:
          "Soluções de crédito para o varejo brasileiro. Financeira especializada em democracia de crédito com tecnologia inclusiva e atendimento dedicado.",
      },
      {
        property: "og:title",
        content:
          "Humacred — Crédito com agilidade e um olhar genuinamente humano",
      },
      {
        property: "og:description",
        content:
          "Na Humacred, você não é um número. Especializados em crédito para varejo com agilidade, flexibilidade e transparência. D+2 na sua conta.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
      />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin=""
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
      />
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <Hero />
          <Missao />
          <AlcanceParcerias />
          <Beneficios />
          <DesafioSolucao />
          <ResultadosComprovados />
          <Processo />
          <Segmentos />
          <Contato />
        </main>
        <Footer />
      </div>
    </>
  );
}
