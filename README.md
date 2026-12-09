# Kitplan · Landing page

Landing page institucional da **Kitplan**, indústria moveleira de Paiçandu (PR) que entrega materiais em MDF cortados sob medida, organizados e embalados para marceneiros, marcenarias, lojas de planejados e empresas moveleiras de Maringá e região.

> Você projeta. A Kitplan prepara. Você monta.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (antigo Framer Motion) para as animações
- [Lenis](https://lenis.darkroom.engineering) para a rolagem suave
- Ícones: [lucide-react](https://lucide.dev)
- Fontes: Archivo (títulos) e Figtree (textos), substitutas gratuitas da Cairoli e da Mr Eaves do manual da marca

## Como rodar

```bash
npm install
npm run dev       # ambiente de desenvolvimento (http://localhost:5173)
npm run build     # gera a versão final em /dist
npm run preview   # serve a versão final localmente
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| **Número do WhatsApp**, Instagram, **endereço do mapa** | `src/lib/config.ts` |
| Mensagem padrão enviada pelo WhatsApp | `src/lib/config.ts` (`DEFAULT_MESSAGE`) |
| Ordem das seções | `src/App.tsx` |
| Textos de cada seção | `src/components/*.tsx` |
| Cores e fontes da marca | `src/index.css` (`@theme`) |
| Fotos e vídeos | `public/images/` (`.webp`) e `public/videos/` (`.mp4`) |
| Logos e favicon | `public/brand/` e `public/favicon.svg` |

Para o mapa apontar o local exato, troque `mapsQuery` em `src/lib/config.ts` pelo endereço completo (ex.: `Rua Exemplo, 123 - Paiçandu - PR`).

O número do WhatsApp vai no formato internacional, só com números: `55` + DDD + número (ex.: `5544999999999`).

## Seções

1. Topo com fotos da fábrica trocando sozinhas, com foco nas máquinas
2. A Kitplan: a Kitplan como extensão da capacidade produtiva do marceneiro
3. Diferenciais: 6 possibilidades (plano de corte, móveis orgânicos, portas provençais, puxadores cava, usinagens especiais e trabalhos complexos); cada card abre uma janela com botão de WhatsApp
4. Soluções: os serviços trocam sozinhos, com foto de cada um
5. Como funciona, em 5 etapas
6. Estrutura: duas faixas de fotos da fábrica passando sozinhas (clique para ampliar)
7. Ambientes: vídeos curtos que tocam sozinhos, sem som
8. Benefícios da parceria
9. Para quem é: abas por perfil, que também trocam sozinhas
10. Perguntas frequentes
11. Formulário de orçamento, que monta a mensagem e abre o WhatsApp
12. Mapa do Google Maps com botão "Como chegar"
13. Rodapé e botão flutuante do WhatsApp

## Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. A Vercel detecta o Vite sozinha: build `npm run build`, pasta de saída `dist`.
3. Clique em **Deploy**. O `vercel.json` já configura o cache das imagens.
