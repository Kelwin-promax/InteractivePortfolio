# 3D Portfolio Game Design

Portfólio interativo em formato de galeria 3D, criado com React, Vite, TypeScript, Three.js e Tailwind CSS. A aplicação apresenta projetos como exposições dentro de um ambiente virtual navegável, com estética futurista, HUD sobreposto, interação por mouse/teclado e modal de detalhes para cada projeto.

Projeto original no Figma:
https://www.figma.com/design/lEMMTGU5l0Hl06XDvBQtRp/3D-Portfolio-Game-Design

## Funcionalidades

- Cena 3D renderizada com Three.js.
- Navegação em primeira pessoa com WASD ou setas direcionais.
- Controle de câmera com mouse usando Pointer Lock.
- Exposições interativas para projetos do portfólio.
- Detecção de hover e clique por raycasting.
- Modal com descrição, tecnologias, status, ano e papel no projeto.
- Interface HUD com estilo retrô/futurista.
- Estilização com Tailwind CSS v4.
- Animações de interface com Motion.

## Tecnologias

- React
- TypeScript
- Vite
- Three.js
- Tailwind CSS
- Motion
- Lucide React

## Requisitos

Antes de rodar o projeto, instale:

- Node.js 18 ou superior
- npm

## Como Rodar

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, abra o endereço exibido no terminal. Em geral, o Vite usa:

```text
http://localhost:5173
```

## Build de Produção

Para gerar a versão final do projeto:

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist`.

## Controles

- `W`, `A`, `S`, `D`: mover pela cena.
- `Setas direcionais`: mover pela cena.
- `Mouse`: olhar ao redor depois de entrar no modo Pointer Lock.
- `Clique`: entrar na experiência e interagir com projetos.

## Estrutura do Projeto

```text
src/
  app/
    App.tsx
    components/
      Scene3D.tsx
      PortfolioUI.tsx
  styles/
    fonts.css
    globals.css
    index.css
    tailwind.css
    theme.css
  main.tsx
```

## Principais Arquivos

`src/app/App.tsx` conecta a cena 3D com a interface do portfólio e controla qual projeto está em hover ou selecionado.

`src/app/components/Scene3D.tsx` contém a criação da cena, câmera, iluminação, paredes, partículas, objetos interativos e lógica de movimentação.

`src/app/components/PortfolioUI.tsx` contém a interface sobreposta, HUD, tooltip de hover e modal de detalhes dos projetos.

`src/styles/theme.css` define tokens visuais, tema base, tipografia e animações globais.

## Como Personalizar os Projetos

Os projetos exibidos na galeria ficam no array `projects`, dentro de:

```text
src/app/components/Scene3D.tsx
```

Cada projeto segue este formato:

```ts
{
  id: '1',
  title: 'E-Commerce Platform',
  description: 'Built a scalable marketplace with 50k+ daily active users',
  tags: ['React', 'Node.js', 'PostgreSQL'],
  position: [-8, 1.5, -5],
  color: '#ff006e'
}
```

Campos principais:

- `title`: nome do projeto.
- `description`: descrição curta exibida no modal.
- `tags`: tecnologias ou áreas relacionadas ao projeto.
- `position`: posição do objeto dentro da cena 3D.
- `color`: cor de destaque usada no cristal, bordas e textos.

## Observações de Desenvolvimento

- O projeto usa Tailwind CSS v4 via plugin do Vite.
- A experiência 3D depende de WebGL, então deve ser testada em navegadores modernos.
- O controle de câmera usa Pointer Lock, que normalmente exige interação direta do usuário com a página.
- As fontes são carregadas em `src/styles/fonts.css` usando Google Fonts.

## Licença

Este repositório foi gerado a partir de um bundle de design e código. Defina a licença conforme a finalidade do seu projeto antes de publicar ou distribuir.
