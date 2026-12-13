/** carrega a API do itch.io uma vez e anexa o botao de compra ao RogueNave (como scripts/itch.js) */
export function initItchBuyButton() {
  const script = document.createElement("script");
  script.src = "https://static.itch.io/api.js";
  script.async = true;
  script.onload = () => {
    const el = document.getElementById("rogue-nave-itch");
    if (el && window.Itch) window.Itch.attachBuyButton(el, { user: "mathkkj", game: "roguenave" });
  };
  document.body.appendChild(script);
}
