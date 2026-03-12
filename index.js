const whatsappNumber = "992400001342";
const instagramUsername = "bsboxtj";

const products = [
  {
    id: 1,
    category: "machines",
    title: "Фрезерный аппарат промышленный",
    price: "$1200",
    oldPrice: "$1400",
    meta: "Мин. заказ: 1 шт • Под заказ",
    images: [
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581092918484-8313b2a6d74d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581092334423-fb6b8d8d60e1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
    ],
    specs: [
      "Тип: фрезерный аппарат",
      "Назначение: производство / цех",
      "Питание: зависит от модели",
      "Комплектация: по запросу",
      "Доставка: под заказ"
    ]
  },
  {
    id: 2,
    category: "motorcycles",
    title: "Мотоцикл дорожный NB300",
    price: "$2350",
    oldPrice: "$2520",
    meta: "Мин. заказ: 1 шт • New Arrival",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517846693594-1567da72af75?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80"
    ],
    specs: [
      "Тип: дорожный мотоцикл",
      "Охлаждение: зависит от модели",
      "Назначение: город / трасса",
      "Состояние: новый",
      "Доставка: 20–25 дней"
    ]
  },
  {
    id: 3,
    category: "doors",
    title: "Металлическая входная дверь",
    price: "$180",
    oldPrice: "$220",
    meta: "Мин. заказ: 5 шт • Опт / Розница",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
    ],
    specs: [
      "Тип: металлическая дверь",
      "Назначение: дом / квартира / офис",
      "Размер: по модели",
      "Цвет: по выбору",
      "Поставка: опт и розница"
    ]
  },
  {
    id: 4,
    category: "icecream",
    title: "Фризер для мягкого мороженого",
    price: "$950",
    oldPrice: "$1100",
    meta: "Мин. заказ: 1 шт • Под заказ",
    images: [
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514849302-984523450cf4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80"
    ],
    specs: [
      "Тип: аппарат для мороженого",
      "Назначение: кафе / торговая точка",
      "Материал: нержавеющая сталь",
      "Производительность: зависит от модели",
      "Поставка: под заказ"
    ]
  }
];
const homeScreen = document.getElementById("homeScreen");
const productScreen = document.getElementById("productScreen");
const productGrid = document.getElementById("productGrid");

const detailMainImage = document.getElementById("detailMainImage");
const detailThumbs = document.getElementById("detailThumbs");
const detailTitle = document.getElementById("detailTitle");
const detailPrice = document.getElementById("detailPrice");
const detailOldPrice = document.getElementById("detailOldPrice");
const detailMeta = document.getElementById("detailMeta");
const detailSpecs = document.getElementById("detailSpecs");

const backBtn = document.getElementById("backBtn");

const loginModal = document.getElementById("loginModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const closeLoginBtn = document.getElementById("closeLoginBtn");

const orderModal = document.getElementById("orderModal");
const openOrderOptionsBtn = document.getElementById("openOrderOptionsBtn");
const closeOrderBtn = document.getElementById("closeOrderBtn");
const whatsappLink = document.getElementById("whatsappLink");
const instagramLink = document.getElementById("instagramLink");

let selectedProduct = null;

function renderProducts(category = "all") {
  productGrid.innerHTML = "";

  const filteredProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image-wrap">
        <img class="product-image" src="${product.images[0]}" alt="${product.title}">
      </div>

      <div class="product-content">
        <div class="product-title">${product.title}</div>
        <div class="product-price">${product.price}</div>
        <div class="product-meta">${product.meta}</div>

        <div class="card-buttons">
          <button class="view-btn" data-id="${product.id}">Открыть товар</button>
          <button class="buy-btn" data-buy-id="${product.id}">Заказать</button>
        </div>
      </div>
    `;

    productGrid.appendChild(card);
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      openProduct(id);
    });
  });

  document.querySelectorAll(".buy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.buyId);
      const product = products.find((p) => p.id === id);
      if (!product) return;

      selectedProduct = product;
      setOrderLinks(product);
      openOrderModal();
    });
  });
}

function openProduct(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  selectedProduct = product;

  detailTitle.textContent = product.title;
  detailPrice.textContent = product.price;
  detailOldPrice.textContent = product.oldPrice;
  detailMeta.textContent = product.meta;
  detailMainImage.src = product.images[0];
  detailMainImage.alt = product.title;

  detailSpecs.innerHTML = "";
  product.specs.forEach((spec) => {
    const li = document.createElement("li");
    li.textContent = spec;
    detailSpecs.appendChild(li);
  });

  detailThumbs.innerHTML = "";
  product.images.forEach((image, index) => {
    const thumbBtn = document.createElement("button");
    thumbBtn.className = "thumb";
    if (index === 0) thumbBtn.classList.add("active");

    thumbBtn.innerHTML = `<img src="${image}" alt="${product.title}">`;

    thumbBtn.addEventListener("click", () => {
      detailMainImage.src = image;

      document.querySelectorAll(".thumb").forEach((thumb) => {
        thumb.classList.remove("active");
      });

      thumbBtn.classList.add("active");
    });

    detailThumbs.appendChild(thumbBtn);
  });

  setOrderLinks(product);

  homeScreen.classList.remove("active");
  productScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setOrderLinks(product) {
  const message = `Здравствуйте, хочу заказать: ${product.title}. Цена: ${product.price}`;
  const encodedMessage = encodeURIComponent(message);

  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  instagramLink.href = `https://ig.me/m/${instagramUsername}?text=${encodedMessage}`;
}

function openOrderModal() {
  orderModal.classList.remove("hidden");
}

function closeOrderModal() {
  orderModal.classList.add("hidden");
}

function openLoginModal() {
  loginModal.classList.remove("hidden");
}

function closeLoginModal() {
  loginModal.classList.add("hidden");
}

backBtn.addEventListener("click", () => {
  productScreen.classList.remove("active");
  homeScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

openLoginBtn.addEventListener("click", openLoginModal);
closeLoginBtn.addEventListener("click", closeLoginModal);

openOrderOptionsBtn.addEventListener("click", () => {
  if (!selectedProduct) return;
  setOrderLinks(selectedProduct);
  openOrderModal();
});

closeOrderBtn.addEventListener("click", closeOrderModal);

loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) closeLoginModal();
});

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

renderProducts();

const categoryButtons = document.querySelectorAll(".category-card[data-category]");
const otherRequestBtn = document.getElementById("otherRequestBtn");
const otherRequestScreen = document.getElementById("otherRequestScreen");
const backFromOtherBtn = document.getElementById("backFromOtherBtn");
const agreeCheckbox = document.getElementById("agreeCheckbox");
const otherWhatsAppBtn = document.getElementById("otherWhatsAppBtn");

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    categoryButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    if (category) {
      productScreen.classList.remove("active");
      otherRequestScreen.classList.remove("active");
      homeScreen.classList.add("active");
      renderProducts(category);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});

otherRequestBtn.addEventListener("click", () => {
  homeScreen.classList.remove("active");
  productScreen.classList.remove("active");
  otherRequestScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

backFromOtherBtn.addEventListener("click", () => {
  otherRequestScreen.classList.remove("active");
  homeScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

agreeCheckbox.addEventListener("change", () => {
  if (agreeCheckbox.checked) {
    otherWhatsAppBtn.disabled = false;
    otherWhatsAppBtn.classList.remove("disabled-btn");
  } else {
    otherWhatsAppBtn.disabled = true;
    otherWhatsAppBtn.classList.add("disabled-btn");
  }
});

otherWhatsAppBtn.addEventListener("click", () => {
  const text = encodeURIComponent(
    "Здравствуйте, я принимаю все условия и хочу заказать другой товар, которого нет в каталоге. Нужна консультация по процессу, залогу и оптовому заказу."
  );
  window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
});
renderProducts();

const firstCategory = document.querySelector('.category-card[data-category="all"]');
if (firstCategory) {
  firstCategory.classList.add("active");
}
renderProducts("all");


