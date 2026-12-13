# notas pra mim mesmo

lembretes de como eu adiciono as coisas nesse portfolio, pq eu sempre
esqueco onde fica cada parada

## onde fica o que

- projeto e categoria: `packages/shared/src/projects.ts`
- contato, habilidade e icone orbital: `packages/shared/src/profile.ts`
- arquivo de projeto (img, video, galeria): `apps/web/public/assets/projetos/<slug>/`
- texto fixo de uma secao (sobre etc): `apps/web/src/components/<NomeDaSecao>.tsx`
- css do site: `apps/web/src/styles/`

site, api e mobile leem tudo do shared, entao projeto novo cadastrado
la aparece nos 3 lugares sozinho

## adicionar um projeto

1. criar a pasta `apps/web/public/assets/projetos/<slug>/` e jogar a
   capa, as fotos da galeria e o video de preview la dentro
2. abrir `packages/shared/src/projects.ts`, copiar um projeto q ja
   existe (ou o modelo comentado no topo do array) e trocar os valores:

```ts
{
  id: "meu-site",                 // unico, sem espaco nem acento. e a chave das estatisticas
  category: "games",              // categoria dele (ver embaixo)
  title: "Meu Site",
  summary: { pt: "texto curto do card", en: "short card text" },
  description: { pt: "texto longo do detalhe", en: "long detail text" },
  cover: "assets/projetos/meu-site/capa.png",
  // previewVideo: "assets/projetos/meu-site/preview.mp4", // opcional, toca no hover do card
  links: [
    { kind: "github", url: "https://github.com/mathkkj/meu-site", label: { pt: "Ver no GitHub", en: "View on GitHub" } },
    // { kind: "itch", url: "https://mathkkj.itch.io/meu-jogo", label: { pt: "Jogar no itch.io", en: "Play on itch.io" } },
  ],
  tags: [sameText("React"), { pt: "Site", en: "Website" }],
  gallery: [
    { type: "image", src: "assets/projetos/meu-site/foto-01.png", alt: "foto 1", caption: { pt: "legenda", en: "caption" } },
    // video na galeria: { type: "video", src: "...", alt: "...", caption: { pt: "...", en: "..." } }
  ],
  github: { owner: "mathkkj", repo: "meu-site" }, // ou null se nao tiver repo publico
},
```

lembretes importantes:

- nao precisa colocar numero (01, 02...). o numero sai sozinho da
  ordem do projeto dentro da categoria
- todo texto visivel e nos 2 idiomas: `{ pt: "...", en: "..." }`.
  se for igual nos dois, `sameText("...")`
- `github: { owner, repo }` liga os commits e o grafico. com `null`
  essas partes mostram um traco / somem
- a ordem no array e a ordem que aparece no site
- downloads do itch: se o projeto tiver pagina la, adicionar uma linha
  `"id-do-projeto": "url do itch"` no dicionario `projetos` do
  `.github/workflows/atualizar-downloads.yml`, senao os downloads
  ficam null e mostra traco

## adicionar uma categoria nova (sites, apps etc)

categoria = secao do portfolio. hoje so tem games

1. em `packages/shared/src/projects.ts` adicionar um item na lista
   `projectCategories`:

```ts
{
  id: "sites", // o mesmo id que vou usar no category dos projetos
  label: { pt: "PORTFÓLIO / 02", en: "PORTFÓLIO / 02" },
  title: { pt: "Sites e aplicacoes web", en: "Websites and web apps" },
  description: { pt: "...", en: "..." },
},
```

2. nos projetos dessa categoria usar `category: "sites"`

pronto, a secao aparece sozinha no site e no app, na ordem da lista.
a ancora da primeira secao continua sendo `#projetos` e as outras
ganham `#projetos-<id>` (ex: `#projetos-sites`)

obs: os rotulos `PORTFÓLIO / 01`, `SOBRE / 02` etc das outras secoes sao
fixos nos componentes. se eu colocar uma categoria nova no meio
preciso renumerar esses rotulos na mao depois

## mexer em contato, habilidade e icone

tudo em `packages/shared/src/profile.ts`:

- `contactLinks` = lista de contatos da secao de contato
- `skillGroups` = grupos de habilidades do sobre
- `orbitIcons` = icones que orbitam os personagens

e so adicionar ou remover item da lista que o componente renderiza
sozinho

## testar

```bash
npm run dev         # site (:5173) + api (:3333) juntos
npm run dev:web     # so o site
npm run typecheck   # confere os tipos de tudo
npm run build       # build completo
```

se der erro de tipo depois de editar o shared, rodar
`npm run build --workspace=@portifolio/shared` e tentar de novo,
pq o shared compila pra dist/ antes das outras apps usarem

## deploy

- github pages: o workflow roda no push pra main e publica
  `apps/web/dist`
- vercel: o `vercel.json` da raiz ja aponta pro build do app web
  (`npm run build:web` -> `apps/web/dist`), e so conectar o repo la
- caminho de imagem/video do catalogo (`assets/...` no shared) e
  relativo de proposito: o site prefixa a base (`./` no build, `/`
  no dev, via `apps/web/src/utils/assetUrl.ts`) entao funciona na
  raiz (vercel) e em subpasta (pages). nao colocar "/" no comeco
