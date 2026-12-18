const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1583537391468281948/xV7P1yXcRX-9tMZw2-L22psPg_2a66wGuLvEmKeSlmhVQzdzxv-2XNHlMFRUwT3DncAT";

const products = [
  { id: "p1", name: "Widget Pro", price: 49, status: "in_stock" },
  { id: "p2", name: "Widget Gen 2", price: 79, status: "preorder" }
];

const cart = [];
const catalogEl = document.getElementById("catalog");
const cartListEl = document.getElementById("cart-list");

function renderCatalog() {
  catalogEl.innerHTML = products.map(p => `
    <div class="card">
      <h3>${p.name}</h3>
      <p>$${p.price} — ${p.status === "preorder" ? "Pre-Order" : "In Stock"}</p>
      <button onclick="addToCart('${p.id}')">
        ${p.status === "preorder" ? "Add Pre-Order" : "Add to Cart"}
      </button>
    </div>
  `).join("");
}

window.addToCart = (id) => {
  const item = products.find(p => p.id === id);
  if (item) {
    cart.push(item);
    renderCart();
  }
};

function renderCart() {
  cartListEl.innerHTML = cart.map(i => `<li>${i.name} ($${i.price})</li>`).join("");
}

document.getElementById("order-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());
  const itemsText = cart.length ? cart.map(i => `${i.name} ($${i.price})`).join(", ") : "None selected";

  const message = {
    content: `🛒 **New ${data.orderType.toUpperCase()}**\n**Name:** ${data.customerName}\n**Email:** ${data.email}\n**Items:** ${itemsText}`
  };

  const res = await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message)
  });

  document.getElementById("order-status").textContent =
    res.ok ? `Submitted ${data.orderType}! We will contact you soon.` : "Submission failed.";
});

document.getElementById("fault-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd.entries());

  const message = {
    content: `⚠️ **New Fault Report**\n**Order/Serial:** ${data.orderId}\n**Product:** ${data.product}\n**Details:** ${data.details}`
  };

  const res = await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message)
  });

  document.getElementById("fault-status").textContent =
    res.ok ? "Fault report sent!" : "Could not send fault report.";
});

renderCatalog();
