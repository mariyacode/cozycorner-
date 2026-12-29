/* ---------- Pictures (drawn in SVG, so they work offline) ---------- */
function picture(background, shapes) {
  return `<svg class="picture" viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" fill="${background}"/>${shapes}</svg>`;
}

/* ---------- Menu data ---------- */
const MENU = [
  { id: "chai", name: "Masala Chai", price: 15, country: "India",
    image: picture("#fdebd3",
      `<path d="M18 26h26l-3 26H21z" fill="#c97b3d"/>
       <rect x="17" y="23" width="28" height="5" rx="2" fill="#f4d9b0"/>
       <path d="M26 20q-5-5 0-11M36 20q-5-5 0-11" stroke="#9a7b66" stroke-width="2" fill="none"/>`) },
  { id: "coffee", name: "Cold Coffee", price: 50, country: "Greece (frappé style)",
    image: picture("#e3eefa",
      `<path d="M19 18h26l-4 38H23z" fill="#9b6b4a"/>
       <path d="M20 18h24l-1 9H21z" fill="#f3e3cc"/>
       <path d="M36 30L44 6" stroke="#d1495b" stroke-width="3"/>
       <rect x="25" y="33" width="8" height="8" fill="#fff" opacity=".5"/>`) },
  { id: "sandwich", name: "Veg Sandwich", price: 60, country: "England",
    image: picture("#e8f5df",
      `<path d="M8 22L56 22 32 8z" fill="#e9b96e"/>
       <rect x="8" y="23" width="48" height="6" rx="3" fill="#5fa34a"/>
       <rect x="10" y="29" width="44" height="6" fill="#d94f3d"/>
       <rect x="9" y="35" width="46" height="5" fill="#f4d35e"/>
       <rect x="8" y="40" width="48" height="12" rx="4" fill="#e9b96e"/>`) },
  { id: "brownie", name: "Brownie", price: 45, country: "United States",
    image: picture("#f9e4e8",
      `<ellipse cx="32" cy="50" rx="27" ry="7" fill="#fff"/>
       <path d="M14 30l18-8 18 8v16l-18 7-18-7z" fill="#5a3320"/>
       <path d="M14 30l18-8 18 8-18 7z" fill="#7b4a2d"/>
       <circle cx="26" cy="29" r="2" fill="#e8c39e"/><circle cx="38" cy="31" r="2" fill="#e8c39e"/>`) },
  { id: "soda", name: "Lemon Soda", price: 30, country: "India (nimbu soda)",
    image: picture("#fbf6cf",
      `<path d="M20 16h24l-3 40H23z" fill="#fff6a8" stroke="#b9a93a" stroke-width="2"/>
       <circle cx="43" cy="17" r="10" fill="#f6d32d" stroke="#fff" stroke-width="2"/>
       <path d="M43 9v16M35 17h16" stroke="#fff"/>
       <circle cx="28" cy="42" r="2" fill="#fff"/><circle cx="34" cy="32" r="2" fill="#fff"/>`) }
];

/* Cart: item id -> quantity */
const cart = new Map();
let billNumber = "";   // kept until the order changes, so a reprint matches

const byId = (id) => document.getElementById(id);
const money = (amount) => "₹" + amount.toFixed(2);
const findItem = (id) => MENU.find((item) => item.id === id);

/* ---------- Calculations (prices are whole rupees, so sums are exact) ---------- */
function getTotals() {
  let count = 0;
  let subtotal = 0;
  cart.forEach((qty, id) => {
    count += qty;
    subtotal += findItem(id).price * qty;
  });
  // No tax or discount, so the grand total equals the subtotal
  return { count, subtotal, grandTotal: subtotal };
}

/* ---------- Screen rendering ---------- */
function renderMenu() {
  byId("menu-list").innerHTML = MENU.map((item) => `
    <li class="menu-item">
      ${item.image}
      <div class="info">
        <p class="name">${item.name}</p>
        <p class="country">${item.country}</p>
        <p class="price">₹${item.price}</p>
      </div>
      <button type="button" class="add-button" data-action="add" data-id="${item.id}"
              aria-label="Add ${item.name}">Add</button>
    </li>`).join("");
}

function renderCart() {
  byId("cart-list").innerHTML = [...cart].map(([id, qty]) => {
    const item = findItem(id);
    return `
      <li class="cart-item">
        <div class="info">
          <p class="name">${item.name}</p>
          <p class="country">${money(item.price)} each</p>
        </div>
        <div class="quantity">
          <button type="button" class="qty-button" data-action="decrease" data-id="${id}"
                  aria-label="Decrease ${item.name}">−</button>
          <span>${qty}</span>
          <button type="button" class="qty-button" data-action="add" data-id="${id}"
                  aria-label="Increase ${item.name}">+</button>
        </div>
        <span class="line-total">${money(item.price * qty)}</span>
        <button type="button" class="remove-button" data-action="remove" data-id="${id}"
                aria-label="Remove ${item.name}">Remove</button>
      </li>`;
  }).join("");

  const { count, subtotal, grandTotal } = getTotals();
  byId("item-count").textContent = count + (count === 1 ? " item" : " items");
  byId("subtotal").textContent = money(subtotal);
  byId("grand-total").textContent = money(grandTotal);
  byId("empty-message").hidden = count > 0;
  byId("print-button").disabled = count === 0;
}

/* ---------- Cart actions ---------- */
function updateCart(action, id) {
  const qty = cart.get(id) || 0;
  if (action === "add") cart.set(id, qty + 1);
  if (action === "decrease") qty > 1 ? cart.set(id, qty - 1) : cart.delete(id);
  if (action === "remove") cart.delete(id);
  billNumber = "";
  renderCart();
}

/* ---------- Receipt and printing ---------- */
function createBillNumber(date) {
  const pad = (n) => String(n).padStart(2, "0");
  const day = date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate());
  const time = pad(date.getHours()) + pad(date.getMinutes()) + pad(date.getSeconds());
  return `CC-${day}-${time}`;
}

function buildReceipt() {
  const now = new Date();
  if (!billNumber) billNumber = createBillNumber(now);

  byId("bill-number").textContent = billNumber;
  byId("bill-date").textContent = now.toLocaleString("en-IN");
  byId("receipt-items").innerHTML = [...cart].map(([id, qty]) => {
    const item = findItem(id);
    return `<tr><td>${item.name}</td><td>${qty}</td>
      <td>${money(item.price)}</td><td>${money(item.price * qty)}</td></tr>`;
  }).join("");

  const { subtotal, grandTotal } = getTotals();
  byId("receipt-subtotal").textContent = money(subtotal);
  byId("receipt-total").textContent = money(grandTotal);
}

/* ---------- Events ---------- */
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button) updateCart(button.dataset.action, button.dataset.id);
});

byId("print-button").addEventListener("click", () => {
  buildReceipt();
  window.print();
});

// Also fill the receipt if the user prints with Ctrl+P
window.addEventListener("beforeprint", buildReceipt);

renderMenu();
renderCart();
