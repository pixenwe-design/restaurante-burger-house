const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");

  currentSlide = index;
}

if (slides.length && dots.length) {
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  setInterval(() => {
    let nextSlide = currentSlide + 1;
    if (nextSlide >= slides.length) nextSlide = 0;
    showSlide(nextSlide);
  }, 4500);
}

/* GALERÍA */
const galleryTrack = document.getElementById("galleryTrack");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

function moveGallery(direction) {
  if (!galleryTrack) return;

  const firstPhoto = galleryTrack.querySelector("img");
  const gap = 18;
  const photoWidth = firstPhoto ? firstPhoto.offsetWidth + gap : 280;

  galleryTrack.scrollBy({
    left: direction * photoWidth,
    behavior: "smooth"
  });
}

if (galleryPrev && galleryNext) {
  galleryPrev.addEventListener("click", () => moveGallery(-1));
  galleryNext.addEventListener("click", () => moveGallery(1));

  setInterval(() => {
    const maxScroll = galleryTrack.scrollWidth - galleryTrack.clientWidth;

    if (galleryTrack.scrollLeft >= maxScroll - 5) {
      galleryTrack.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      moveGallery(1);
    }
  }, 3000);
}

/* MENÚ DEL INICIO */
const homeMenuData = {
  hamburguesas: [
    ["Clásica", "Carne, lechuga, tomate, cebolla, queso y salsa.", "Gs. 25.000", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"],
    ["Cheddar Bacon", "Carne, cheddar, bacon, cebolla crispy y salsa BBQ.", "Gs. 32.000", "https://images.unsplash.com/photo-1550547660-d9450f859349?w=700"],
    ["BBQ House", "Carne, queso, cebolla crispy, bacon y salsa BBQ.", "Gs. 34.000", "https://images.unsplash.com/photo-1550317138-10000687a72b?w=700"],
    ["Picante 🌶️", "Carne, jalapeños, queso, cebolla y spicy mayo.", "Gs. 28.000", "https://images.unsplash.com/photo-1549611016-3a70d82b5040?w=700"]
  ],

  papas: [
    ["Papas Cheddar", "Papas fritas con cheddar cremoso y bacon crocante.", "Gs. 22.000", "img/menu/papas-cheddar.png"],
    ["Papas House", "Papas fritas especiales con salsa de la casa.", "Gs. 20.000", "img/menu/papas-house.png"],
    ["Papas Bacon", "Papas fritas con bacon crocante y salsa especial.", "Gs. 24.000", "img/menu/papas-bacon.png"]
  ],

  bebidas: [
    ["Sprite", "Bebida fría 500 ml.", "Gs. 8.000", "img/menu/sprite.jpg"],
    ["Fanta Naranja", "Bebida fría 500 ml.", "Gs. 8.000", "img/menu/fanta-naranja.png"],
    ["Agua Mineral", "Agua mineral sin gas.", "Gs. 6.000", "img/menu/agua-mineral.png"]
  ],

  combos: [
    ["Combo Clásico", "Hamburguesa clásica, papas fritas y bebida.", "Gs. 38.000", "img/menu/combo-clasico.png"],
    ["Combo Cheddar", "Cheddar Bacon, papas fritas y bebida.", "Gs. 42.000", "img/menu/combo-cheddar.png"],
    ["Combo House", "BBQ House, papas fritas y bebida.", "Gs. 45.000", "img/menu/combo-house.png"],
    ["Combo Familiar", "Combo grande ideal para compartir.", "Gs. 85.000", "img/menu/combo-familiar.png"]
  ]
};

const homeCards = document.getElementById("homeMenuCards");
const categoryButtons = document.querySelectorAll(".categories button");

function renderHomeMenu(category) {
  if (!homeCards) return;

  homeCards.innerHTML = homeMenuData[category].map(product => `
    <div class="card">
      <img src="${product[3]}" alt="${product[0]}">
      <h3>${product[0]}</h3>
      <p>${product[1]}</p>
      <strong>${product[2]}</strong>
      
    </div>
  `).join("");
}

if (homeCards && categoryButtons.length) {
  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      categoryButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      renderHomeMenu(button.dataset.category);
    });
  });

  renderHomeMenu("hamburguesas");
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartToggle = document.getElementById("cartToggle");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const sendOrder = document.getElementById("sendOrder");

function openCart() {
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}

function closeCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

if (cartToggle) cartToggle.addEventListener("click", openCart);
if (cartClose) cartClose.addEventListener("click", closeCart);
if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

document.querySelectorAll(".menu-product").forEach(product => {
  const btn = product.querySelector("a");
  const name = product.querySelector("h3").innerText;
  const priceText = product.querySelector("strong").innerText;
  const price = Number(priceText.replace("Gs.", "").replaceAll(".", "").trim());
  const image = product.querySelector("img").src;

  btn.addEventListener("click", e => {
    e.preventDefault();

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, image, qty: 1 });
    }

    renderCart();
    openCart();
  });
});

function renderCart() {
  if (!cartItems) return;

  // Guarda el carrito en el navegador
  localStorage.setItem("cart", JSON.stringify(cart));

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart-empty">Tu carrito está vacío.</p>`;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>Gs. ${item.price.toLocaleString("es-PY")}</p>

          <div class="qty-controls">
            <button onclick="changeQty(${index}, -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
          </div>
        </div>

        <button class="remove-item" onclick="removeItem(${index})">🗑</button>
      </div>
    `;
  });

  cartTotal.innerText = "Gs. " + total.toLocaleString("es-PY");
  cartCount.innerText = count;

  const message = cart.map(item =>
    `${item.qty}x ${item.name} - Gs. ${(item.price * item.qty).toLocaleString("es-PY")}`
  ).join("%0A");

  sendOrder.href = `https://wa.me/595985993848?text=Hola,%20quiero%20hacer%20este%20pedido:%0A${message}%0A%0ATotal:%20Gs.%20${total.toLocaleString("es-PY")}`;
}

function changeQty(index, amount) {
  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

renderCart();
