import { useState } from "react";
import { Mail, MessageCircle, Send, Clock } from "lucide-react";
import {
  EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  whatsappLink,
} from "@/lib/contact";

export function Contato() {
  const [form, setForm] = useState({
    nome: "",
    empresa: "",
    telefone: "",
    segmento: "",
    mensagem: "",
  });

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      `Olá! Sou ${form.nome || "[nome]"}${
        form.empresa ? ` da ${form.empresa}` : ""
      }.`,
      form.segmento ? `Segmento: ${form.segmento}.` : "",
      form.telefone ? `Telefone: ${form.telefone}.` : "",
      "",
      form.mensagem || "Gostaria de saber mais sobre as soluções da Humacred.",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contato" className="bg-surface-muted py-24 sm:py-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Contato
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Vamos conversar sobre a sua operação.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Fale com o nosso time para entender como podemos apoiar o seu
            negócio. Atendimento para lojistas e parceiros comerciais.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Info */}
          <div className="lg:col-span-2 rounded-2xl bg-primary text-primary-foreground p-8 flex flex-col gap-6">
            <div>
              <h3 className="text-xl font-semibold">Canais de atendimento</h3>
              <p className="mt-2 text-sm text-white/70">
                Escolha o canal de sua preferência. Retornaremos o mais breve
                possível.
              </p>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-xl bg-white/5 hover:bg-white/10 transition p-4 border border-white/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-xs uppercase tracking-wider text-white/60">
                  WhatsApp
                </span>
                <span className="block mt-0.5 font-semibold">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-start gap-4 rounded-xl bg-white/5 hover:bg-white/10 transition p-4 border border-white/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
                <Mail className="h-5 w-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-xs uppercase tracking-wider text-white/60">
                  E-mail
                </span>
                <span className="block mt-0.5 font-semibold truncate">
                  {EMAIL}
                </span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-xl bg-white/5 p-4 border border-white/10">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
                <Clock className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-xs uppercase tracking-wider text-white/60">
                  Horário
                </span>
                <span className="block mt-0.5 font-semibold">
                  Seg. a sex., 9h às 18h
                </span>
              </span>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-2xl bg-surface border border-border p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Nome"
                value={form.nome}
                onChange={(v) => update("nome", v)}
                required
              />
              <Field
                label="Empresa"
                value={form.empresa}
                onChange={(v) => update("empresa", v)}
              />
              <Field
                label="Telefone"
                value={form.telefone}
                onChange={(v) => update("telefone", v)}
                type="tel"
              />
              <Field
                label="Segmento"
                value={form.segmento}
                onChange={(v) => update("segmento", v)}
                placeholder="Ex.: Móveis, celulares..."
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-primary mb-1.5">
                Mensagem
              </label>
              <textarea
                value={form.mensagem}
                onChange={(e) => update("mensagem", e.target.value)}
                rows={5}
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
                placeholder="Conte um pouco sobre a sua operação..."
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-navy-deep transition"
            >
              <Send className="h-4 w-4" />
              Enviar mensagem
            </button>

            <p className="mt-4 text-xs text-muted-foreground">
              Ao enviar, abriremos uma conversa no WhatsApp com a sua mensagem
              pré-preenchida.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-primary mb-1.5">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
      />
    </label>
  );
}
