const products = [
    {
        title: "Smartphone",
        owner: "Hamid",
        price: 300,
        image: "https://media.istockphoto.com/id/1364620309/photo/iphone-13-pro.jpg?s=612x612&w=0&k=20&c=2h5Q46wh-eRyPwh4KKnJhCKFWqcd2ltgv9tdaULDdbc="
    },
    {
        title: "Laptop",
        owner: "Saqib",
        price: 800,
        image: "https://www.techtarget.com/rms/onlineimages/hp_elitebook_mobile.jpg"
    },
    {
        title: "Headphones",
        owner: "Zain",
        price: 50,
        image: "https://media.istockphoto.com/id/1412240771/photo/headphones-on-white-background.jpg?s=612x612&w=0&k=20&c=DwpnlOcMzclX8zJDKOMSqcXdc1E7gyGYgfX5Xr753aQ="
    },
    {
        title: "Smartwatch",
        owner: "Tuaha",
        price: 120,
        image: "https://img.drz.lazcdn.com/static/pk/p/7802bfc8b719a2d76e3de716fbcc569a.jpg_720x720q80.jpg"
    }
];

let currentIndex = 0;

// Elements
const titleEl = document.getElementById("title");
const ownerEl = document.getElementById("owner");
const priceEl = document.getElementById("price");
const imageEl = document.getElementById("image");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const filterSelect = document.getElementById("filterSelect");



function loadProduct(index, direction = "right") {
  const product = filteredProducts[index];
  

  titleEl.textContent = product.title;
  ownerEl.textContent = product.owner;
  priceEl.textContent = product.price;
  imageEl.src = product.image;

  // Add animation class
  const card = document.querySelector(".product-card");
  card.classList.remove("slide-in-left", "slide-in-right"); // reset
  void card.offsetWidth; // force reflow to restart animation
  card.classList.add(direction === "left" ? "slide-in-left" : "slide-in-right");
}

// Navigation
prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        loadProduct(currentIndex);
    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < filteredProducts.length - 1) {
        currentIndex++;
        loadProduct(currentIndex);
    }
});

// Filter dropdown options
const owners = [...new Set(products.map(p => p.owner))];
owners.forEach(o => {
    const option = document.createElement("option");
    option.value = o;
    option.textContent = o;
    filterSelect.appendChild(option);
});

// Filtering functionality
let filteredProducts = [...products];
filterSelect.addEventListener("change", () => {
    const value = filterSelect.value;
    filteredProducts = value === "all" ? [...products] : products.filter(p => p.owner === value);
    currentIndex = 0;
    loadProduct(currentIndex);
});

// Initialize
loadProduct(currentIndex);


// Theme Toggle
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") 
    ? "☀️ Light Mode" 
    : "🌙 Dark Mode";
});