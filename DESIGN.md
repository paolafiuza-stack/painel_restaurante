# Design System — FoodMeal & Admin Dashboard
> **Engenharia Reversa e Especificação Técnica de UI/UX**  
> *Baseado na análise da interface de referência ("Food delivery User dashboard - Rishabh Rai")*  
> **Status:** Concluído & Pronto para Produção | **Versão:** 1.0.0

---

## Sumário Executivo

Este documento estabelece o **Design System oficial** extraído através de engenharia reversa minuciosa da interface de referência de dashboard. O estilo visual caracteriza-se por uma estética **Modern Soft UI / Neumorphic-Vibrant**, que combina uma base monocromática suave com um tom vibrante de **Ultra Violet / Roxo Digital**, contrastado por acentos dinâmicos (Amarelo Ouro, Verde Limão e Magenta Neon).

A estrutura é pautada em cantos ultra-arredondados (*hyper-rounded*), superfícies flutuantes em camadas (*layered card elevation*), ícones limpos em estilo outline/duotone e uma hierarquia tipográfica amigável e legível.

Este guia fornece todos os insumos necessários — desde tokens de design (CSS e Tailwind) até especificações de componentes e adaptação para dashboards administrativos completos.

---

## 1. Análise da Identidade Visual

### 1.1 Estilo Visual Predominante
- **Estética:** *Modern Soft-Card SaaS* com influência *Playful Tech*.
- **Profundidade:** Superfícies em camadas (*layered depth*). A interface não é plana (*flat* pura); ela utiliza sombras difusas com leve matiz violeta para criar elevação tridimensional suave.
- **Geometria:** Pílulas completas (`rounded-full` / `9999px`) em botões, campos de busca e badges, combinadas com cards de bordas amplamente arredondadas (`rounded-2xl` a `rounded-3xl` / `16px` a `28px`).
- **Atmosfera Geral:** Amigável, acolhedora, moderna, sofisticada e orientada a conversão/engajamento visual.

---

## 2. Paleta de Cores e Amostras Extraídas

A análise espectral da imagem de referência revelou uma paleta rica com contraste calculado para manter legibilidade e destaque de ações prioritárias.

### 2.1 Cores Primárias (Brand Identity — Purple Royal & Violet)
O roxo é a cor que ancora a marca, comunica tecnologia moderna e guia a atenção do usuário para as ações-chave.

| Token | Nome | Código HEX | Uso na Interface |
| :--- | :--- | :--- | :--- |
| `color-primary-900` | Deep Purple | `#2D126B` | Textos de alto contraste sobre superfícies lilás, fundos de logos. |
| `color-primary-700` | Royal Violet | `#5E2ECC` | Bordas ativas, botões de checkout e estados de hover intenso. |
| `color-primary-600` | **Brand Purple (Base)** | **`#6E38F7`** | **Fundo da Sidebar principal, botões primários e ícones ativos.** |
| `color-primary-500` | Bright Violet | `#8353FD` | Gradientes da Sidebar e cards de saldo flutuante. |
| `color-primary-400` | Soft Violet | `#9E77FE` | Ícones secundários inativos da sidebar, badges sutis. |
| `color-primary-200` | Lilac Tint | `#DDD0FC` | Fundo de botões secundários da sidebar, bordas decorativas. |
| `color-primary-100` | Ultra Light Lilac | `#F1EBFE` | Fundo do item de menu ativo na sidebar (pílula branca/lilás). |

### 2.2 Cores de Superfície e Fundo (Backgrounds & Canvas)
A tela não utiliza fundos cinzas corporativos convencionais; utiliza uma harmonia tonal violeta/azulada ultra-clara.

| Token | Nome | Código HEX | Uso na Interface |
| :--- | :--- | :--- | :--- |
| `color-canvas-backdrop` | Lavender Canvas | `#C5B5FB` | Fundo externo do viewport / borda da janela da aplicação. |
| `color-surface-base` | Pure White | `#FFFFFF` | Superfície dos cards internos, inputs, itens de lista e tabelas. |
| `color-surface-soft` | Soft Off-White | `#F8F9FE` | Fundo principal da área de conteúdo (canvas central). |
| `color-surface-muted` | Lilac White | `#F3F0FA` | Fundo de categorias inativas e campos de busca. |
| `color-border-subtle` | Light Border | `#ECECF2` | Divisores de seção, linhas de tabela e contornos de cards. |

### 2.3 Cores de Destaque e Acentos (Accents & Highlights)
Cores estratégicas utilizadas em pontos focais de ação, status e diferenciação.

| Token | Nome | Código HEX | Uso na Interface |
| :--- | :--- | :--- | :--- |
| `color-accent-yellow` | Golden Amber | `#FFBA08` | Botão "Top Up" no saldo, estrelas de avaliação (ratings), badges de alerta. |
| `color-accent-green` | Vibrant Lime | `#84CC16` | Botão "Transfer" no saldo, indicadores de status online e sucesso. |
| `color-accent-pink` | Neon Berry / Rose | `#FA286A` | Badge promocional ("15% Off"), tags de urgência e alertas de exclusão. |
| `color-accent-orange` | Warm Orange | `#F97316` | Ícone de notificações/engrenagem no header, avisos. |

### 2.4 Tipografia e Cores de Texto (Text & Contrast)

| Token | Nome | Código HEX | Aplicação |
| :--- | :--- | :--- | :--- |
| `color-text-title` | Midnight Violet | `#1E153A` | Títulos de seção ("Hey, Zack", "Popular Dishes", valores monetários). |
| `color-text-body` | Slate Charcoal | `#4A4B57` | Textos corridos, descrições de pratos e nomes de categorias. |
| `color-text-muted` | Cool Gray | `#8C8D99` | Metadados ("4.97 km • 21 min", placeholders de formulário, legendas). |
| `color-text-white` | White Pure | `#FFFFFF` | Textos dentro da Sidebar, botões primários e badges. |
| `color-text-purple` | Accent Link Purple | `#6E38F7` | Links de navegação ("View all >", "Change", preços em destaque). |

---

## 3. Tipografia

### 3.1 Famílias Tipográficas
- **Fonte Principal (Recomendada):** `Plus Jakarta Sans` ou `Poppins`.
- **Alternativas Nativas:** `Inter`, `DM Sans` ou `system-ui, -apple-system, sans-serif`.
- **Características:** Sem serifa, proporções geométricas amigáveis, altura-x generosa que garante excelente legibilidade em tamanhos reduzidos de tabelas e metadados.

### 3.2 Hierarquia Tipográfica

| Nível | Tamanho (px / rem) | Peso (Weight) | Altura de Linha | Uso Recomendado |
| :--- | :--- | :--- | :--- | :--- |
| **Display / H1** | `26px` / `1.625rem` | Bold (700) | `1.2` | Título de boas-vindas ("Hey, Zack"), KPIs de destaque. |
| **Heading / H2** | `20px` / `1.25rem` | SemiBold (600) | `1.3` | Títulos de seções ("Popular Dishes", "Order Menu", "Category"). |
| **Heading / H3** | `16px` / `1.0rem` | SemiBold (600) | `1.4` | Títulos de cards de produtos ("Fish Burger", "Pepperoni Pizza"). |
| **Body Large** | `14px` / `0.875rem` | Medium (500) | `1.5` | Itens de menu, inputs de texto, cabeçalhos de tabela. |
| **Body Base** | `13px` / `0.8125rem` | Regular (400) | `1.5` | Textos auxiliares, descrições de endereço, células de tabela. |
| **Caption / Tiny** | `11px` / `0.6875rem` | Medium (500) | `1.4` | Metadados ("4.97 km • 21 min", badges, contadores de quantidade `x1`). |

---

## 4. Estrutura e Organização do Layout

A interface divide o dashboard em uma grade modular de **3 colunas funcionais principais**, promovendo fluxo de leitura ocidental (esquerda para a direita: Navegação $\to$ Conteúdo Operacional $\to$ Ação/Resumo).

```
+--------------------------------------------------------------------------------------------------------------------+
| CANVAS CONTAINER (Fundo Lavanda: #C5B5FB com bordas arredondadas externas e sombra profunda)                       |
|                                                                                                                    |
| +------------------+ +---------------------------------------------------------+ +-------------------------------+ |
| | COLUNA 1         | | COLUNA 2: CONTEÚDO PRINCIPAL (Área de Trabalho)         | | COLUNA 3: SUMMARY & ACTIONS   | |
| | SIDEBAR          | |                                                         | | (Resumo, Saldo e Checkout)    | |
| | NAVEGAÇÃO        | |  [Header: Saudação "Hey, Zack"  |  [Busca]  |  (Icons)] | |                               | |
| | (Roxo Royal)     | |  -----------------------------------------------------  | |  [Card Saldo Flutuante]       | |
| |                  | |  [Banner Hero / Promoção com Imagem de Destaque]        | |  (Balance: $12.000 + Actions) | |
| |  [Logo Brand]    | |  -----------------------------------------------------  | |  ---------------------------  | |
| |  [Nav Items]     | |  [Categorias em Pílula / Carrossel Horizontal]          | |  [Card Endereço / Detalhes]   | |
| |  - Dashboard     | |  -----------------------------------------------------  | |  ---------------------------  | |
| |  - Orders        | |  [Grid de Cards: Popular Dishes (3 Colunas)]            | |  [Lista de Pedidos Atuais]    | |
| |  - Favorites     | |  -----------------------------------------------------  | |  - Item 1 | Item 2 | Item 3   | |
| |  - Messages      | |  [Grid / Lista: Recent Orders com Metadados]            | |  [Subtotal & Total]           | |
| |  - Settings      | |                                                         | |  [Cupom Promocional]          | |
| |  ----------------| |                                                         | |  [Botão Checkout Primário]    | |
| |  [Promo Card     | |                                                         | |                               | |
| |   Upgrade Pro]   | |                                                         | |                               | |
| +------------------+ +---------------------------------------------------------+ +-------------------------------+ |
+--------------------------------------------------------------------------------------------------------------------+
```

### 4.1 Proporções e Larguras
1. **Sidebar de Navegação (Coluna Esquerda):**
   - Largura fixa: `240px` a `260px` (aprox. 18% a 20% do viewport desktop).
   - Altura: 100% da altura do container principal.
   - Posição: Flutuante e destacada, com fundo escuro/vibrante contrastando com o restante claro da aplicação.
2. **Área Principal de Conteúdo (Coluna Central):**
   - Largura flexível: `flex-1` (aprox. 55% a 58% do viewport desktop).
   - Espaçamento interno (*padding*): `24px` a `32px`.
   - Organização: Seções empilhadas verticalmente com espaçamento consistente de `24px` a `28px`.
3. **Painel de Detalhes e Checkout (Coluna Direita):**
   - Largura fixa: `300px` a `340px` (aprox. 24% a 26% do viewport desktop).
   - Espaçamento interno: `20px` a `24px`.
   - Organização: Widgets autônomos em cards verticais.

### 4.2 Grid Interno de Componentes
- **Grid de Cards de Pratos Populares:** Grid de 3 colunas iguais (`grid-cols-3`), `gap: 16px` a `20px`.
- **Grid de Pedidos Recentes:** Grid de 3 colunas horizontais com miniaturas e metadados.
- **Carrossel de Categorias:** Flex horizontal com rolagem ou grid de 6 itens (`gap: 12px` a `16px`).

---

## 5. Espaçamentos e Geometria (Design Tokens)

### 5.1 Escala de Espaçamento (Base 4px / 8px)
```
spacing-1:  4px   (0.25rem)  - Micro-ajustes de ícones e badges
spacing-2:  8px   (0.5rem)   - Gaps de tags e espaçamento entre texto e ícone
spacing-3:  12px  (0.75rem)  - Padding interno de botões compactos e inputs
spacing-4:  16px  (1.0rem)   - Padding padrão de cards e gap entre colunas
spacing-5:  20px  (1.25rem)  - Padding de cards médios e separadores
spacing-6:  24px  (1.5rem)   - Padding do container principal e margens de seção
spacing-8:  32px  (2.0rem)   - Espaçamento entre blocos de conteúdo maiores
spacing-10: 40px  (2.5rem)   - Margens de cabeçalho
```

### 5.2 Escala de Arredondamento (Border Radius)
A identidade visual baseia-se fundamentalmente em curvaturas expressivas.

| Token | Valor em Pixels | Aplicação Típica |
| :--- | :--- | :--- |
| `radius-sm` | `8px` | Badges pequenos, tags internas, botões de incremento/decremento. |
| `radius-md` | `12px` | Miniaturas de fotos nos cards, ícones em caixas no header. |
| `radius-lg` | `16px` | Cards secundários, caixas de diálogo e inputs de formulário. |
| `radius-xl` | `22px` | Cards principais de produtos e blocos de conteúdo. |
| `radius-2xl` | `28px` a `32px` | Container da Sidebar, Card do Saldo Flutuante e Container geral da aplicação. |
| `radius-full` | `9999px` | Pílulas completas: botões de ação (Checkout, Upgrade), barra de pesquisa e itens de menu ativos. |

### 5.3 Sombras e Elevação (Drop Shadows)
As sombras são suaves, ligeiramente azuladas/violetas, gerando aspecto limpo e dimensional sem poluição visual.

```css
/* Elevação 1: Cards internos e botões sutis */
--shadow-sm: 0 2px 8px -2px rgba(30, 21, 58, 0.06);

/* Elevação 2: Cards de produto e itens em hover */
--shadow-md: 0 8px 20px -4px rgba(110, 56, 247, 0.08), 0 4px 8px -2px rgba(30, 21, 58, 0.04);

/* Elevação 3: Cards flutuantes principais (Sidebar, Balance Widget) */
--shadow-lg: 0 16px 32px -8px rgba(110, 56, 247, 0.16), 0 8px 16px -4px rgba(30, 21, 58, 0.06);

/* Elevação 4: Efeito Glow para botões primários */
--shadow-button-primary: 0 8px 20px -4px rgba(110, 56, 247, 0.45);
```

---

## 6. Catálogo de Componentes da Interface

### 6.1 Sidebar e Menus de Navegação
- **Container da Sidebar:**
  - Fundo: Roxo Royal (`#6E38F7`).
  - Arredondamento: `32px` em todos os vértices ou borda externa arredondada.
  - Padding: `24px 16px`.
  - Disposição: Vertical com `justify-between` (topo: logo + links; rodapé: card promocional).
- **Logotipo:**
  - Texto: "FoodMeal." em fonte pesada (Bold 700), `22px`, cor branca `#FFFFFF`.
- **Item de Menu Ativo ("Dashboard"):**
  - Fundo: Branco puro `#FFFFFF`.
  - Formato: Pílula completa (`rounded-full`).
  - Texto: Deep Purple `#2D126B`, peso `SemiBold 600`, tamanho `14px`.
  - Ícone: Roxo `#6E38F7` em container circular ou alinhado à esquerda.
  - Sombra: `0 4px 12px rgba(0, 0, 0, 0.08)`.
- **Item de Menu Inativo ("Food Order", "Favorite", "Message", etc.):**
  - Fundo: Transparente.
  - Texto: Lilás suave esbranquiçado `#DDD0FC`, peso `Regular 400` a `Medium 500`.
  - Ícones: Linhas finas brancas/lilases (20px).
  - Hover: Leve fundo translúcido `rgba(255, 255, 255, 0.12)` com transição suave (`200ms`).
- **Banner de Upgrade no Rodapé da Sidebar:**
  - Fundo: Lilás suave com transparência e gradiente suave (`#EDE4FF` a `#F5EFFF`).
  - Arredondamento: `20px`.
  - Padding: `16px`.
  - Conteúdo: Ícone de matriz de pontos decorativo no canto superior direito, texto convidativo "Upgrade your Account to Get Free Voucher" em roxo escuro `#2D126B`.
  - Botão interno: Pílula roxa sólida `#6E38F7`, texto branco "Upgrade", tamanho compacto.

---

### 6.2 Header e Barra Superior
- **Saudação Contextual:**
  - Texto: "Hey, Zack", `24px`, Bold, `#1E153A`.
- **Campo de Busca Global (Search Input):**
  - Formato: Pílula completa (`rounded-full`).
  - Fundo: Branco puro `#FFFFFF` ou leve cinza `#F6F7FA`.
  - Borda: `1px solid #ECECF2`.
  - Largura: `280px` a `340px`.
  - Altura: `42px`.
  - Ícone: Lupa sutil `#9CA3AF` à esquerda.
  - Placeholder: "What do you want eat today...", texto `#9CA3AF`, tamanho `13px`.
  - Estado Focus: Borda `#6E38F7` com anel de foco suave `ring-2 ring-purple-100`.
- **Ícones de Ação Rápida (Utility Buttons):**
  - Botão de Notificações / Mensagens: Quadrado com cantos arredondados (`rounded-xl` / `12px`), tamanho `40x40px`, fundo roxo sutil `#EFEAFD` ou roxo vibrante, com ponto/badge indicador de status.
  - Botão de Configurações: Quadrado `rounded-xl`, fundo amarelo suave `#FFF3D4` com ícone de engrenagem âmbar `#F59E0B`.
  - Foto do Usuário (Avatar): Circular (`rounded-full`), `40x40px`, borda sutil branca/lilás.

---

### 6.3 Card de Saldo e KPIs Financeiros ("Balance")
Um dos componentes visuais mais marcantes da referência, posicionado na parte superior direita como um card flutuante em dois níveis.

- **Anatomia do Card:**
  - Fundo: Roxo Real Vibrante (`#6E38F7` com gradiente sutil para `#5B24E6`).
  - Arredondamento: `24px`.
  - Padding: `16px 20px`.
  - Sombra: `0 12px 28px -4px rgba(110, 56, 247, 0.35)`.
- **Elementos Internos:**
  - Rótulo: "Balance", cor branca translúcida `rgba(255, 255, 255, 0.75)`, tamanho `12px`.
  - Valor Numérico: "$12.000", cor branca `#FFFFFF`, peso `Bold 700`, tamanho `22px`.
  - **Ações Rápidas (Botoeira Lateral):**
    - **Botão "Top Up":**
      - Fundo: Amarelo Dourado `#FFBA08`.
      - Ícone: Carteira / Download com seta para baixo.
      - Rótulo: "Top Up", texto branco ou cinza escuro abaixo do botão.
    - **Botão "Transfer":**
      - Fundo: Verde Limão Vibrante `#84CC16`.
      - Ícone: Seta de transferência / envio.
      - Rótulo: "Transfer", texto branco ou cinza escuro abaixo do botão.

---

### 6.4 Banner Hero / Voucher Promocional
- **Composição:** Card horizontal estendido (`h: ~130px`).
- **Lado Esquerdo:** Fotografia de alta qualidade de prato gastronômico circular que quebra sutilmente os limites da moldura.
- **Lado Direito:** Fundo texturizado escuro/ardósia suave (`#2A2B36`) com tipografia promocional:
  - Título: "Get Discount Voucher Up To 20%", cor branca `#FFFFFF`, peso `Bold 700`, `18px`.
  - Descrição: Breve texto explicativo em fonte clara translúcida `#D1D2DC`, `11px`.

---

### 6.5 Carrossel / Seletor de Categorias
- **Cabeçalho:** Título da Seção "Category" à esquerda e link interativo "View all >" em roxo `#6E38F7` à direita.
- **Item de Categoria Ativo ("Bakery"):**
  - Fundo: Roxo Vibrante `#6E38F7`.
  - Arredondamento: `18px`.
  - Dimensões: `~72px x 84px`.
  - Ícone: Chapéu de Chef, cor branca `#FFFFFF`.
  - Rótulo: "Bakery", cor branca `#FFFFFF`, tamanho `12px`, peso `SemiBold 600`.
- **Item de Categoria Inativo ("Burger", "Beverage", "Chicken", "Pizza", "Seafood"):**
  - Fundo: Branco `#FFFFFF`.
  - Borda: `1px solid #ECECF2`.
  - Arredondamento: `18px`.
  - Ícone: Contorno minimalista em tom cinza médio `#71727E`.
  - Rótulo: Cinza `#71727E`, peso `Medium 500`.
  - Hover: Elevação de `2px`, borda sutilmente lilás.

---

### 6.6 Cards de Produtos ("Popular Dishes")
- **Estrutura:** Card vertical branco (`bg-white`), bordas `rounded-2xl` (`18px`), sombra suave.
- **Imagem de Capa:**
  - Proporção: 16:10 ou 4:3 com cantos superiores arredondados.
  - **Badge de Desconto Flutuante:** Pílula rosa/magenta `#FA286A` no canto superior esquerdo com texto branco "15% Off", tamanho `10px`, peso `Bold 700`.
- **Avaliação (Rating):** Linha de 5 estrelas em amarelo dourado `#FFBA08`, tamanho `12px`.
- **Nome do Item:** "Fish Burger", "Beef Burger", etc., peso `Bold 600`, tamanho `14px`, cor `#1E153A`.
- **Rodapé do Card (Preço + Ação):**
  - Preço: "$5.59", cor roxa vibrante `#6E38F7`, peso `Bold 700`, tamanho `15px`.
  - **Botão de Adicionar ("+"):** Quadrado arredondado (`rounded-lg` / `10px`), `28x28px`, fundo roxo `#6E38F7`, ícone de mais branco centralizado. Hover: escala leve e sombra roxa.

---

### 6.7 Lista de Pedidos Recentes ("Recent Order")
- **Estrutura:** Cards horizontais compactos.
- **Thumbnail:** Foto de prato em miniatura quadrada arredondada (`rounded-xl`).
- **Badge de Favorito:** Ícone de coração em círculo amarelo âmbar no canto da imagem.
- **Informações:**
  - Título do Prato ("Japan Ramen", "Fried Rice").
  - Preço em destaque roxo (`$5.59`).
  - Metadados de entrega: Ponto e texto "4.97 km • 21 min" em cinza `#8C8D99`, tamanho `11px`.

---

### 6.8 Painel Lateral de Resumo e Checkout
- **Widget de Endereço ("Your Address"):**
  - Card branco com borda sutil.
  - Ícone de marcador de localização (`map-pin`) em roxo.
  - Endereço em negrito: "Elm Street, 23" acompanhado de botão de ação "Change" (estilo pílula roxa sólida compacta).
  - Texto de instruções de entrega em cinza claro.
  - Botões secundários: "Add Details" (pílula roxa) e "Add Note" (pílula branca com contorno cinza).
- **Lista de Pedidos ("Order Menu"):**
  - Itens empilhados com foto em miniatura (`36x36px`), nome do item ("Pepperoni Pizza"), quantidade com multiplicador cinza (`x1`) e preço em destaque roxo (`+$5.59`).
- **Extrato de Valores:**
  - Linha de serviço: `service: +$1.00`.
  - Linha de Total: Rótulo "Total" em peso `Bold 600` e valor em tamanho maior: "$202.00", cor `#1E153A`.
- **Campo de Cupom Promocional:**
  - Pílula roxa intermediária `#8E4CF4` com ícone de voucher, texto "Have a coupon code?" e seta indicativa à direita `>`.
- **Botão Principal de Checkout:**
  - Largura total (`w-full`), formato pílula (`rounded-full`), altura `48px`.
  - Fundo: Roxo Real Profundo `#5825D9` a `#6E38F7`.
  - Texto: "Checkout", centralizado, cor branca `#FFFFFF`, peso `Bold 700`, `15px`.
  - Sombra com glow roxo: `0 8px 24px -2px rgba(88, 37, 217, 0.4)`.

---

## 7. Design Tokens em Código (Implementação Pronta)

### 7.1 Variáveis CSS Nativas (`:root`)

```css
:root {
  /* Brand Colors */
  --color-primary-900: #2D126B;
  --color-primary-800: #451B9E;
  --color-primary-700: #5E2ECC;
  --color-primary-600: #6E38F7; /* Main Brand Color */
  --color-primary-500: #8353FD;
  --color-primary-400: #9E77FE;
  --color-primary-200: #DDD0FC;
  --color-primary-100: #F1EBFE;
  --color-primary-50:  #F9F7FE;

  /* Accent Colors */
  --color-accent-yellow: #FFBA08;
  --color-accent-green:  #84CC16;
  --color-accent-pink:   #FA286A;
  --color-accent-orange: #F97316;

  /* Surfaces & Canvas */
  --color-canvas-backdrop: #C5B5FB;
  --color-surface-base:     #FFFFFF;
  --color-surface-soft:     #F8F9FE;
  --color-surface-muted:    #F3F0FA;
  --color-border-subtle:    #ECECF2;

  /* Typography */
  --font-family-sans: 'Plus Jakarta Sans', 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  --font-size-xs:   0.6875rem; /* 11px */
  --font-size-sm:   0.8125rem; /* 13px */
  --font-size-base: 0.875rem;  /* 14px */
  --font-size-md:   1.0rem;    /* 16px */
  --font-size-lg:   1.25rem;   /* 20px */
  --font-size-xl:   1.625rem;  /* 26px */

  --font-weight-regular:  400;
  --font-weight-medium:   500;
  --font-weight-semibold: 600;
  --font-weight-bold:     700;

  /* Text Colors */
  --color-text-title:  #1E153A;
  --color-text-body:   #4A4B57;
  --color-text-muted:  #8C8D99;
  --color-text-white:  #FFFFFF;
  --color-text-link:   #6E38F7;

  /* Radii */
  --radius-sm:   8px;
  --radius-md:   12px;
  --radius-lg:   16px;
  --radius-xl:   20px;
  --radius-2xl:  28px;
  --radius-pill: 9999px;

  /* Shadows */
  --shadow-card:   0 8px 24px -4px rgba(110, 56, 247, 0.08), 0 2px 6px -1px rgba(30, 21, 58, 0.04);
  --shadow-float:  0 14px 32px -6px rgba(110, 56, 247, 0.22);
  --shadow-glow:   0 8px 20px -3px rgba(110, 56, 247, 0.45);
}
```

---

### 7.2 Configuração Tailwind CSS (`tailwind.config.js`)

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.{html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          900: '#2D126B',
          800: '#451B9E',
          700: '#5E2ECC',
          600: '#6E38F7', // Primary Brand
          500: '#8353FD',
          400: '#9E77FE',
          200: '#DDD0FC',
          100: '#F1EBFE',
          50:  '#F9F7FE',
        },
        accent: {
          yellow: '#FFBA08',
          green:  '#84CC16',
          pink:   '#FA286A',
          orange: '#F97316',
        },
        canvas: {
          backdrop: '#C5B5FB',
          soft:     '#F8F9FE',
          muted:    '#F3F0FA',
        },
        ink: {
          title: '#1E153A',
          body:  '#4A4B57',
          muted: '#8C8D99',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '28px',
        '3xl': '36px',
      },
      boxShadow: {
        'soft-card': '0 8px 24px -4px rgba(110, 56, 247, 0.08), 0 2px 6px -1px rgba(30, 21, 58, 0.04)',
        'floating':  '0 14px 32px -6px rgba(110, 56, 247, 0.22)',
        'btn-glow':  '0 8px 20px -3px rgba(110, 56, 247, 0.45)',
      }
    },
  },
  plugins: [],
}
```

---

## 8. Arquitetura do Dashboard Administrativo

A partir dos padrões visuais identificados na referência gastronômica, adaptamos os componentes para atender com excelência um **Dashboard Administrativo Completo** (por exemplo, o sistema de Gestão de Clientes e Pedidos do projeto `eros`).

### 8.1 Mapeamento e Adaptação dos Componentes

| Componente da Referência | Equivalente no Dashboard Administrativo | Finalidade no Sistema de Gestão |
| :--- | :--- | :--- |
| **Card "Balance" com Ações Rápidas** | **KPIs Principais & Quick Actions** | Exibe Total de Clientes Cadastrados, Faturamento Diário ou Pedidos Pendentes, com botões para "Novo Cliente" e "Exportar Relatório". |
| **Carrossel de Categorias** | **Filtros por Abas e Segmentação** | Filtros rápidos: "Todos", "Ativos", "Aceita Promoções", "Inativos", "Por Bairro". |
| **Cards "Popular Dishes"** | **Cards de Resumo de Clientes / Métricas** | Exibição em cards dos clientes mais recorrentes ou produtos mais vendidos com ações rápidas (Editar / Detalhes). |
| **Banner Hero "Voucher Promo"** | **Banner de Status do Sistema / Avisos** | Alertas operacionais, campanhas ativas de WhatsApp para clientes ou status do banco de dados `clientes.json`. |
| **Lista "Order Menu" & "Recent Orders"** | **Tabela Dinâmica de Clientes & Histórico** | Listagem tabular rica com avatar/iniciais, Nome, CPF mascarado, Telefone, Bairro, Status de Promoções e ações (Editar / Excluir). |
| **Widget "Your Address"** | **Card de Filtro Geográfico / Resumo Local** | Métrica de distribuição de clientes por Bairro/Região com botão para atualizar configurações locais. |
| **Botão "Checkout"** | **Botão de Submissão / Salvar Operação** | Botão primário para gravação de novos cadastros e confirmações críticas. |

---

### 8.2 Anatomia da Tabela Administrativa Moderna

As tabelas de gestão devem herdar a leveza e os cantos arredondados do Design System:

```html
<!-- Exemplo estrutural de linha de tabela no padrão do Design System -->
<div class="bg-white rounded-2xl p-4 shadow-soft-card border border-gray-100">
  <table class="w-full text-left border-collapse">
    <thead>
      <tr class="text-xs uppercase text-ink-muted border-b border-gray-100">
        <th class="pb-3 font-semibold">Cliente</th>
        <th class="pb-3 font-semibold">CPF</th>
        <th class="pb-3 font-semibold">Telefone</th>
        <th class="pb-3 font-semibold">Bairro</th>
        <th class="pb-3 font-semibold">Promoções</th>
        <th class="pb-3 font-semibold text-right">Ações</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-50 text-sm">
      <tr class="hover:bg-purple-50/40 transition">
        <td class="py-3 flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs">
            JS
          </div>
          <span class="font-semibold text-ink-title">João da Silva</span>
        </td>
        <td class="py-3 text-ink-body">123.456.789-00</td>
        <td class="py-3 text-ink-body">(21) 98765-4321</td>
        <td class="py-3 text-ink-body">Centro</td>
        <td class="py-3">
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-accent-green">Sim</span>
        </td>
        <td class="py-3 text-right">
          <button class="px-3 py-1.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white transition">Editar</button>
          <button class="px-3 py-1.5 rounded-full text-xs font-semibold bg-red-50 text-accent-pink hover:bg-accent-pink hover:text-white transition ml-1">Excluir</button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## 9. Diretrizes de Responsividade

| Dispositivo / Resolução | Comportamento da Interface |
| :--- | :--- |
| **Desktop Grande ($\ge$ 1440px)** | Exibição completa das 3 colunas (Sidebar fixa à esquerda, Área central expansiva e Coluna de detalhes à direita). |
| **Desktop / Laptop (1024px a 1439px)** | A Coluna 3 (Resumo de Pedidos/Checkout) pode se recolher em um painel retrátil (*drawer*) acionado por ícone no header. |
| **Tablet (768px a 1023px)** | Sidebar se transforma em barra lateral compactada apenas com ícones (largura de `80px`) ou menu off-canvas hamburguer. Cards de produtos passam para `grid-cols-2`. |
| **Mobile (< 768px)** | Layout em coluna única (`grid-cols-1`). Navegação transferida para uma barra inferior fixa (*Bottom Navigation Bar*) em pílula flutuante roxa. |

---

## 10. Recomendações Técnicas para Implementação

1. **Biblioteca de Ícones Recomendada:**
   - [Lucide Icons](https://lucide.dev) ou [Tabler Icons](https://tabler-icons.io) (estilo `stroke-width: 2px` ou `1.75px`).
2. **Imagens e Fotografia:**
   - Utilizar recorte transparente para pratos ou elementos de destaque no banner para permitir a quebra orgânica da moldura (*overlap effect*).
3. **Acessibilidade e Usabilidade (WCAG AA):**
   - O contraste entre o Roxo Primário (`#6E38F7`) e o texto branco (`#FFFFFF`) é de **$4.9:1$**, aprovado para textos de qualquer tamanho sob a norma WCAG AA.
   - Textos de botões amarelos (`#FFBA08`) devem preferencialmente usar texto escuro (`#1E153A`) em vez de branco para garantir conformidade de contraste de pelo menos $4.5:1$.
4. **Estados Interativos e Micro-animações:**
   - Aplicar transições de `cubic-bezier(0.4, 0, 0.2, 1)` com duração de `200ms` a `250ms` em hovers de botões, elevação de cards e foco de inputs.
5. **Consistência de Dados no Backend:**
   - Integrar os formulários de cadastro diretamente com os campos validados do arquivo `metodos.py` (`nome`, `cpf`, `telefone`, `bairro`, `aceita_promocoes`), permitindo que a interface gráfica alimente o arquivo `clientes.json` com integridade visual e funcional.

---
*Documentação gerada com fidelidade à imagem de referência. Arquivo salvo como `DESIGN.md`.*
