document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const searchInput = document.getElementById("product-search");
  const categorySelect = document.getElementById("category-filter");
  const sortSelect = document.getElementById("sort-filter");
  const countLabel = document.getElementById("results-count");
  const loadMoreButton = document.getElementById("load-more");

  let allProducts = [];
  let visibleCount = 12;

  async function fetchProducts() {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=100");
      if (!response.ok) throw new Error("API javob bermadi");
      const data = await response.json();
      allProducts = data.products || [];
      populateCategories();
      renderProducts();
    } catch (error) {
      grid.innerHTML = '<p class="empty-state">Mahsulotlar yuklanmadi. Internet yoki API manzilini tekshiring.</p>';
      countLabel.textContent = "Ma’lumotlarni yuklashda xatolik yuz berdi.";
      console.error("Products API:", error);
    }
  }

  function populateCategories() {
    const categories = [...new Set(allProducts.map(item => item.category).filter(Boolean))].sort();
    categorySelect.innerHTML = '<option value="all">Barcha kategoriyalar</option>' +
      categories.map(category => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  }

  function getFilteredProducts() {
    const search = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const sort = sortSelect.value;
    let products = allProducts.filter(product => {
      const matchesSearch = `${product.title} ${product.description} ${product.brand || ""}`.toLowerCase().includes(search);
      return matchesSearch && (category === "all" || product.category === category);
    });

    if (sort === "low-high") products.sort((a, b) => a.price - b.price);
    if (sort === "high-low") products.sort((a, b) => b.price - a.price);
    if (sort === "rating") products.sort((a, b) => b.rating - a.rating);
    return products;
  }

  function renderProducts() {
    const products = getFilteredProducts();
    const visible = products.slice(0, visibleCount);
    countLabel.textContent = `${products.length} ta mahsulot topildi`;
    grid.innerHTML = visible.length ? visible.map(product => {
      const image = product.thumbnail || (product.images && product.images[0]) || "";
      const title = escapeHTML(product.title || "Mahsulot");
      const category = escapeHTML(product.category || "Texnika");
      return `<article class="product-card" data-aos="fade-up">
        <div class="product-image"><img src="${escapeAttribute(image)}" alt="${title}" loading="lazy"></div>
        <div class="product-content"><span class="product-category">${category}</span><h3>${title}</h3>
        <div class="product-bottom"><span class="product-price">$${Number(product.price || 0).toFixed(2)}</span><span class="product-rating">★ ${Number(product.rating || 0).toFixed(1)}</span></div>
        <a class="product-button" href="../index.html#featured">Mahsulot haqida ↗</a></div></article>`;
    }).join("") : '<p class="empty-state">Siz qidirgan mahsulot topilmadi.</p>';

    loadMoreButton.hidden = visibleCount >= products.length;
    if (window.AOS) AOS.refresh();
  }

  searchInput.addEventListener("input", () => { visibleCount = 12; renderProducts(); });
  categorySelect.addEventListener("change", () => { visibleCount = 12; renderProducts(); });
  sortSelect.addEventListener("change", renderProducts);
  loadMoreButton.addEventListener("click", () => { visibleCount += 12; renderProducts(); });
  fetchProducts();
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function escapeAttribute(value) { return escapeHTML(value); }
