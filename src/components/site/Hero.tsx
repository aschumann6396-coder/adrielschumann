import { ArrowRight, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-primary text-primary-foreground"
    >
      {/* abstract shapes */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
      >
        <svg
          className="absolute -top-32 -right-32 w-[640px] h-[640px]"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="300" cy="300" r="300" fill="var(--brand-green)" />
        </svg>
        <svg
          className="absolute -bottom-40 -left-40 w-[520px] h-[520px]"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle
            cx="300"
            cy="300"
            r="260"
            stroke="white"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle
            cx="300"
            cy="300"
            r="180"
            stroke="white"
            strokeWidth="1"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide uppercase text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Soluções de crédito para o varejo
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
            Crédito com agilidade,
            <br />
            <span className="text-accent">flexibilidade</span> e um olhar genuinamente humano.
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed">
            Soluções de crédito desenhadas para o varejista brasileiro. Na Humacred, você não é um número — é um parceiro com história e sonho que merece apoio verdadeiro.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground hover:brightness-95 transition shadow-lg shadow-black/20"
            >
              <MessageCircle className="h-4 w-4" />
              Falar no WhatsApp
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Conheça a Humacred
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-8 text-xs text-white/55 max-w-xl">
            Atendimento para lojistas e parceiros comerciais. Condições
            sujeitas à análise.
          </p>
        </div>
      </div>
    </section>
  );
}
