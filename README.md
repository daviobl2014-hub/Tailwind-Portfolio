# Portfólio: Davi Barbosa

Portfólio de UI Designer e desenvolvedor front-end. A página mostra três projetos que estão no ar: dois sites de clientes e um sistema de gestão de produção usado numa fábrica têxtil.

**[Ver o site no ar →](https://daviobl2014-hub.github.io/Tailwind-Portfolio/)**

![Hero do portfólio no desktop](readme/desktop-hero.webp)

## Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| **HTML** | Estrutura semântica (`header`, `main`, `section`, `footer`) e `alt` em todas as imagens. |
| **Tailwind CSS v4.3.5** | Todo o visual. A configuração fica no próprio CSS, com `@theme` e `@utility`, sem `tailwind.config.js`. |
| **JavaScript** | Troca de imagens do Hero, modo Desktop/Mobile e menu. |
| **CSS scroll-driven animations** | Animações ligadas à rolagem (`animation-timeline: view()`). |
| **AOS 2.3.4** | Entrada dos cards com `fade-up`. |
| **Prettier + prettier-plugin-tailwindcss** | Formatação e ordem automática das classes. |
| **GitHub Pages** | Hospedagem. |

## Seções

### Em produção
Os sites da Master Bord e da Pessôa Tattoo aparecem com o código HTML e CSS de cada um. O código sobe enquanto a página rola.

![Seção Em produção](readme/desktop-projetos.webp)

### Gestão de produção: TEAR
O sistema TEAR é usado 24h no chão de fábrica. Ao rolar, o tablet entra girado e se encaixa ao lado do tear.

![Seção TEAR](readme/desktop-tear.webp)

### Aprendi fazendo
A imagem de código tem um fade na borda (`mask-r-from-70%`), e a cartela de cores cresce e encolhe com `clamp()`.

![Seção Sobre](readme/desktop-sobre.webp)

### Mobile
O layout é mobile-first. Cada seção se reorganiza abaixo de `sm` (640px) e de `lg` (1024px).

![Versão mobile](readme/mobile.webp)

## Como foi feito

### 1. Tailwind v4 configurado no CSS
A v4 trocou o `tailwind.config.js` pelo `@theme`. É nele que ficam as fontes e o breakpoint extra `xs` (600px). As animações viraram utilities próprias com `@utility`, que, ao contrário de uma classe CSS comum, aceitam variantes como `lg:` e `sm:`.

![Código CSS](readme/codigo-css.webp)

- **`animar-rolagem`**: o elemento sobe enquanto a página rola. A duração de `1ms` é um truque, porque quem controla o tempo é a rolagem.
- **`animar-encaixe`**: o elemento começa deslocado e girado e se encaixa no lugar.
- Os valores vêm de **variáveis CSS** passadas pelo HTML. Assim, uma única animação serve para vários elementos, cada um com seu próprio movimento.

### 2. Variáveis CSS direto nas classes
Cada imagem define o próprio movimento com propriedades arbitrárias do Tailwind, como `[--de-giro:4deg]`. O valor muda por breakpoint (`sm:[--de-giro:8deg]`), sem escrever nenhum CSS novo.

![Código HTML](readme/codigo-html.webp)

### 3. JavaScript com estado
O Hero guarda duas escolhas: qual projeto está ativo (`bolinhaAtiva`) e qual modo, desktop ou mobile (`modoAtivo`). Uma única função redesenha a imagem a partir dessas duas escolhas. Os botões Desktop/Mobile só aparecem quando o projeto tem versão mobile.

![Código JavaScript](readme/codigo-js.webp)

### 4. Detalhes
- **Header fixo** com `sticky top-0`, e `scroll-padding-top` no `<html>` para as âncoras não ficarem escondidas atrás dele.
- **Menu mobile**: ao clicar num link, ele fecha primeiro e só depois rola. Se rolasse com o menu aberto, o header encolheria no meio da rolagem e a página pararia no lugar errado.
- **Imagens em WebP**, cada uma redimensionada para o dobro do maior tamanho em que aparece na tela. A pasta de imagens caiu de 24 MB para 1,9 MB.
- **Fontes em WOFF2** com `font-display: swap`.
- **`overflow-clip`** em vez de `overflow-hidden` nas seções animadas. O `overflow-hidden` cria um container de rolagem e congela as animações com `view()`.
- **`motion-safe:scroll-smooth`**: a rolagem suave respeita quem desativou animações no sistema.

## Rodar localmente

```bash
npm install
npm run watch   # desenvolvimento: gera css/output.css a cada salvamento
npm run build   # produção: CSS minificado
```

Depois, abra o `index.html` no navegador (ou use o Live Server do VS Code).

## Projetos no portfólio

- [Master Bord](https://bordado.com.br/): site institucional com rastreio de pedidos.
- [Pessôa Tattoo](https://site-pessoa-tattoo.vercel.app/): site de estúdio de tatuagem com galeria e agendamento pelo WhatsApp.
- [TEAR](https://github.com/daviobl2014-hub/tear-showcase/blob/main/README.md): sistema de gestão de produção para chão de fábrica.

## Contato

[LinkedIn](https://www.linkedin.com/in/daviobl/) · [GitHub](https://github.com/daviobl2014-hub) · [Instagram](https://www.instagram.com/davi_barbosa2014/)
