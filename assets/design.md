# Heartwarming - Sistema de Atendimento Multicanal

## Overview
Sistema de atendimento multicanal para equipe de suporte, reimaginado com identidade visual profissional em verde escuro e branco. O design prioriza clareza, eficiência e padronização — cada ferramenta e seção segue o mesmo sistema visual coeso, com hierarquia tipográfica clara e componentes reutilizáveis.

## Design Tokens

### Colors
| Token | Hex | Uso |
|-------|-----|-----|
| --green-950 | #052e16 | Fundo header, texto primário em fundo claro |
| --green-900 | #0B3D2E | Elementos de maior ênfase, títulos principais |
| --green-800 | #145A3A | Bordas de foco, estados ativos, ícones primários |
| --green-700 | #1A6B48 | Botões primários, links, badges |
| --green-600 | #2D8A5E | Hover de botões, estados de interação |
| --green-100 | #D1FADF | Fundo de badges, chips de status |
| --green-50 | #F0FDF4 | Fundo de seções alternadas, cards sutis |
| --white | #FFFFFF | Fundo principal, cards, texto em fundo escuro |
| --gray-950 | #0A0F0C | Texto primário em fundos claros |
| --gray-900 | #1A1F1C | Títulos, texto de maior ênfase |
| --gray-700 | #374151 | Texto secundário, descrições |
| --gray-500 | #6B7280 | Texto terciário, placeholders |
| --gray-300 | #D1D5DB | Bordas de input, divisores |
| --gray-100 | #F3F4F6 | Fundo de inputs, seções de apoio |
| --gray-50 | #F9FAFB | Fundo de cards internos, hover sutil |
| --red-600 | #DC2626 | Estados de erro, botão de remover |
| --red-50 | #FEF2F2 | Fundo de notificação de erro |
| --blue-600 | #2563EB | Links externos, ações secundárias |

### Typography
- **Font family**: Inter (Google Fonts), weights 400, 500, 600, 700
- **Base size**: 16px / line-height 1.5
- **H1**: 40px, weight 700, line-height 1.2, letter-spacing -0.02em
- **H2**: 28px, weight 700, line-height 1.3
- **H3**: 20px, weight 600, line-height 1.4
- **Body**: 16px, weight 400, line-height 1.6
- **Small**: 13px, weight 400
- **Caption**: 11px, weight 500, uppercase, letter-spacing 0.05em

### Spacing
- **Page max-width**: 1400px, centered
- **Section padding**: 64px vertical, 24px horizontal
- **Card padding**: 24px
- **Card gap**: 16px
- **Input padding**: 12px 16px
- **Button padding**: 10px 20px

### Border Radius
- **Cards**: 16px
- **Buttons**: 12px
- **Inputs**: 10px
- **Badges/Pills**: 50px (full rounded)
- **Avatars**: 50%

### Shadows
- **Card**: 0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)
- **Card hover**: 0 8px 24px rgba(0,0,0,0.12)
- **Dropdown**: 0 10px 40px rgba(0,0,0,0.15)
- **Button hover**: 0 4px 12px rgba(45, 138, 94, 0.3)

## Global Interactions

### Scroll Behavior
- Smooth scroll nativo (scroll-behavior: smooth)
- Header fixo no topo com backdrop-blur quando scroll > 30px

### Button Hover
- Todos os botões: translateY(-1px) + box-shadow mais pronunciado
- Transição: all 0.2s cubic-bezier(0.4, 0, 0.2, 1)

### Card Hover
- Cards interativos: translateY(-4px) + sombra elevada
- Borda sutil (--green-700) aparece no hover

### Input Focus
- Border-color: --green-700
- Box-shadow: 0 0 0 3px rgba(26, 107, 72, 0.15)
- Transição suave de 0.2s

### Active States
- Cards de personagem ativo: border 2px solid --green-700, fundo --green-50
- Botão ativo: scale(0.98) + opacidade reduzida

## Dependencies
- Google Fonts: Inter (400, 500, 600, 700)
- Font Awesome 6.5+ (ícones)
- Leaflet CSS (mapa)
- JsBarcode, QRCode.js, jsPDF, html2canvas (funcionalidades mantidas)

---

## Page: Index (Single Page Application)

### Navigation / Header
**Layout**: Header fixo, altura 72px, fundo --white com border-bottom 1px --gray-200. Quando scrolled > 30px: backdrop-filter blur(12px) + background rgba(255,255,255,0.92).

**Estrutura**:
- **Esquerda**: Logo Heartwarming (imagem circular, 56px) + título "Heartwarming" em H1 (20px, --green-900) + subtítulo "Calor Humano" em caption (--gray-500)
- **Centro**: Barra de navegação horizontal com links de portais externos. Cada link é um pill button com fundo --green-50, texto --green-800, hover --green-100
- **Direita**: Ícone de ação rápida (calculadora NSS) como botão primário destacado

**Links de portais**: TR | Pagarme | Adyen | Manhattan | Uber | OMS | ServiceNow | Privacidade

**Slogan abaixo do header**: Faixa full-width com fundo --green-900, texto branco centralizado "Assistência Multicanal", padding 12px, font-size 14px, letter-spacing 0.1em, uppercase.

### Seção 1: Gerenciador de Notas
**Layout**: Seção full-width com fundo --gray-50, padding 24px. Container com max-width 1400px.

**Estrutura**:
- **Header da seção**: Linha flex com título "Minhas Notas" (H2, --green-900) + botão "Nova nota" (botão primário verde com ícone +)
- **Barra de busca**: Input com ícone de lupa, fundo branco, borda --gray-300, placeholder "Buscar notas..."
- **Grid de notas**: Grid CSS auto-fill minmax(280px, 1fr), gap 16px. Cards de notas com fundo branco, border-radius 12px, padding 16px, sombra sutil. Cada card mostra: título em negrito, preview do conteúdo, data de atualização, botões de pin e delete no hover
- **Painel de editor**: Sidebar à direita (quando nota selecionada), width 400px, fundo branco, border-left 1px --gray-200. Toolbar com botões de pin, paleta de cores, salvar e deletar. Área de título (input) e conteúdo (textarea). Footer com timestamp

**Cores das notas** (mantidas da lógica JS): branco, vermelho, laranja, amarelo, verde, ciano, azul, roxo, rosa, cinza — cada uma com border-color correspondente

**Empty state**: Ícone 📋 + texto "Nenhuma nota criada. Clique em 'Nova nota' para começar."

### Seção 2: Scripts de Atendimento (Cards Rápidos)
**Layout**: Seção com fundo --white, padding 48px 24px. Container centered.

**Estrutura**:
- **Título da seção**: "Scripts de Atendimento" (H2, --green-900), centralizado
- **5 cards circulares** em row flex-wrap, gap 24px, justify-content center:
  - **Inicial**: Ícone de handshake, borda --green-700
  - **Verificando**: Ícone de lupa/search, borda --green-700
  - **Sem interação**: Ícone de relógio/pause, borda --green-700
  - **Pré-final**: Ícone de checklist, borda --green-700
  - **Finalização**: Ícone de bandeira/checkered, borda --green-700

**Estilo dos cards**: 160px × 160px, border-radius 50% (círculo), fundo --green-50, borda 3px solid --green-700, display flex column center. Ícone Font Awesome 32px em --green-700 + label 13px weight 600 em --green-900 abaixo.

**Hover**: scale(1.05), fundo --green-100, sombra com glow verde.

**Click**: Abre popup com estrofes editáveis do script.

### Seção 3: Scripts e Tratamento (Personagens)
**Layout**: Seção com fundo --green-50, padding 64px 24px.

**Estrutura**:
- **Título da seção**: "Scripts e Tratamento" (H2, --green-900), centralizado
- **Grid de cards de personagem**: 8 cards em grid auto-fit minmax(180px, 1fr), gap 16px
  - Stix, PBM, Univers... (Cupons)
  - iFood e Marketplace
  - Chamados (ativo por padrão)
  - Entrega Turbo e D+1
  - Problemas de Entrega
  - Financeiro
  - Receita Médica
  - Notas Fiscais

**Estilo dos cards**: Fundo branco, border-radius 16px, padding 20px, sombra sutil, cursor pointer. Topo: imagem/ícone circular 80px com borda 2px --green-200. Nome em 15px weight 600 --gray-900. Descrição em 13px --gray-500.

**Estado ativo**: Borda 2px solid --green-700, fundo --green-50, transform translateY(-4px).

**Hover (não ativo)**: translateY(-4px), sombra elevada, borda --green-200.

- **Área de detalhes**: Abaixo dos cards, fundo branco, border-radius 16px, padding 32px, margin-top 24px, sombra. Layout em duas colunas (flex, gap 32px):
  - **Coluna esquerda** (flex 1, max-width 400px): Título da categoria (H3), descrição (body --gray-700), botão "Ver mais" (botão primário verde)
  - **Coluna direita** (flex 2): Conteúdo específico da ferramenta da categoria

### Seção 3.1: Conteúdos Específicos por Categoria

#### Cupons e Benefícios (Stix, PBM, Univers...)
**Ferramenta**: Pesquisa de SKU em duas lojas (Drogasil e Droga Raia)
- Layout: Dois forms lado a lado em grid 2 colunas
- Cada form: Label "Drogasil"/"Droga Raia" + input text + botão OK (botão primário) + logo da loja (imagem circular 40px)
- Input: fundo --gray-100, borda --gray-300, border-radius 10px

#### iFood e Marketplace
**Ferramenta**: Busca de Lojas (código JAVA ou nome da farmácia)
- Header com ícone 🔍 + título + descrição
- Input de busca full-width + botão "Buscar" (botão primário)
- Resultados em lista com cards mostrando: nome da farmácia, bandeira (badge colorido), email, telefone, endereço completo, tags (Funcionamento 24h, Farmácia Popular, Estacionamento)
- Badges de bandeira: Droga Raia (fundo azul claro, texto azul), Drogasil (fundo verde claro, texto verde)

#### Chamados
**Ferramenta**: Área reservada para protocolos e organização
- Layout placeholder com ícone + texto informativo
- Mensagem: "Área para gestão de chamados e protocolos de atendimento."

#### Entrega Turbo e D+1
**Ferramenta**: Gerador de Etiqueta Manual
- Formulário em grid 2 colunas com campos: Unidade de Negócio, Código Destino, Número do Pedido, Cliente, NF, Tipo Solicitação (select), Quantidade, Código Rastreio
- Campo full-width: Endereço Completo (textarea)
- Grid 2 colunas: Nome do Motorista, Observação
- **Botões de ação**: "Gerar Etiqueta" (primário), "Gerar PDF" (secundário outline), "Limpar" (terciário cinza)
- **Preview da etiqueta**: Card abaixo do formulário com fundo branco, borda 1px --gray-300, mostrando a etiqueta gerada em tempo real

#### Problemas de Entrega
**Ferramenta**: Gerador de E-mail de Confirmação
- Formulário com campos: Nome do Cliente, Número do Pedido, Telefone da Loja
- Botões: "Gerar Comunicado" (primário) + "Limpar" (terciário)
- Área de preview do e-mail gerado abaixo, fundo --gray-50, padding 20px, border-radius 12px
- Botão "Copiar" (secundário) aparece após gerar

#### Financeiro
**Ferramenta**: Gerador de Planilha XLSX de Pedidos
- **Header**: Logo "XLSX Pedidos" + pills de status (ENTREGUE, CANCELADO, OUTROS STATUS com dropdown)
- Pills: fundo --gray-100, texto --gray-700, ativo com fundo correspondente (verde para ENTREGUE, vermelho para CANCELADO, azul para outros)
- **Tabs**: "Individual" / "Em Massa" — tabs com fundo branco, borda inferior, ativo com borda --green-700 e texto --green-700
- **Painel Individual**: Input cd_televenda (obrigatório), dt_entrega (datetime-local), toggle mensageria (Sim/Não), botão "+ Adicionar pedido"
- **Painel Em Massa**: Textarea para colar lista de pedidos + botão "+ Adicionar Todos"
- **Lista de pedidos**: Cards horizontais mostrando número, cd, dt_entrega, mensageria, botão remover
- **Barra de geração**: Botão "GERAR XLSX" (primário, desabilitado quando vazio) + "Limpar" (terciário)
- **Toast**: Notificação flutuante no canto inferior direito

#### Receita Médica
**Ferramenta**: Informações e direcionamento
- Layout com ícone de prescrição médica
- Texto informativo sobre processo de aprovação
- Link para direcionamento

#### Notas Fiscais
**Ferramenta**: Sistema de Etiquetas (QR Code e Código de Barras)
- **Header**: Logo 📦 + título "Sistema de Etiquetas" + contador de etiquetas geradas
- **Layout em 2 colunas**: Formulário (280px) | Preview (flex 1)
- **Seção Configurações**: Select Tipo de Código (Barcode/QR), sliders Largura e Altura
- **Seção Dados do Pedido**: Número do Pedido, Texto do Código
- **Seção Destinatário**: Nome Completo, Endereço Completo
- **Seção Remetente**: Informações do Remetente
- **Botões**: "Gerar Etiqueta" (primário), "Limpar Tudo" (secundário), "Baixar PDF" (outline vermelho)
- **Preview**: Área centralizada mostrando a etiqueta gerada com fundo branco

### Seção 4: Footer
**Layout**: Faixa full-width com fundo --green-900, padding 24px, texto centralizado.
- Texto: "Heartwarming - Calor Humano" em branco, 14px
- Ano atual + texto de direitos reservados

## Popup de Scripts (Modal)
**Layout**: Overlay fixed com fundo rgba(0,0,0,0.5) + backdrop-blur. Modal centralizado com max-width 800px, max-height 85vh.

**Estrutura**:
- **Header**: Título dinâmico + botão fechar (×)
- **Conteúdo**: Scrollable area com lista de estrofes
- **Cada estrofe**: Card com textarea (fundo --gray-50, borda --gray-200, border-radius 12px) + barra de botões (Copiar - verde, Editar - azul, Remover - vermelho)
- **Botão adicionar**: "+ Nova Estrofe" ao final da lista

## Popup "Ler Mais"
**Layout**: Mesmo overlay do popup de scripts.

**Estrutura**:
- Card com texto dinâmico da categoria
- Texto editável com mesma estrutura de estrofes
- Botão "Adicionar Novo Texto"

## Componentes Compartilhados

### Button (Primary)
Fundo --green-700, texto branco, border-radius 12px, padding 10px 20px, font-weight 600. Hover: fundo --green-600, translateY(-1px), sombra verde.

### Button (Secondary / Outline)
Fundo transparente, borda 1.5px --green-700, texto --green-700, border-radius 12px. Hover: fundo --green-50.

### Button (Tertiary)
Fundo --gray-100, texto --gray-700, border-radius 12px. Hover: fundo --gray-200.

### Button (Danger)
Fundo --red-600, texto branco. Hover: fundo mais escuro.

### Input / Textarea
Fundo branco, borda 1px --gray-300, border-radius 10px, padding 12px 16px. Focus: borda --green-700, ring verde. Placeholder em --gray-400.

### Select
Mesmo estilo de input, com seta dropdown customizada em --green-700.

### Card (base)
Fundo branco, border-radius 16px, padding 24px, sombra card, borda 1px transparente. Hover: sombra elevada, borda --green-200.

### Badge
Padding 4px 12px, border-radius 50px, font-size 12px, font-weight 500.
- Badge verde: fundo --green-100, texto --green-800
- Badge azul: fundo #DBEAFE, texto #1E40AF
- Badge cinza: fundo --gray-100, texto --gray-700

### Notification Toast
Fundo --green-800, texto branco, padding 12px 20px, border-radius 12px, sombra, aparece no bottom-center com fade-in. Erro: fundo --red-600.

## Responsive
- **Desktop** (>1024px): Layout completo com 2 colunas nas seções de detalhes
- **Tablet** (768-1024px): Grid de cards personagem para 4 colunas, detalhes em 1 coluna empilhada
- **Mobile** (<768px): Header com menu hamburguer, cards em 2 colunas, detalhes empilhados, sidebar de notas vira modal bottom-sheet

## Assets
- Logo Heartwarming: imagem existente do projeto (./Imagens/Logo-Photoroom.png)
- Ícones das categorias: imagens existentes em ./Imagens/
- Logos Drogasil/Droga Raia: imagens existentes
- Ícones de UI: Font Awesome 6.5

## Notes
- Manter todas as funcionalidades JavaScript intactas — apenas alterar CSS e ajustar HTML onde necessário para o novo design
- Padronizar todos os inputs, botões e cards para seguir os componentes compartilhados
- Substituir fonte "fangsong" por Inter em todo o site
- Remover background-image do body — usar fundo branco limpo (#FFFFFF) com seções alternadas em --gray-50 e --green-50
- Fechar corretamente todas as tags HTML (o HTML original tem tags não fechadas)
- Garantir que os popups funcionem corretamente com o novo estilo
- Todas as cores inline no JS (notificações, etc.) devem ser atualizadas para o palette verde