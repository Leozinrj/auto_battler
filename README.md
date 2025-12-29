# 🎮 Auto Battler - Tibia-like Game

Um jogo de auto batalha estilo Tibia com editor de mapas visual e sistema de combate em tempo real.

![Tibia Style](https://img.shields.io/badge/Style-Tibia-green)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![WebSocket](https://img.shields.io/badge/WebSocket-Real--time-blue)

## 📋 Índice
- [Visão Geral](#-visão-geral)
- [Características](#-características)
- [Arquitetura](#-arquitetura)
- [Instalação](#-instalação)
- [Como Usar](#-como-usar)
- [Editor de Mapas](#️-editor-de-mapas)
- [Sistema de Jogo](#-sistema-de-jogo)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Tecnologias](#-tecnologias)

## 🎯 Visão Geral

Este projeto é um auto battler inspirado no jogo Tibia, desenvolvido com Next.js no frontend e Node.js + WebSocket no backend. O jogo inclui:

- **Editor de Mapas Visual**: Crie mapas customizados com mais de 400 sprites diferentes
- **Sistema de Combate Automático**: Heróis lutam automaticamente contra inimigos
- **Seleção de Heróis**: Escolha entre Knight (⚔️) ou Paladin (🏹)
- **Gráficos Autênticos**: Sprites e fontes originais do estilo Tibia
- **Multiplayer Ready**: Arquitetura client-server com WebSocket

## ✨ Características

### Editor de Mapas
- ✅ **Paleta de Sprites**: 12 categorias organizadas (Chão, Água, Ponte, Decoração, etc.)
- ✅ **Sistema de Camadas**: Ground (terreno) e Object (objetos)
- ✅ **Crop Control**: Ajuste preciso de sprites em grade 4x4
- ✅ **Ferramentas**: Fill (preencher), Clear (limpar), Export (exportar)
- ✅ **Teste Imediato**: Botão "▶️ TESTAR" para jogar seu mapa criado
- ✅ **Persistência**: Mapas salvos automaticamente no localStorage

### Sistema de Jogo
- ✅ **Combate em Tempo Real**: 20 TPS (50ms por tick)
- ✅ **Targeting Automático**: IA procura e ataca inimigos
- ✅ **Sistema de HP**: Barras de vida visuais
- ✅ **Movimento Inteligente**: Pathfinding para navegação
- ✅ **Seleção de Classe**: Knight (corpo-a-corpo) ou Paladin (à distância)

## 🏗️ Arquitetura

```
┌─────────────────┐         WebSocket          ┌─────────────────┐
│   Frontend      │ ◄─────────────────────────► │   Backend       │
│   (Next.js)     │     Real-time Updates       │   (Node.js)     │
│                 │                              │                 │
│ • Map Editor    │                              │ • Game Engine   │
│ • Game Client   │                              │ • Entity System │
│ • Sprite System │                              │ • Combat Logic  │
└─────────────────┘                              └─────────────────┘
         │                                                │
         └────────────────┬───────────────────────────────┘
                          │
                   ┌──────▼──────┐
                   │   Shared    │
                   │   Types     │
                   └─────────────┘
```

### Componentes Principais

#### **Frontend (web/)**
- **Next.js 14.2**: Framework React com SSR
- **Canvas 2D**: Renderização dos sprites e mapas
- **WebSocket Client**: Comunicação real-time com servidor
- **localStorage**: Persistência de mapas customizados

#### **Backend (server/)**
- **Game Loop**: Tick fixo de 50ms (20 TPS)
- **Entity System**: Gerenciamento de players e inimigos
- **Combat System**: Lógica de dano, HP, targeting
- **WebSocket Server**: Sincronização de estados

#### **Shared (shared/)**
- **Types**: Interfaces TypeScript compartilhadas
- **Messages**: Protocolo de comunicação cliente-servidor

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/Leozinrj/auto_battler.git
cd auto_battler
```

2. **Instale as dependências**
```bash
# Instala dependências de todos os pacotes (root, web, server, shared)
npm run install:all
```

3. **Inicie o projeto**
```bash
# Inicia backend + frontend simultaneamente
npm run dev
```

**OU inicie separadamente:**

```bash
# Terminal 1 - Backend (WebSocket Server)
npm run dev:server

# Terminal 2 - Frontend (Next.js)
npm run dev:web
```

4. **Acesse no navegador**
- **Editor de Mapas**: http://localhost:3000/editor
- **Jogo**: http://localhost:3000

## 🎮 Como Usar

### 1️⃣ Criando um Mapa

1. Acesse http://localhost:3000/editor
2. **Selecione sprites** da paleta lateral (organizada por categorias)
3. **Escolha a camada**: Ground (terreno) ou Object (objetos em cima)
4. **Clique no mapa** para colocar sprites
5. **Botão direito** para remover sprites
6. **Ajuste crop** com os controles X/Y (0-3) para posição exata na grade
7. Use **Fill** para preencher tudo com um sprite
8. Use **Clear** para limpar o mapa

### 2️⃣ Testando seu Mapa

1. No editor, clique no botão **"▶️ TESTAR"**
2. **Selecione seu herói**: Knight (⚔️) ou Paladin (🏹)
3. O mapa será carregado automaticamente no jogo
4. Assista a batalha acontecer!

### 3️⃣ Exportando Mapa

1. Clique em **"📥 Exportar"** no editor
2. Um arquivo `.ts` será baixado com a estrutura do mapa
3. Você pode importar este arquivo para usar programaticamente

### 4️⃣ Resetando para Mapa Padrão

1. No jogo, clique em **"🔄 Reset"**
2. O mapa volta para o Rookgaard Sewers original

## 🗺️ Editor de Mapas

### Categorias de Sprites

O editor possui **12 categorias** organizadas:

1. **Chão** - Pisos básicos (grama, pedra, terra)
2. **Água** - Água, lava, pântanos
3. **Ponte** - Pontes e passagens
4. **Gelo** - Superfícies geladas
5. **Parede** - Paredes e muros
6. **Decoração** - Objetos decorativos
7. **Natureza** - Árvores, plantas, rochas
8. **Estrutura** - Construções e edificações
9. **Móveis** - Mesas, cadeiras, camas
10. **Itens** - Objetos coletáveis
11. **Iluminação** - Tochas, velas
12. **Efeitos** - Efeitos visuais especiais

### Controles do Editor

| Ação | Como Fazer |
|------|------------|
| Colocar sprite | Clique esquerdo no mapa |
| Remover sprite | Clique direito no mapa |
| Preencher mapa | Botão "Fill" |
| Limpar mapa | Botão "Clear" |
| Ajustar crop | Controles X/Y (0-3) |
| Testar mapa | Botão "▶️ TESTAR" |
| Exportar | Botão "📥 Exportar" |
| Voltar ao jogo | Botão "🎮 Jogo" |

### Sistema de Camadas

- **Ground (Terreno)**: Camada base, sempre visível, um sprite por tile
- **Object (Objeto)**: Camada superior, pode ter transparência, sobrepõe ground

### Crop System

Cada sprite vem de uma grade 4x4. Use os controles:
- **Crop X**: Posição horizontal (0-3)
- **Crop Y**: Posição vertical (0-3)

Exemplo: Para pegar o sprite no canto superior direito, use X=3, Y=0

## 🎯 Sistema de Jogo

### Mecânicas de Combate

1. **Spawning**: Player e inimigos aparecem em posições definidas
2. **Targeting**: Sistema automático encontra inimigos mais próximos
3. **Movimento**: Pathfinding move entidades até o alcance de ataque
4. **Ataque**: Dano calculado com base nas stats da classe
5. **Morte**: Entidade some quando HP chega a zero
6. **Vitória/Derrota**: Jogo termina quando todos inimigos ou o player morre

### Classes de Heróis

#### ⚔️ Knight (Guerreiro)
- **Estilo**: Corpo-a-corpo
- **HP**: Alto
- **Dano**: Alto em curta distância
- **Alcance**: 1 tile

#### 🏹 Paladin (Arqueiro)
- **Estilo**: À distância
- **HP**: Médio
- **Dano**: Médio/Alto
- **Alcance**: 5+ tiles

### Parâmetros Técnicos

- **Mapa**: 15x11 tiles (480x352px)
- **Tile Size**: 32x32 pixels
- **Tick Rate**: 20 TPS (50ms por tick)
- **Zoom**: Responsivo com var(--zoomFactor)
- **WebSocket Port**: 8080

## 📁 Estrutura do Projeto

```
auto-battler/
├── web/                          # Frontend Next.js
│   ├── app/
│   │   ├── page.tsx              # Página principal do jogo
│   │   ├── editor/
│   │   │   └── page.tsx          # Editor de mapas visual
│   │   ├── layout.tsx            # Layout root com fontes
│   │   └── globals.css           # Estilos globais + sprites CSS
│   ├── public/
│   │   ├── assets/               # 2830+ sprites PNG
│   │   │   ├── ITEM/            # 2615 items
│   │   │   ├── OUTFIT/          # 83 outfits
│   │   │   └── EFFECT/          # 99 efeitos
│   │   └── fonts/               # Fontes Tibia
│   │       ├── tibia-outlined-fill.ttf
│   │       └── tibia-outlined.ttf
│   └── package.json
│
├── server/                       # Backend Node.js
│   ├── src/
│   │   ├── index.ts             # WebSocket server
│   │   ├── GameEngine.ts        # Loop principal do jogo
│   │   ├── Entity.ts            # Sistema de entidades
│   │   └── constants.ts         # Configurações do jogo
│   └── package.json
│
├── shared/                       # Tipos compartilhados
│   ├── src/
│   │   ├── types.ts             # Interfaces TypeScript
│   │   └── messages.ts          # Protocolo WebSocket
│   └── package.json
│
├── package.json                  # Scripts root
└── README.md                     # Esta documentação
```

## 🛠️ Tecnologias

### Frontend
- **Next.js 14.2.35** - Framework React
- **TypeScript** - Type safety
- **CSS Modules** - Estilos componentizados
- **Canvas 2D API** - Renderização de sprites
- **WebSocket API** - Comunicação real-time

### Backend
- **Node.js** - Runtime JavaScript
- **ws** - Biblioteca WebSocket
- **TypeScript** - Type safety
- **Game Loop** - Tick-based engine

### Ferramentas
- **npm workspaces** - Monorepo management
- **ESLint** - Linting
- **Git** - Controle de versão

## 📝 Scripts Disponíveis

### Root (monorepo)
```bash
npm run install:all      # Instala todas as dependências
npm run dev              # Inicia backend + frontend
npm run dev:server       # Inicia apenas backend
npm run dev:web          # Inicia apenas frontend
```

### Web (frontend)
```bash
cd web
npm run dev              # Next.js dev server (localhost:3000)
npm run build            # Build de produção
npm run start            # Servidor de produção
```

### Server (backend)
```bash
cd server
npm run dev              # WebSocket server (localhost:8080)
npm run build            # Compila TypeScript
npm run start            # Servidor compilado
```

## 🎨 Sistema de Sprites

O projeto usa **2830+ sprites** autênticos do Tibia:

- **2615 Items** - Objetos, decorações, terrenos
- **83 Outfits** - Personagens jogáveis
- **99 Effects** - Efeitos visuais e animações

### Como funcionam os sprites

1. **CSS System**: Cada sprite é uma classe CSS
2. **Crop Control**: Sistema 4x4 para posicionamento preciso
3. **Fallback**: Sprites faltando mostram número do ID
4. **Lazy Loading**: Sprites carregam sob demanda

### Adicionando novos sprites

1. Coloque o PNG em `web/public/assets/ITEM/` (ou OUTFIT/EFFECT)
2. Nomeie como `{id}.png` (ex: `123.png`)
3. Adicione à categoria apropriada em `SPRITE_CATEGORIES`
4. O sprite estará disponível no editor automaticamente

## 🔧 Troubleshooting

### Servidor não inicia
```bash
# Verifique se algum processo Node está rodando
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force

# Reinicie os servidores
npm run dev
```

### WebSocket não conecta
1. Verifique se o backend está rodando na porta 8080
2. Confirme que não há firewall bloqueando
3. Teste: http://localhost:8080

### Sprites não aparecem
1. Verifique se as pastas `web/public/assets/` existem
2. Confirme que os arquivos PNG estão nomeados corretamente
3. Verifique o console do navegador para erros 404

### Mapa não carrega
1. Limpe o localStorage: `localStorage.clear()` no console
2. Clique em "🔄 Reset" no jogo
3. Recrie o mapa no editor

## 🚀 Deploy

### Frontend (Vercel)
```bash
cd web
vercel deploy
```

### Backend (Railway/Render)
```bash
cd server
# Configure as variáveis de ambiente:
# PORT=8080
# NODE_ENV=production
```

## 📄 Licença

Este é um projeto educacional. Assets do Tibia são propriedade da CipSoft GmbH.

## 👤 Autor

**Leozinrj**
- GitHub: [@Leozinrj](https://github.com/Leozinrj)

## 🙏 Créditos

- **Tibia** - CipSoft GmbH (sprites e assets originais)
- **Bestiary Arena** - Referência de implementação

---

⭐ **Gostou do projeto? Deixe uma estrela no GitHub!**
