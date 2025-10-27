const menulist = Array.from(document.querySelectorAll("header nav ul li"));
const pagelist = Array.from(document.querySelectorAll("main section"));
const viewDetailsPage = document.querySelector("#viewDetails");

// Function to show page when clicked
function showPages(pageId = "home") {
  pagelist.forEach((pages) => {
    pages.style.display = pages.id === pageId ? "flex" : "none";
  });
}

showPages("shop");
menulist.forEach((list) => {
  list.addEventListener("click", () => {
    // console.log(list.dataset.id);
    const pageId = list.dataset.id;
    viewDetailsPage.style.display = "none";
    showPages(pageId);
  });
});

let selectedProducts = {};
let cartArray = JSON.parse(localStorage.getItem("cart")) || [];

// fetching the products from data.json()
async function fetchData() {
  try {
    const response = await fetch("./data.json");
    const data = await response.json();
    selectedProducts = data;
    displayProduct(selectedProducts.mobiles);
  } catch (err) {
    console.error(err);
  }
}

fetchData();

const cardcontainer = document.querySelector(".card-container");
function displayProduct(product) {
  cardcontainer.innerHTML = `
            ${product
              .map((list, idx) => {
                return `<figure>
                        <div class="img-container" onclick="handleView(${list.id})">
                            <img src="${list.images[0].url}" alt="" />
                        </div>
                        <figcaption>
                            <table>
                                <tbody>
                                    <tr>
                                        <td>${list.name}</td>
                                    </tr>
                                   
                                    <tr>
                                     <td><button class="btn-cart" data-item="${idx}">Add to Cart</button> <button class="favbtn">❤️ Wishlist
</button></td>
                                    </tr>   
                                </tbody>
                            </table>
                        </figcaption>
                    </figure>`;
              })
              .join("")}
            `;

  const btncart = document.querySelectorAll(".btn-cart");
  //Add to cart button
  btncart.forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log("Click");
      const idx = btn.dataset.item;
      const itemdata = product[idx];

      cartArray.push(itemdata);
      //local Storage

      localStorage.setItem("cart", JSON.stringify(cartArray));
      //Add to cart Function Call
      addToCart(cartArray);
      console.log(cartArray);
    });
  });
  setupfavButtons();
  // setupcheckoutButton();
}

//Whrist list
function setupfavButtons() {
  const favbtn = cardcontainer.querySelectorAll(".favbtn");
  favbtn.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      console.log("click");
      pagelist.forEach((pages) => (pages.style.display = "none"));
      // const product = selectedProducts.mobiles[index];
      // openCheckoutPage(product);
    });
  });
}

//checkout button
// function setupcheckoutButton() {
const checkbtn = document.querySelector("#checkbtn");
const checkoutContainer = document.querySelector("#checkout");

checkbtn.addEventListener("click", () => {
  pagelist.forEach((pages) => {
    pages.style.display = "none";
  });
  checkoutContainer.style.display = "flex";
});

//profile page
const profilebtn = document.querySelector("#userprofile");
const profilecontainer = document.querySelector("#profile");

profilebtn.addEventListener("click", () => {
  // console.log("clicked");

  // Hide all other pages
  pagelist.forEach((page) => {
    page.style.display = "none";
  });

  // Show only the profile page
  profilecontainer.style.display = "flex";
  profilecontainer.innerHTML = `
    <div class="container-regid">
      <h2 id="appleh2font">Create Your Apple ID</h2>
      <h4 id="appleh4font">One Apple ID is all you need to access all Apple services.</h4>
      <h4 id="appleh4font">Already have an Apple ID? <a href="#faq-page">Find it here</a></h4>

      <form id="appleformregister">
        <input type="text" id="Firstname" placeholder="First name" required />

        <input type="text" id="lastname" placeholder="Last name" required />

        <label for="country">Country/Region</label>
        <select name="" id="country">
          
        </select>

        <label for="dob">Date of Birth</label>
        <input type="date" id="dob" required />

        <label for="email">Email (Apple ID)</label>
        <input type="email" id="email" placeholder="name@icloud.com" required />

        <label for="password">Password</label>
        <input type="password" id="password" required />
        
        <input type="submit" value="Register" />
        </form>
        </div>
        
        `;

 //loginpage       
  const registerbtn = profilecontainer.querySelector("form");

  registerbtn.addEventListener("submit", () => {
    console.log("click");
    //hide all other pages
    pagelist.forEach((page) => {
      page.style.display = "none";
    });
    profilecontainer.style.display = "flex";
    profilecontainer.innerHTML = `
    <div class="logincontainer">
    <div class="loginlogo">
      <img src="Login logo.png" alt="Apple Logo" />
    </div>

    <h3 class="loginh3f">Apple ID</h3>
    <h4 class="loginh4f">Manage your Apple account</h4>

    <input type="text" id="appleidlogin" placeholder="Apple ID" required />

    <button id="loginbtn">Continue with Password</button>
    <button id="loginbtn">Sign in with iPhone</button>

    <h5>Requires iOS 17 or later</h5>

    <div class="remember">
      <input type="checkbox" id="remember" />
      <label for="remember">Remember Me</label>
    </div>
  </div>
          `;
  });
});

//login page

// const selectEl = document.querySelector("select")

//       selectEl.innerHTML = `
//       <option disabled selected>--Select the country---</option>
//         ${countries.map(country => `
//           <option value="${country}">${country}</option>
//         `)}
//       `

// const form = document.querySelector("form")

//list of products
function productList(product) {
  const listofProductTitle = document.querySelectorAll(".card-container li");

  listofProductTitle.forEach((list) =>
    list.addEventListener("click", () => {
      const listSet = list.dataset.item;
      if (product[listSet]) {
        displayProduct(product[listSet]);
        console.log("Clicked");
      }
    })
  );
}

// ? cart
const cartIcon = document.querySelector("header #cartIcon");
const cartItemcontainer = document.querySelector("#cart");

cartIcon.addEventListener("click", () => {
  cartItemcontainer.style.display =
    cartItemcontainer.style.display === "none" ? "block" : "none";
});
function isCartOpen(isOpen) {
  cartItemcontainer.style.display =
    cartItemcontainer.style.display === isOpen ? "none" : "";
}

isCartOpen("none");

//Add to cart
function addToCart(item) {
  const tbody = document.querySelector("#cart tbody");

  tbody.innerHTML = `
            ${
              item.length > 0
                ? item
                    .map(
                      (list) => `
                    <tr>
                       <td><img src="${list.images[0].url}" alt=""/></td>
                        <td><p>${list.name} </p>
                         <div class="btn-in-de">
                           <button onclick="handleplus(${list.id})"> + </button>
                           <span>${list.qty || 1}</span>
                           <button onclick="handleMinus(${
                             list.id
                           })"> - </button>
                        </div>
                        </td>
                        <td><p>₹${((list.qty || 1) * list.price).toFixed(
                          2
                        )}/-</p></td>
                        <td>
                        <button onclick="deleteCartItem(${
                          list.id
                        })">🗑️</button></td>
                       </tr>
                    `
                    )
                    .join("")
                : `<tr><td class="empty" colspan="3">🛒 Your Bag is Empty</td></tr>`
            }
            `;
  totalPrice();
}

//Increase to Quantity
function handleplus(id) {
  cartArray = cartArray.map((cart) =>
    cart.id === id ? { ...cart, qty: (cart.qty || 1) + 1 } : cart
  );
  localStorage.setItem("cart", JSON.stringify(cartArray));
  addToCart(cartArray);
  totalPrice();
}

//Decrease Quantity
function handleMinus(id) {
  cartArray = cartArray.map((cart) =>
    cart.id === id ? { ...cart, qty: (cart.qty || 1) - 1 } : cart
  );
  localStorage.setItem("cart", JSON.stringify(cartArray));
  addToCart(cartArray);
  totalPrice();
}

//Delete cart
function deleteCartItem(id) {
  //remove the matching item
  cartArray = cartArray.filter((cart) => cart.id !== id);
  //update localstorage
  localStorage.setItem("cart", JSON.stringify(cartArray));

  //refresh cart UI Total
  addToCart(cartArray);
  totalPrice();
}

// total Price
function totalPrice() {
  const total = cartArray.reduce(
    (acc, cart) => acc + (cart.qty || 1) * cart.price,
    0
  );
  document.querySelector(
    "#totalPrice"
  ).textContent = `Total Price:₹${total.toFixed(2)}/-`;
  return total;
}
addToCart(cartArray);

//   console.log("menuList:", menulist);
//   console.log("Pagelist:", pagelist)

// Handle view details function
function handleView(id) {
  // Hide all other sections
  pagelist.forEach((page) => {
    page.style.display = "none";
  });
  // Show the View Details Page
  viewDetailsPage.style.display = "flex";
  // Find the product details by ID
  const product = selectedProducts.mobiles.find((item) => item.id === id);
  // Select the container
  const container = document.querySelector(".view-details-container");

  let imgContainer = 0;
  // Fill it dynamically
  container.innerHTML = `
  <h2>${product.name}</h2>
  <p>Price: ₹${product.price}</p>
  <p>${product.description || "No description available."}</p>
  <button class="prev-btn">❮</button><img src="${
    product.images[imgContainer].url
  }" alt="${
    product.name
  }" class="detail-img" style="width:550px; height:auto; border-radius:12px; margin-bottom:15px;"/>
  <button class="next-btn">❯</button>
    <button onclick="addToCartFromView(${id})" id="btn-cart">Add to cart</button>
    <button onclick="showPages('shop')" id="back-btn">Back to Shop</button>
  `;

  // Hide cart if open
  isCartOpen("none");

  const nextBtn = container.querySelector(".next-btn");
  const prevBtn = container.querySelector(".prev-btn");
  const detailImg = container.querySelector(".detail-img");

  nextBtn.addEventListener("click", () => {
    // console.log("click")
    imgContainer = (imgContainer + 1) % product.images.length;
    detailImg.src = product.images[imgContainer].url;
  });

  prevBtn.addEventListener("click", () => {
    imgContainer =
      (imgContainer - 1 + product.images.length) % product.images.length;
    detailImg.src = product.images[imgContainer].url;
  });
}

// Function to add from View page
function addToCartFromView(id) {
  const product = selectedProducts.mobiles.find((item) => item.id === id);
  cartArray.push(product);
  localStorage.setItem("cart", JSON.stringify(cartArray));
  addToCart(cartArray);
  alert(`${product.name} added to cart!`);
}
