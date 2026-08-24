/* ========================================
   PICKORA — COMPLETE JAVASCRIPT
   UPDATED PRODUCT DATABASE
   PRODUCTS 1–14
======================================== */

/* ========================================
   PRODUCT DATA
======================================== */

const products = [
  /* ========================================
     PRODUCT 1
  ======================================== */

  {
    id: 1,

    name: "boAt Rockerz 512 ANC (~40dB) Hybrid ANC, 80H Battery, 40mm Drivers, 40ms Low Latency, ENx Tech, Stream Ad Free Music via App Support, Bluetooth Headphones with Mic (Bold Blue)",

    category: "electronics",

    price: "₹3,099",

    discount: "61% OFF",

    tag: "DEAL",

    description:
      "40dB Hybrid ANC: Dive into sound with the boAt Rockerz 512 ANC Bluetooth Headphones. Advanced hybrid Active Noise Cancellation technology effectively reduces ambient sound by up to 40dB, letting you relax in a world of undisturbed audio.",

    image: "https://m.media-amazon.com/images/I/61IMxsJfrfL._SL1500_.jpg",

    url: "https://link.amazon/B06xXVlAh",
  },

  /* ========================================
     PRODUCT 2
  ======================================== */

  {
    id: 2,

    name: "HP 240 Bluetooth Wireless Mouse with 3 Buttons/1600 DPI Red Optical Tracking/Sleek and Ambidextrous/Compatible to Windows 10, macOS, Chrome OS, 3 Years Warranty (Black)",

    category: "electronics",

    price: "₹899",

    discount: "47% OFF",

    tag: "TRENDING",

    description:
      "Smooth, speedy and sensitive wireless mouse with an accurate 1600 DPI optical sensor. Its sleek ambidextrous design makes it comfortable for everyday use.",

    image: "https://m.media-amazon.com/images/I/71wPyaS7INL._SL1500_.jpg",

    url: "https://link.amazon/B0iX2hg3u",
  },

  /* ========================================
     PRODUCT 3
  ======================================== */

  {
    id: 3,

    name: "Arrow Solid Slim Fit Mens Formal Shirt - 100% Cotton, Breathable & Comfortable, Full Sleeves Shirts for Men",

    category: "men",

    price: "₹1,499",

    discount: "40% OFF",

    tag: "BEST SELLER",

    description:
      "Premium quality Arrow formal shirt crafted from cotton for breathability and comfort. The slim fit silhouette, collar, long sleeves and solid pattern create a refined modern look.",

    image: "https://m.media-amazon.com/images/I/51q+hbghD8L._SX569_.jpg",

    url: "https://link.amazon/B02rFrJBa",
  },

  /* ========================================
     PRODUCT 4
  ======================================== */

  {
    id: 4,

    name: "The Pant Project Luxury PV Stretchable Casual Pants for Men | Stylish Slim Fit Men's Wear Trousers for Office or Party | Mens Fashion Dress Trouser with Expandable Waist & 4 Way Stretch",

    category: "men",

    price: "₹1,990",

    discount: "33% OFF",

    tag: "DEAL",

    description:
      "Stretchable slim-fit men's trousers designed for office, parties and everyday wear. The waistband stretches up to 2 inches and the four-way stretch fabric provides a comfortable fit.",

    image: "https://m.media-amazon.com/images/I/61cuK5ZYIqL._SY741_.jpg",

    url: "https://link.amazon/B0aRK3f3F",
  },

  /* ========================================
     PRODUCT 5
  ======================================== */

  {
    id: 5,

    name: "Fashion Frill Silver Chain For Men Stylish Stainless Steel Bar Pendant Necklace Silver Chain Pendant For Men Boys Love Gifts Mens Jewellery",

    category: "accessories",

    price: "₹239",

    discount: "76% OFF",

    tag: "TRENDING",

    description:
      "Fashion Frill trendy 3D bar silver-black chain pendant for men. Made from premium quality material with high-quality plating designed for everyday wear.",

    image: "https://m.media-amazon.com/images/I/41UKkfDSDYL._SY625_.jpg",

    url: "https://link.amazon/B00zTfxjU",
  },

  /* ========================================
     PRODUCT 6
  ======================================== */

  {
    id: 6,

    name: "Nivia Storm Football - Size 5 (White), Rubber",

    category: "sports",

    price: "₹349",

    discount: "46% OFF",

    tag: "DEAL",

    description:
      "Ultra-durable size 5 football designed for hard grounds including asphalt and concrete surfaces. A budget-friendly and long-lasting choice for regular play.",

    image: "https://m.media-amazon.com/images/I/61RpRYFb2wL._SL1100_.jpg",

    url: "https://link.amazon/B01gyR70i",
  },

  /* ========================================
     PRODUCT 7
  ======================================== */

  {
    id: 7,

    name: "DALUCI Self Adhesive Wall Hooks - 20 Pcs Heavy Duty Wall Hooks for Hanging | Nail Free Sticky Hooks for Wall Heavy Items Without Drilling, Transparent Wall Hanger Hook (Flower Hook, 20)",

    category: "home",

    price: "₹170",

    discount: "76% OFF",

    tag: "BEST SELLER",

    description:
      "Strong self-adhesive wall hooks designed to hold up to 10 kg. Ideal for hanging towels, coats, bags and keys without drilling or damaging walls.",

    image: "https://m.media-amazon.com/images/I/61GkkM+S6lL._SL1500_.jpg",

    url: "https://link.amazon/B07A7accs",
  },

  /* ========================================
     PRODUCT 8
     UPDATED IMAGE
  ======================================== */

  {
    id: 8,

    name: "A.T.U.N. (ALL THINGS UBER NICE) Boys 100% Cotton Printed Shirt and Shorts Set | Soft Breathable Clothing Set for Kids | Coordinated Summer Outfit with Comfortable Fit | Lightweight Co-Ord Set for Boys",

    category: "kids",

    price: "₹699",

    discount: "50% OFF",

    tag: "TRENDING",

    description:
      "Premium 100% cotton kids clothing set offering softness, breathability and lightweight comfort. Includes a printed shirt and matching shorts for a stylish coordinated summer outfit.",

    image: "https://m.media-amazon.com/images/I/61JEdzL4n1L._SY741_.jpg",

    url: "https://link.amazon/B0idU4Ag5",
  },

  /* ========================================
     PRODUCT 9
     WOMEN'S FASHION
  ======================================== */

  {
    id: 9,

    name: "KLOSIA Women's Rayon Printed Anarkali Kurta and Pant with Dupatta Set",

    category: "women",

    price: "₹799",

    discount: "73% OFF",

    tag: "TRENDING",

    description:
      "Anarkali kurta set for women featuring an Anarkali kurta, matching pant and printed dupatta. Made with viscose material in a teal blue printed design with a Chanderi cotton dupatta.",

    image: "https://m.media-amazon.com/images/I/71I53evweVL._SY741_.jpg",

    url: "https://link.amazon/B01DfLg53",
  },

  /* ========================================
     PRODUCT 10
     BEAUTY
  ======================================== */

  {
    id: 10,

    name: "POND'S Pure Detox Face Wash 200 g | Daily Exfoliating & Brightening Cleanser | Deep Cleans Oily Skin - With Activated Charcoal",

    category: "beauty",

    price: "₹268",

    discount: "56% OFF",

    tag: "DEAL",

    description:
      "Face cleanser with activated carbon designed to help absorb and lift away black impurities and pollution particles. Helps reduce the causes of blemishes and reveals naturally brighter-looking skin.",

    image: "https://m.media-amazon.com/images/I/51AmjNNFiyL._SL1000_.jpg",

    url: "https://link.amazon/B091SeKOW",
  },

  /* ========================================
     PRODUCT 11
     MEN'S FASHION
  ======================================== */

  {
    id: 11,

    name: "AUSK Men's Premium Polo Tshirt | Cotton Rich Fabric | Zip Collar Tshirts | Half Sleeves | Engineered Knit Design | Regular Fit",

    category: "men",

    price: "₹298",

    discount: "80% OFF",

    tag: "BEST SELLER",

    description:
      "Soft, breathable and skin-friendly knit material designed for everyday comfort. Features modern patterns, zip collar styling, half sleeves and a regular fit for ease of movement.",

    image: "https://m.media-amazon.com/images/I/61BlBgq3IWL._SX569_.jpg",

    url: "https://link.amazon/B05PPlj5i",
  },

  /* ========================================
     PRODUCT 12
     MEN'S ACCESSORIES
  ======================================== */

  {
    id: 12,

    name: "Daniel Hechter Paris Bercy Collection Modern Chronograph Watch for Men with Square Dial and Silicon Band-DHM1001",

    category: "accessories",

    price: "₹2,564",

    discount: "53% OFF",

    tag: "POPULAR",

    description:
      "Modern square dial design gives this men's watch a bold contemporary look suitable for everyday and formal wear. Features multiple sub-dials and a lightweight, comfortable silicone strap.",

    image: "https://m.media-amazon.com/images/I/71Ozj5O+fEL._SX679_.jpg",

    url: "https://link.amazon/B07ahw7Ca",
  },

  /* ========================================
     PRODUCT 13
     SPORTS & FITNESS
  ======================================== */

  {
    id: 13,

    name: "Lifelong Protein Shaker | 100% Leakproof Stylish Protein Shaker Bottle | Sipper Bottle | Gym Bottle for Protein - 700ml (LLSHB04, Black) | Plastic",

    category: "sports",

    price: "₹159",

    discount: "68% OFF",

    tag: "DEAL",

    description:
      "Leakproof gym shaker bottle with an ergonomic carry loop for easy transport. The wide mouth and round base are designed for convenient use, while the blender helps distribute ingredients throughout your drink.",

    image: "https://m.media-amazon.com/images/I/51aPy+tftlL._SL1500_.jpg",

    url: "https://link.amazon/B00YsVCOz",
  },

  /* ========================================
     PRODUCT 14
     WOMEN'S FASHION
  ======================================== */

  {
    id: 14,

    name: "ANNI Designer Women's Viscose Blend Straight Printed Kurta with Palazzo | Elbow Length Sleeve Kurti Set | Close Neck with Back Slit | Soft Comfortable Fabric | 2 Piece Outfit",

    category: "women",

    price: "₹512",

    discount: "80% OFF",

    tag: "BEST SELLER",

    description:
      "Soft viscose blend fabric designed for comfortable long-hour wear. The straight printed kurta offers a graceful Indian look with modern ethnic appeal and is suitable for office, outings, travel, parties and ethnic occasions.",

    image: "https://m.media-amazon.com/images/I/51CaJuDIWiL._SX569_.jpg",

    url: "https://link.amazon/B048FiZXB",
  },
];

/* ========================================
   DOM ELEMENTS
======================================== */

const productGrid = document.querySelector(".product-grid");

const productDetails = document.querySelector("#product-details");

const productsSection = document.querySelector(".products");

const productsHeading = document.querySelector(".products .section-heading");

const backButton = document.querySelector("#back-button");

const detailsImage = document.querySelector("#details-product-image");

const detailsTag = document.querySelector("#details-product-tag");

const detailsName = document.querySelector("#details-product-name");

const detailsDescription = document.querySelector(
  "#details-product-description",
);

const detailsPrice = document.querySelector("#details-product-price");

const affiliateButton = document.querySelector("#amazon-details-button");

const searchInput = document.querySelector(".search-box input");

const searchButton = document.querySelector(".search-box button");

const heroButton = document.querySelector(".hero-button");

const categoryCards = document.querySelectorAll(".category-card");

const navigationLinks = document.querySelectorAll(".navbar a");

const contactLinks = document.querySelectorAll('a[href="#contact"]');

/* ========================================
   SCROLL TO PRODUCTS
======================================== */

function scrollToProducts() {
  if (!productsSection) {
    return;
  }

  productsSection.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

/* ========================================
   SHOW PRODUCT LIST
======================================== */

function showProductList() {
  if (productDetails) {
    productDetails.style.display = "none";
  }

  if (productGrid) {
    productGrid.style.display = "grid";
  }

  if (productsHeading) {
    productsHeading.style.display = "flex";
  }
}

/* ========================================
   DISPLAY PRODUCTS
======================================== */

function displayProducts(productList) {
  if (!productGrid) {
    return;
  }

  productGrid.innerHTML = "";

  if (!Array.isArray(productList) || productList.length === 0) {
    const noProducts = document.createElement("div");

    noProducts.className = "no-products";

    noProducts.innerHTML = `
      <h3>🔎 No products found</h3>

      <p>
        Try another search or explore a different category.
      </p>
    `;

    productGrid.appendChild(noProducts);

    return;
  }

  productList.forEach(function (product) {
    const card = document.createElement("article");

    card.className = "product-card";

    /* IMAGE */

    const imageContainer = document.createElement("div");

    imageContainer.className = "product-image";

    const image = document.createElement("img");

    image.src = product.image;

    image.alt = product.name;

    image.loading = "lazy";

    image.addEventListener("error", function () {
      image.alt = "Product image unavailable";
    });

    imageContainer.appendChild(image);

    /* INFO */

    const info = document.createElement("div");

    info.className = "product-info";

    /* TAG */

    const tag = document.createElement("span");

    tag.className = "tag";

    tag.textContent = product.tag;

    /* NAME */

    const name = document.createElement("h3");

    name.textContent = product.name;

    /* DESCRIPTION */

    const description = document.createElement("p");

    description.className = "description";

    description.textContent = product.description;

    /* BOTTOM */

    const bottom = document.createElement("div");

    bottom.className = "product-bottom";

    /* PRICE */

    const priceWrapper = document.createElement("div");

    priceWrapper.className = "price-wrapper";

    const price = document.createElement("span");

    price.className = "price";

    price.textContent = product.price;

    const discount = document.createElement("span");

    discount.className = "discount";

    discount.textContent = product.discount;

    priceWrapper.appendChild(price);

    priceWrapper.appendChild(discount);

    /* VIEW BUTTON */

    const viewButton = document.createElement("button");

    viewButton.type = "button";

    viewButton.className = "view-product-button";

    viewButton.dataset.id = String(product.id);

    viewButton.textContent = "View Product →";

    /* BUILD */

    bottom.appendChild(priceWrapper);

    bottom.appendChild(viewButton);

    info.appendChild(tag);

    info.appendChild(name);

    info.appendChild(description);

    info.appendChild(bottom);

    card.appendChild(imageContainer);

    card.appendChild(info);

    productGrid.appendChild(card);
  });
}

/* ========================================
   FIND PRODUCT
======================================== */

function findProductById(productId) {
  return products.find(function (product) {
    return product.id === productId;
  });
}

/* ========================================
   SHOW PRODUCT DETAILS
======================================== */

function showProductDetails(product) {
  if (!product) {
    return;
  }

  /* IMAGE */

  if (detailsImage) {
    detailsImage.src = product.image;

    detailsImage.alt = product.name;
  }

  /* TAG */

  if (detailsTag) {
    detailsTag.textContent = product.tag;
  }

  /* NAME */

  if (detailsName) {
    detailsName.textContent = product.name;
  }

  /* DESCRIPTION */

  if (detailsDescription) {
    detailsDescription.textContent = product.description;
  }

  /* PRICE */

  if (detailsPrice) {
    detailsPrice.textContent = product.price;
  }

  /* AFFILIATE LINK */

  if (affiliateButton) {
    affiliateButton.href = product.url;

    affiliateButton.target = "_blank";

    affiliateButton.rel = "noopener noreferrer";

    affiliateButton.textContent = "Check Product →";
  }

  /* HIDE PRODUCTS */

  if (productGrid) {
    productGrid.style.display = "none";
  }

  /* HIDE HEADING */

  if (productsHeading) {
    productsHeading.style.display = "none";
  }

  /* SHOW DETAILS */

  if (productDetails) {
    productDetails.style.display = "block";

    productDetails.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

/* ========================================
   PRODUCT BUTTON CLICK
======================================== */

if (productGrid) {
  productGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".view-product-button");

    if (!button) {
      return;
    }

    const productId = Number(button.dataset.id);

    const selectedProduct = findProductById(productId);

    if (selectedProduct) {
      showProductDetails(selectedProduct);
    }
  });
}

/* ========================================
   BACK BUTTON
======================================== */

if (backButton) {
  backButton.addEventListener("click", function () {
    showProductList();

    scrollToProducts();
  });
}

/* ========================================
   SEARCH
======================================== */

function performSearch() {
  if (!searchInput) {
    return;
  }

  const searchText = searchInput.value.toLowerCase().trim();

  /* EMPTY SEARCH */

  if (searchText === "") {
    showProductList();

    displayProducts(products);

    scrollToProducts();

    return;
  }

  /* FILTER */

  const filteredProducts = products.filter(function (product) {
    return (
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.tag.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText) ||
      product.price.toLowerCase().includes(searchText) ||
      product.discount.toLowerCase().includes(searchText)
    );
  });

  showProductList();

  displayProducts(filteredProducts);

  scrollToProducts();
}

/* ========================================
   SEARCH BUTTON
======================================== */

if (searchButton) {
  searchButton.addEventListener("click", performSearch);
}

/* ========================================
   ENTER SEARCH
======================================== */

if (searchInput) {
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();

      performSearch();
    }
  });
}

/* ========================================
   HERO BUTTON
======================================== */

if (heroButton) {
  heroButton.addEventListener("click", function (event) {
    event.preventDefault();

    showProductList();

    displayProducts(products);

    scrollToProducts();
  });
}

/* ========================================
   CATEGORY FILTER
======================================== */

function filterByCategory(category) {
  if (!category) {
    return;
  }

  const normalizedCategory = category.toLowerCase().trim();

  const filteredProducts = products.filter(function (product) {
    return product.category.toLowerCase().trim() === normalizedCategory;
  });

  showProductList();

  displayProducts(filteredProducts);

  scrollToProducts();
}

/* ========================================
   CATEGORY CARDS
======================================== */

categoryCards.forEach(function (card) {
  card.addEventListener("click", function () {
    const category = card.dataset.category;

    filterByCategory(category);
  });

  card.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      const category = card.dataset.category;

      filterByCategory(category);
    }
  });
});

/* ========================================
   NAVIGATION
======================================== */

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    const navigation = link.dataset.nav;

    if (!navigation) {
      return;
    }

    event.preventDefault();

    /* HOME */

    if (navigation === "home") {
      showProductList();

      displayProducts(products);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else if (navigation === "men") {
      /* MEN */
      filterByCategory("men");
    } else if (navigation === "women") {
      /* WOMEN */
      filterByCategory("women");
    } else if (navigation === "kids") {
      /* KIDS */
      filterByCategory("kids");
    } else if (navigation === "home-products") {
      /* HOME PRODUCTS */
      filterByCategory("home");
    } else if (navigation === "electronics") {
      /* ELECTRONICS */
      filterByCategory("electronics");
    } else if (navigation === "beauty") {
      /* BEAUTY */
      filterByCategory("beauty");
    } else if (navigation === "sports") {
      /* SPORTS */
      filterByCategory("sports");
    } else if (navigation === "accessories") {
      /* ACCESSORIES */
      filterByCategory("accessories");
    } else if (navigation === "deals") {
      /* DEALS */
      const dealProducts = products.filter(function (product) {
        return (
          product.tag === "DEAL" ||
          product.tag === "TRENDING" ||
          product.tag === "BEST SELLER"
        );
      });

      showProductList();

      displayProducts(dealProducts);

      scrollToProducts();
    } else if (navigation === "trending") {
      /* TRENDING */
      const trendingProducts = products.filter(function (product) {
        return product.tag === "TRENDING";
      });

      showProductList();

      displayProducts(trendingProducts);

      scrollToProducts();
    }
  });
});

/* ========================================
   CONTACT LINKS
======================================== */

contactLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    const contactSection = document.querySelector("#contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

/* ========================================
   AFFILIATE LINK SAFETY
======================================== */

if (affiliateButton) {
  affiliateButton.addEventListener("click", function (event) {
    const affiliateURL = affiliateButton.getAttribute("href");

    if (!affiliateURL || affiliateURL === "#" || affiliateURL.trim() === "") {
      event.preventDefault();

      return;
    }
  });
}

/* ========================================
   INITIAL LOAD
======================================== */

displayProducts(products);

/* ========================================
   CONSOLE
======================================== */

console.log("PICKORA loaded successfully 🚀");

console.log(`${products.length} products loaded successfully.`);
