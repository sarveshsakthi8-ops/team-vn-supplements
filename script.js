AOS.init({
  duration:1000,
  once:true
});

// PRODUCTS

const products = [

  {
    id:1,
    name:"Whey Protein",
    price:2999,
    image:"images/whey.png"
  },

  {
    id:2,
    name:"Creatine",
    price:1499,
    image:"images/creatine.png"
  },

  {
    id:3,
    name:"Pre Workout",
    price:1999,
    image:"images/preworkout.png"
  },

  {
    id:4,
    name:"Mass Gainer",
    price:3499,
    image:"images/massgainer.png"
  },

 

  {
    id:6,
    name:"Multivitamin",
    price:799,
    image:"images/multivitamin.png"
  },

  {
    id:10,
    name:"Protein Bar",
    price:120,
    image:"images/proteinbar.png"
  },

  {
    id:11,
    name:"Casein Protein",
    price:3299,
    image:"images/casein.png"
  },

  {
    id:12,
    name:"Glutamine",
    price:1399,
    image:"images/glutamine.png"
  },

  {
    id:13,
    name:"Shaker Bottle",
    price:399,
    image:"images/shaker.png"
  },

  {
    id:14,
    name:"Omega 3",
    price:999,
    image:"images/omega3.png"
  },

];

// CART

let cart = JSON.parse(localStorage.getItem("teamvncart")) || [];

// SAVE CART

function saveCart(){

  localStorage.setItem(
    "teamvncart",
    JSON.stringify(cart)
  );

}

// UPDATE CART

function updateCartCount(){

  const cartBtn =
    document.getElementById("cart-btn");

  let total = 0;

  cart.forEach(item => {

    total += item.quantity;

  });

  cartBtn.innerHTML =
    `Cart (${total})`;

}

// ADD TO CART

function addToCart(productId){

  const product =
    products.find(p => p.id === productId);

  const existing =
    cart.find(item => item.id === productId);

  if(existing){

    existing.quantity++;

  }else{

    cart.push({
      ...product,
      quantity:1
    });

  }

  saveCart();

  updateCartCount();

  renderCartItems();

  showNotification(
    `${product.name} added to cart`
  );

}

// REMOVE

function removeFromCart(productId){

  cart =
    cart.filter(item => item.id !== productId);

  saveCart();

  updateCartCount();

  renderCartItems();

}

// CHANGE QUANTITY

function changeQuantity(productId,type){

  const item =
    cart.find(item => item.id === productId);

  if(type === "increase"){

    item.quantity++;

  }

  if(type === "decrease"){

    item.quantity--;

    if(item.quantity <= 0){

      removeFromCart(productId);

      return;
    }

  }

  saveCart();

  updateCartCount();

  renderCartItems();

}

// TOTAL

function getTotalPrice(){

  let total = 0;

  cart.forEach(item => {

    total += item.price * item.quantity;

  });

  return total;

}

// RENDER PRODUCTS

function renderProducts(productsArray = products){

  const container =
    document.getElementById("products-container");

  container.innerHTML = "";

  productsArray.forEach(product => {

    const card =
      document.createElement("div");

    card.className =
      "product-card bg-zinc-900 rounded-3xl overflow-hidden hover:scale-105 transition duration-300";

    card.innerHTML = `

      <img src="${product.image}"
           class="w-full h-72 object-cover">

      <div class="p-6">

        <h3 class="text-2xl font-semibold">
          ${product.name}
        </h3>

        <p class="text-gray-400 mt-2">
          Premium gym supplement.
        </p>

        <div class="flex justify-between items-center mt-6">

          <span class="text-orange-500 text-2xl font-bold">
            ₹${product.price}
          </span>

          <button onclick="addToCart(${product.id})"
                  class="bg-orange-500 px-5 py-2 rounded-full hover:bg-orange-600">

            Add

          </button>

        </div>

      </div>

    `;

    container.appendChild(card);

  });

}

// RENDER CART

function renderCartItems(){

  const cartItems =
    document.getElementById("cart-items");

  cartItems.innerHTML = "";

  if(cart.length === 0){

    cartItems.innerHTML = `
      <p class="text-center text-gray-400">
        Cart is empty
      </p>
    `;

    return;
  }

  cart.forEach(item => {

    const div =
      document.createElement("div");

    div.className =
      "bg-zinc-900 rounded-2xl p-4 mb-4";

    div.innerHTML = `

      <div class="flex gap-4 items-center">

        <img src="${item.image}"
             class="w-20 h-20 object-cover rounded-xl">

        <div class="flex-1">

          <h3 class="font-bold text-lg">
            ${item.name}
          </h3>

          <p class="text-orange-500 font-bold">
            ₹${item.price}
          </p>

          <div class="flex gap-2 mt-3">

            <button onclick="changeQuantity(${item.id},'decrease')"
                    class="bg-red-500 w-8 h-8 rounded-full">
              -
            </button>

            <span class="mt-1">
              ${item.quantity}
            </span>

            <button onclick="changeQuantity(${item.id},'increase')"
                    class="bg-green-500 w-8 h-8 rounded-full">
              +
            </button>

          </div>

        </div>

        <button onclick="removeFromCart(${item.id})"
                class="bg-gray-700 px-3 py-2 rounded-xl">

          Remove

        </button>

      </div>

    `;

    cartItems.appendChild(div);

  });

  const total =
    document.createElement("div");

  total.className =
    "text-2xl font-bold text-orange-500 text-right mt-6";

  total.innerHTML =
    `Total : ₹${getTotalPrice()}`;

  cartItems.appendChild(total);

}

// SEARCH

function setupSearch(){

  const searchInput =
    document.getElementById("search-input");

  searchInput.addEventListener("keyup", () => {

    const value =
      searchInput.value.toLowerCase();

    const filteredProducts =
      products.filter(product => {

        return product.name
          .toLowerCase()
          .includes(value);

      });

    renderProducts(filteredProducts);

  });

}

// NOTIFICATION

function showNotification(message){

  const notification =
    document.createElement("div");

  notification.className =
    "fixed top-5 right-5 bg-orange-500 px-6 py-3 rounded-2xl z-50";

  notification.innerText =
    message;

  document.body.appendChild(notification);

  setTimeout(() => {

    notification.remove();

  },2000);

}

// WHATSAPP ORDER

function orderOnWhatsApp(){

  if(cart.length === 0){

    showNotification("Cart is empty");

    return;
  }

  let message =
    "🔥 TEAM VN SUPPLEMENTS ORDER 🔥%0A%0A";

  cart.forEach(item => {

    message +=
    `📦 ${item.name}%0A`;

    message +=
    `Qty : ${item.quantity}%0A`;

    message +=
    `Price : ₹${item.price}%0A%0A`;

  });

  message +=
    `💰 Total : ₹${getTotalPrice()}`;

  const phone =
    "918610813078";

  window.open(
    `https://wa.me/${phone}?text=${message}`,
    "_blank"
  );

}

// SIDEBAR

const cartBtn =
  document.getElementById("cart-btn");

const cartSidebar =
  document.getElementById("cart-sidebar");

const closeCart =
  document.getElementById("close-cart");

const overlay =
  document.getElementById("overlay");

// OPEN

cartBtn.addEventListener("click",()=>{

  cartSidebar.style.right = "0";

  overlay.classList.remove("hidden");

});

// CLOSE

closeCart.addEventListener("click",()=>{

  cartSidebar.style.right = "-100%";

  overlay.classList.add("hidden");

});

overlay.addEventListener("click",()=>{

  cartSidebar.style.right = "-100%";

  overlay.classList.add("hidden");

});

// INIT

renderProducts();

setupSearch();

updateCartCount();

renderCartItems();