import { Logo } from "./Logo";
import { EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/contact";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Logo variant="light" className="h-8 w-auto" />
            <p className="mt-5 text-sm text-white/65 leading-relaxed max-w-xs">
              Soluções de crédito e parcelamento para lojistas e parceiros
              comerciais.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Navegação
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#sobre" className="text-white/80 hover:text-accent">Sobre</a></li>
              <li><a href="#como-funciona" className="text-white/80 hover:text-accent">Como funciona</a></li>
              <li><a href="#segmentos" className="text-white/80 hover:text-accent">Segmentos</a></li>
              <li><a href="#contato" className="text-white/80 hover:text-accent">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">
              Contato
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-accent"
                >
                  WhatsApp · {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-white/80 hover:text-accent break-all"
                >
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col gap-4">
          <p className="text-xs text-white/55 leading-relaxed max-w-3xl">
            As informações do site possuem caráter institucional. Condições
            sujeitas à análise. Soluções personalizadas conforme o perfil da
            operação. Atendimento para lojistas e parceiros comerciais.
          </p>
          <p className="text-xs text-white/45">
            © {year} Humacred. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
