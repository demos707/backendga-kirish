document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) AOS.init({ duration: 750, once: true, offset: 70 });

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  const homeGrid = document.getElementById("home-products");
  if (homeGrid) loadHomeProducts(homeGrid);
});

const API_URL = "https://dummyjson.com/products?limit=8";

async function loadHomeProducts(container) {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("API javob bermadi");
    const data = await response.json();
    container.innerHTML = data.products.slice(0, 4).map(createProductCard).join("");
    if (window.AOS) AOS.refresh();
  } catch (error) {
    container.innerHTML = '<p class="empty-state">Mahsulotlarni yuklab bo‘lmadi. Internet aloqasini tekshiring.</p>';
    console.error("Home products:", error);
  }
}

function createProductCard(product) {
  const image = product.thumbnail || (product.images && product.images[0]) || "";
  const title = escapeHTML(product.title || "Mahsulot");
  const category = escapeHTML(product.category || "Texnika");
  const price = Number(product.price || 0).toFixed(2);
  const rating = Number(product.rating || 0).toFixed(1);
  return `<article class="product-card" data-aos="fade-up">
    <div class="product-image"><img src="${escapeAttribute(image)}" alt="${title}" loading="lazy"></div>
    <div class="product-content"><span class="product-category">${category}</span><h3>${title}</h3>
    <div class="product-bottom"><span class="product-price">$${price}</span><span class="product-rating">★ ${rating}</span></div>
    <a class="product-button" href="pages/products.html">Batafsil ko‘rish ↗</a></div>
  </article>`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function escapeAttribute(value) { return escapeHTML(value); }
