// monta o caminho certo pros arquivos de apps/web/public a partir do
// caminho generico guardado no catalogo (ex: "assets/projetos/x/icon.png").
// no dev a base vem "/" e no build "./", entao o mesmo caminho funciona
// na raiz do site (vercel/local) e em subpasta (github pages /portifolio/).
// nao colocar "/" no comeco dos caminhos do catalogo compartilhado.
export function assetUrl(path: string): string {
  if (
    /^(https?:)?\/\//i.test(path) ||
    path.startsWith("data:") ||
    path.startsWith("/") ||
    path.startsWith("#")
  ) {
    return path;
  }
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\.\//, "")}`;
}
