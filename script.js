// 6 Five-Star Signature Dishes with High-Resolution Crisp Food Photos
const dishes = [
  {
    id: 1,
    category: "SIGNATURE GRILL",
    name: "The Ember Burger",
    desc: "Char-grilled artisan patty seared over oak embers, molten aged cheddar, caramelized shallots, and smoked truffle aioli on a toasted brioche bun with rosemary fries.",
    price: 1450,
    time: "20 Mins",
    cal: "680 kcal",
    image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1000"
  },
  {
    id: 2,
    category: "WOOD-FIRED ARTISAN",
    name: "Truffle Burrata Pizza",
    desc: "72-hour fermented sourdough crust baked in a volcanic stone oven, topped with creamy Italian burrata, San Marzano tomatoes, wild arugula, and black truffle oil.",
    price: 1890,
    time: "18 Mins",
    cal: "740 kcal",
    image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=1000"
  },
  {
    id: 3,
    category: "ROYAL MAIN COURSE",
    name: "Saffron Lobster Pasta",
    desc: "Handcrafted tagliatelle tossed in Kashmiri saffron bisque, crowned with butter-poached Atlantic lobster, aged parmesan crisp, and fresh basil.",
    price: 2650,
    time: "25 Mins",
    cal: "610 kcal",
    image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1000"
  },
  {
    id: 4,
    category: "JAPANESE OMAKASE",
    name: "Golden Dragon Sushi",
    desc: "Chef's curated platter of seared salmon nigiri, tempura avocado uramaki, ikura pearls, and yuzu-miso glaze served with freshly grated wasabi.",
    price: 2200,
    time: "15 Mins",
    cal: "440 kcal",
    image: "https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=1000"
  },
  {
    id: 5,
    category: "FLAME-SEARED GRILL",
    name: "Herb Crusted Tenderloin",
    desc: "Prime center-cut tenderloin seared with Himalayan pink salt, rosemary-garlic jus, smoked potato mousseline, and glazed baby heirloom carrots.",
    price: 2950,
    time: "28 Mins",
    cal: "790 kcal",
    image: "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=1000"
  },
  {
    id: 6,
    category: "PATISSERIE FINALE",
    name: "24K Velvet Lava Tart",
    desc: "70% Belgian dark chocolate molten ganache tart garnished with edible 24-karat gold leaf, Madagascar vanilla bean gelato, and raspberry coulis.",
    price: 1150,
    time: "12 Mins",
    cal: "520 kcal",
    image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1000"
  }
];

const marbleTable = document.getElementById("marbleTable");
const dishesOrbit = document.getElementById("dishesOrbit");
const dotsIndicator = document.getElementById("dotsIndicator");
const tableViewport = document.getElementById("tableViewport");
const dishCard = document.getElementById("dishCard");

let activeIndex = 0;
let currentRotation = 0;
const stepAngle = 360 / dishes.length;
let cart = [];

// Create ambient golden embers
function createEmbers() {
  const container = document.getElementById("particles");
  for (let i = 0; i < 22; i++) {
    const ember = document.createElement("span");
    ember.className = "ember";
    ember.style.left = Math.random() * 100 + "%";
    ember.style.animationDuration = 6 + Math.random() * 8 + "s";
    ember.style.animationDelay = Math.random() * 6 + "s";
    container.appendChild(ember);
  }
}

// Render dishes around the round table
function initTable() {
  dishesOrbit.innerHTML = "";
  dotsIndicator.innerHTML = "";

  const radius = window.innerWidth <= 640 ? 128 : window.innerWidth <= 1240 ? 198 : 270;

  dishes.forEach((dish, index) => {
    const baseAngle = 90 + index * stepAngle;

    const node = document.createElement("div");
    node.className = "dish-node" + (index === 0 ? " active" : "");
    node.dataset.index = index;
    node.style.transform = `rotate(${baseAngle}deg) translate(${radius}px) rotate(${-baseAngle}deg)`;

    const upright = document.createElement("div");
    upright.className = "dish-upright";

    const img = document.createElement("img");
    img.src = dish.image;
    img.alt = dish.name;
    img.loading = "eager";

    upright.appendChild(img);
    node.appendChild(upright);
    dishesOrbit.appendChild(node);

    node.addEventListener("click", (e) => {
      e.stopPropagation();
      selectDish(index);
    });

    const dot = document.createElement("button");
    dot.className = "dot" + (index === 0 ? " active" : "");
    dot.ariaLabel = dish.name;
    dot.addEventListener("click", () => selectDish(index));
    dotsIndicator.appendChild(dot);
  });

  updateTableVisuals();
  updateDishCard(0);
}

function selectDish(index) {
  activeIndex = ((index % dishes.length) + dishes.length) % dishes.length;
  const targetAngle = -activeIndex * stepAngle;

  let diff = (targetAngle - currentRotation) % 360;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  currentRotation += diff;

  updateTableVisuals();
  updateDishCard(activeIndex);
}

function updateTableVisuals() {
  marbleTable.style.transform = `rotate(${currentRotation}deg)`;

  const nodes = document.querySelectorAll(".dish-node");
  const dots = document.querySelectorAll(".dot");

  nodes.forEach((node, idx) => {
    const upright = node.querySelector(".dish-upright");
    const isActive = idx === activeIndex;
    node.classList.toggle("active", isActive);

    const scale = isActive ? 1.24 : 0.96;
    upright.style.transform = `rotate(${-currentRotation}deg) rotateX(-36deg) scale(${scale})`;
  });

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === activeIndex);
  });
}

function updateDishCard(index) {
  const dish = dishes[index];
  dishCard.classList.add("switching");

  setTimeout(() => {
    document.getElementById("dishIndex").textContent = `0${index + 1} / 0${dishes.length}`;
    document.getElementById("dishCategory").textContent = dish.category;
    document.getElementById("dishName").textContent = dish.name;
    document.getElementById("dishDesc").textContent = dish.desc;
    document.getElementById("dishTime").textContent = `⏱ ${dish.time}`;
    document.getElementById("dishCal").textContent = `🔥 ${dish.cal}`;
    document.getElementById("dishPrice").textContent = `₹${dish.price.toLocaleString("en-IN")}`;
    dishCard.classList.remove("switching");
  }, 150);
}

// Mouse Drag to Spin Table
let isDragging = false;
let startX = 0;
let startRotation = 0;

tableViewport.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
  startRotation = currentRotation;
  marbleTable.classList.add("dragging");
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - startX;
  currentRotation = startRotation - deltaX * 0.45;
  marbleTable.style.transform = `rotate(${currentRotation}deg)`;

  document.querySelectorAll(".dish-upright").forEach((upright, idx) => {
    const isActive = idx === activeIndex;
    upright.style.transform = `rotate(${-currentRotation}deg) rotateX(-36deg) scale(${isActive ? 1.18 : 0.96})`;
  });
});

window.addEventListener("mouseup", () => {
  if (!isDragging) return;
  isDragging = false;
  marbleTable.classList.remove("dragging");

  const snappedIndex = Math.round(-currentRotation / stepAngle);
  selectDish(snappedIndex);
});

// Mouse Wheel Scroll to Spin Table
let wheelLock = false;
tableViewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  if (wheelLock) return;
  wheelLock = true;
  if (e.deltaY > 0 || e.deltaX > 0) {
    selectDish(activeIndex + 1);
  } else {
    selectDish(activeIndex - 1);
  }
  setTimeout(() => (wheelLock = false), 320);
}, { passive: false });

document.getElementById("prevDishBtn").addEventListener("click", () => selectDish(activeIndex - 1));
document.getElementById("nextDishBtn").addEventListener("click", () => selectDish(activeIndex + 1));

// Order Cart Functionality
document.getElementById("addToOrderBtn").addEventListener("click", () => {
  const dish = dishes[activeIndex];
  cart.push(dish);
  renderCart();
  showToast(`${dish.name} added to order`);
});

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">Aapki plate abhi khali hai. Table se koi dish select karein.</p>`;
    cartTotal.textContent = "₹0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart
    .map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>₹${item.price.toLocaleString("en-IN")}</span>
          </div>
          <button class="remove-item" onclick="removeFromCart(${idx})">Remove</button>
        </div>
      `;
    })
    .join("");

  cartTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
}

window.removeFromCart = function (idx) {
  cart.splice(idx, 1);
  renderCart();
};

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Pehle koi dish add karein!");
    return;
  }
  cart = [];
  renderCart();
  document.getElementById("cartDrawer").classList.remove("open");
  showToast("Royal Order Confirmed! Chef is preparing your meal.");
});

// Modals & Cart Drawer
document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.modal).classList.add("open");
  });
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".modal-backdrop").classList.remove("open");
  });
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
});

document.getElementById("openCartBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.add("open");
});

document.getElementById("closeCartBtn").addEventListener("click", () => {
  document.getElementById("cartDrawer").classList.remove("open");
});

document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("bookingSuccess").textContent =
    "✓ VIP Table Reservation Confirmed! Asif Patel (7498889295) se jald confirmation aayega.";
  e.target.reset();
});

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

window.addEventListener("resize", initTable);
createEmbers();
initTable();