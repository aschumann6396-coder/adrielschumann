# Plano — Site Institucional Humacred

Site one-page institucional em português (BR), com visual limpo, sério e alinhado à identidade da marca (navy, branco, verde). Sem backend, sem login, sem dashboard.

## Estrutura (single page com âncoras)

Rota única `/` com navegação suave entre seções:

```text
[ Header fixo: logo humacred + nav (Sobre · Como funciona · Segmentos · Contato) + CTA WhatsApp ]

1. Hero
   - Título: soluções de crédito e parcelamento para o varejo
   - Subtítulo curto explicando proposta
   - 2 CTAs: "Falar no WhatsApp" + "Saiba mais"
   - Visual abstrato (formas geométricas navy/verde, sem foto)

2. Sobre / Como ajudamos o lojista
   - 3-4 cards com benefícios:
     • Mais opções de pagamento ao cliente final
     • Aumento de oportunidades de venda
     • Estruturação de crédito com análise e suporte
     • Atendimento dedicado a lojistas e parceiros

3. Como funciona (processo em 4 passos)
   - 01 Contato inicial
   - 02 Análise do perfil da operação
   - 03 Estruturação da solução
   - 04 Implementação e suporte contínuo
   - Nota: "Condições sujeitas à análise."

4. Segmentos atendidos (grid de 6 cards com ícones)
   - Varejo
   - Móveis e eletrodomésticos
   - Celulares
   - Energia solar
   - Motos elétricas
   - Outros segmentos sob análise

5. Contato
   - Bloco esquerdo: WhatsApp (botão), e-mail, horário
   - Bloco direito: formulário simples (nome, empresa, telefone, segmento, mensagem)
     → submit abre WhatsApp/mailto com mensagem pré-preenchida (sem backend)

6. Footer
   - Logo + tagline curta
   - Links rápidos
   - Disclaimer: "As informações do site possuem caráter institucional. Condições sujeitas à análise. Soluções personalizadas conforme o perfil da operação."
   - Copyright
```

## Design system

- **Cores** (oklch em `src/styles.css`):
  - Navy `#1a2a4f` → background/primary
  - Verde `#3aaa4a` → accent (CTAs, destaques)
  - Branco e cinzas neutros para superfícies claras
- **Tipografia**: par sans-serif moderno e institucional (ex.: Manrope/Inter para body, com peso forte no display) — confirmar fontes do logo original com peso bold/black minúsculo
- **Tom visual**: muito espaço em branco, divisores sutis, cards com borda fina, sem fotos de banco de imagem; formas geométricas abstratas suaves em SVG para o hero
- **Logo**: copiar imagem enviada para `src/assets/humacred-logo.png` (versão para fundo claro) + variante para footer navy

## Salvaguardas de conteúdo

Não mencionar: CNPJ, estrutura jurídica, FIDC, funding, parceiros internos, taxas, garantia de aprovação, linguagem bancária. Usar as frases-padrão fornecidas.

## SEO

- `<title>`: "Humacred — Soluções de crédito e parcelamento para o varejo"
- Meta description institucional
- og:title / og:description / og:image (logo navy)
- H1 único no hero, semântica correta

## Detalhes técnicos

- Editar `src/routes/index.tsx` substituindo o placeholder
- Definir tokens em `src/styles.css` (`--primary` navy, `--accent` verde)
- Componentes leves em `src/components/site/` (Header, Hero, Beneficios, Processo, Segmentos, Contato, Footer)
- Ícones via `lucide-react` (já típico do template)
- Formulário: estado local + handler que monta `https://wa.me/...?text=...` ou `mailto:`
- Adicionar `head()` na rota com meta tags e og:image apontando para `/og-humacred.jpg` (gerado a partir do logo)
- Totalmente responsivo (mobile-first)

## Itens que preciso confirmar antes de implementar

1. **Telefone WhatsApp e e-mail de contato** — não foram fornecidos. Posso usar placeholders (`(00) 00000-0000` / `contato@humacred.com.br`) para você substituir depois, ou você prefere informar agora?
2. **Cidade/UF da sede** para o footer — opcional, posso omitir se preferir.