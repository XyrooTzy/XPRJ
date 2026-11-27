const config = window.XYROO_CONFIG || {products:[]};
const grid = document.querySelector("#productGrid");
const safeUrl = value => {
  try { const u = new URL(value, window.location.href); return ["http:","https:"].includes(u.protocol) ? u.href : (value === "#" ? "#" : "#"); }
  catch { return value === "#" ? "#" : "#"; }
};
(config.products || []).forEach((item, index) => {
  const url = safeUrl(item.downloadUrl || "#");
  const shown = item.displayUrl || item.downloadUrl || "Link belum diatur";
  const card = document.createElement("article");
  card.className = "product-card glass";
  card.innerHTML = `
    <div class="product-top"><span class="product-number">0${index+1}</span><span class="product-category"></span></div>
    <div class="app-orb"><span>${(item.name || "X").trim().charAt(0).toUpperCase()}</span></div>
    <h3></h3><p class="product-description"></p>
    <div class="product-version"></div>
    <div class="link-preview"><span>DESTINATION LINK</span><a class="display-link" target="_blank" rel="noopener noreferrer"></a></div>
    <a class="button button-primary product-button" target="_blank" rel="noopener noreferrer">Open project <span>↗</span></a>`;
  card.querySelector(".product-category").textContent = item.category || "PROJECT";
  card.querySelector("h3").textContent = item.name || "Untitled Project";
  card.querySelector(".product-description").textContent = item.description || "";
  card.querySelector(".product-version").textContent = item.version || "";
  const link = card.querySelector(".display-link");
  link.textContent = shown;
  link.href = url;
  const button = card.querySelector(".product-button");
  button.href = url;
  if (url === "#") {
    button.addEventListener("click", e => { e.preventDefault(); alert("Tautan proyek belum diatur. Edit file config.js."); });
    link.removeAttribute("target");
  }
  grid.appendChild(card);
});
document.querySelector("#year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false");
}));
