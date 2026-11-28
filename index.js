const productsGrid = document.getElementById("products-grid");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const sortFilter = document.getElementById("sort-filter");
const resultsCount = document.getElementById("results-count");
const modal = document.getElementById("product-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal");
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");
const resetAllBtn = document.getElementById("reset-all-btn");

// 60 Products
const allProducts = [
  // ================= ELECTRONICS (10) =================
  { id: 1, title: "Sony WH-1000XM5 Wireless Headphones", price: 348.00, category: "electronics", keywords: "headphone audio music wireless bluetooth", description: "Active noise cancelling over-ear headphones with 30-hour battery life.", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.9, count: 420 } },
  { id: 2, title: "Apple Watch Series 9 Smart Watch", price: 399.00, category: "electronics", keywords: "smartwatch fitness tracker watch", description: "Always-on Retina display with heart rate and workout tracking.", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 510 } },
  { id: 3, title: "Mechanical RGB Gaming Keyboard", price: 89.99, category: "electronics", keywords: "keyboard pc computer gaming", description: "Tactile mechanical switches with customizable RGB lighting.", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 230 } },
  { id: 4, title: "JBL Waterproof Bluetooth Mini Speaker", price: 59.99, category: "electronics", keywords: "speaker audio bass bluetooth portable", description: "360-degree stereo sound with IPX7 waterproof protection.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 340 } },
  { id: 5, title: "Pro UltraBook 14-Inch Laptop", price: 949.00, category: "electronics", keywords: "laptop computer notebook macbook work", description: "Lightweight aluminum body, 16GB RAM, and 512GB NVMe SSD.", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.9, count: 295 } },
  { id: 6, title: "4K Mirrorless Digital Camera Kit", price: 780.00, category: "electronics", keywords: "camera photo video lens photography", description: "24MP sensor with fast autofocus and 4K video recording.", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 175 } },
  { id: 7, title: "Ergonomic Wireless Optical Mouse", price: 45.00, category: "electronics", keywords: "mouse pc computer wireless", description: "Silent clicks with adjustable DPI and rechargeable battery.", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 210 } },
  { id: 8, title: "True Wireless Noise-Isolating Earbuds", price: 119.00, category: "electronics", keywords: "earbuds airpods audio earphones wireless", description: "Compact charging case with deep bass and clear mic.", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 390 } },
  { id: 9, title: "Flagship 5G Smartphone 256GB", price: 699.00, category: "electronics", keywords: "phone mobile smartphone android iphone", description: "AMOLED 120Hz screen with triple pro camera system.", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 615 } },
  { id: 10, title: "20000mAh Fast Charge Power Bank", price: 39.99, category: "electronics", keywords: "charger battery powerbank cable", description: "Dual USB-C PD fast charging for phones and tablets.", image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 260 } },

  // ================= MEN'S CLOTHING (10) =================
  { id: 11, title: "Men's Classic Cotton Field Jacket", price: 79.99, category: "men's clothing", keywords: "jacket coat mens wear outerwear", description: "Durable lightweight cotton utility jacket for casual wear.", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 185 } },
  { id: 12, title: "Men's Merino Wool Crewneck Sweater", price: 64.50, category: "men's clothing", keywords: "sweater knit pullover shirt mens", description: "Soft breathable knit sweater for cool evenings.", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 132 } },
  { id: 13, title: "Men's Slim Fit Oxford Button Shirt", price: 42.00, category: "men's clothing", keywords: "shirt formal casual cotton mens", description: "Crisp cotton Oxford shirt suitable for office or weekend.", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 210 } },
  { id: 14, title: "Men's Vintage Blue Denim Jacket", price: 85.00, category: "men's clothing", keywords: "denim jacket jeans coat mens", description: "Classic wash trucker denim jacket with button closure.", image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 164 } },
  { id: 15, title: "Men's Heavyweight Pullover Hoodie", price: 49.99, category: "men's clothing", keywords: "hoodie sweatshirt winter mens", description: "Fleece-lined relaxed fit hoodie with kangaroo pocket.", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 310 } },
  { id: 16, title: "Men's Essential Crewneck T-Shirt Pack", price: 29.99, category: "men's clothing", keywords: "tshirt tee shirt cotton basic", description: "100% combed organic cotton everyday t-shirts.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 440 } },
  { id: 17, title: "Men's Tailored Charcoal Blazer Suit", price: 149.00, category: "men's clothing", keywords: "suit blazer formal coat office", description: "Modern tailored fit blazer for formal events and meetings.", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 95 } },
  { id: 18, title: "Men's Stretch Chino Casual Trousers", price: 52.00, category: "men's clothing", keywords: "pants trousers chinos jeans mens", description: "Comfortable tapered fit chinos with slight stretch.", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 178 } },
  { id: 19, title: "Men's Quilted Puffer Winter Jacket", price: 98.00, category: "men's clothing", keywords: "jacket puffer winter coat warm", description: "Insulated water-repellent jacket for cold weather.", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 225 } },
  { id: 20, title: "Men's Classic Pique Polo Shirt", price: 36.00, category: "men's clothing", keywords: "polo shirt collar casual mens", description: "Breathable cotton pique polo with ribbed collar.", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.4, count: 150 } },

  // ================= WOMEN'S CLOTHING (10) =================
  { id: 21, title: "Women's Floral Summer Midi Dress", price: 58.00, category: "women's clothing", keywords: "dress floral summer gown womens", description: "Flowy chiffon midi dress with flattering waist tie.", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 270 } },
  { id: 22, title: "Women's Tailored Linen Blazer", price: 84.00, category: "women's clothing", keywords: "blazer jacket coat office womens", description: "Structured single-breasted blazer in breathable linen blend.", image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 145 } },
  { id: 23, title: "Women's Cozy Knit Cardigan Sweater", price: 54.99, category: "women's clothing", keywords: "cardigan sweater knit winter womens", description: "Soft open-front knit cardigan for effortless layering.", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 198 } },
  { id: 24, title: "Women's High-Waisted Wide Leg Jeans", price: 62.00, category: "women's clothing", keywords: "jeans denim pants trousers womens", description: "Classic vintage wash denim with comfortable high rise.", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 312 } },
  { id: 25, title: "Women's Satin Evening Wrap Dress", price: 76.00, category: "women's clothing", keywords: "dress party evening satin gown", description: "Elegant draped satin dress with adjustable waist belt.", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.9, count: 184 } },
  { id: 26, title: "Women's Belted Trench Coat", price: 115.00, category: "women's clothing", keywords: "coat trench jacket winter womens", description: "Timeless double-breasted trench coat with storm flap.", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 215 } },
  { id: 27, title: "Women's Silk Button-Down Blouse", price: 48.00, category: "women's clothing", keywords: "blouse shirt top formal womens", description: "Lightweight silky blouse for office and smart casual looks.", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 130 } },
  { id: 28, title: "Women's Cropped Denim Jacket", price: 66.00, category: "women's clothing", keywords: "jacket denim coat casual womens", description: "Soft cotton denim jacket with modern cropped silhouette.", image: "https://images.unsplash.com/photo-1527016021513-b09758b777bd?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 162 } },
  { id: 29, title: "Women's Pleated Midi Skirt", price: 44.50, category: "women's clothing", keywords: "skirt midi dress fashion womens", description: "Flowing accordion pleats with comfortable elastic waistband.", image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 140 } },
  { id: 30, title: "Women's Activewear Yoga Set", price: 52.00, category: "women's clothing", keywords: "gym yoga activewear top leggings", description: "4-way stretch moisture-wicking fabric for workouts.", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 285 } },

  // ================= JEWELERY & WATCHES (10) =================
  { id: 31, title: "Classic Leather Chronograph Watch", price: 145.00, category: "jewelery", keywords: "watch timepiece leather men women", description: "Stainless steel case with genuine brown leather strap.", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 230 } },
  { id: 32, title: "18K Gold Plated Solitaire Ring", price: 89.00, category: "jewelery", keywords: "ring gold diamond wedding jewelry", description: "Dainty cubic zirconia solitaire ring with tarnish-free finish.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.9, count: 310 } },
  { id: 33, title: "Minimalist Gold Layered Necklace", price: 65.00, category: "jewelery", keywords: "necklace chain gold pendant jewelry", description: "Delicate double-strand chain necklace for everyday elegance.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 245 } },
  { id: 34, title: "Sterling Silver Pearl Drop Earrings", price: 54.00, category: "jewelery", keywords: "earrings pearl silver jewelry", description: "Freshwater pearls set in 925 sterling silver hooks.", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 175 } },
  { id: 35, title: "Silver Mesh Minimalist Dress Watch", price: 125.00, category: "jewelery", keywords: "watch silver steel timepiece", description: "Ultra-thin dial with adjustable stainless steel mesh band.", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 190 } },
  { id: 36, title: "Crystal Tennis Link Bracelet", price: 78.00, category: "jewelery", keywords: "bracelet bangle crystal silver jewelry", description: "Sparkling handset crystals with secure box clasp.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 205 } },
  { id: 37, title: "Rose Gold Sunburst Pendant Necklace", price: 72.00, category: "jewelery", keywords: "necklace rose gold pendant jewelry", description: "Warm rose gold tone medallion on an adjustable chain.", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 160 } },
  { id: 38, title: "Chunky Gold Hoop Earrings Set", price: 42.00, category: "jewelery", keywords: "earrings hoops gold jewelry", description: "Lightweight hollow gold hoops in three versatile sizes.", image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 290 } },
  { id: 39, title: "Automatic Skeleton Mechanical Watch", price: 240.00, category: "jewelery", keywords: "watch mechanical luxury automatic", description: "Exhibition dial showcasing precision self-winding movement.", image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.9, count: 140 } },
  { id: 40, title: "Emerald Cut Gemstone Cocktail Ring", price: 110.00, category: "jewelery", keywords: "ring green gemstone silver jewelry", description: "Vibrant green stone flanked by baguette accents.", image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 118 } },

  // ================= FOOTWEAR (10) =================
  { id: 41, title: "Nike Air Zoom Running Sneakers", price: 129.99, category: "footwear", keywords: "shoe sneakers running nike sports", description: "Responsive foam cushioning with breathable mesh upper.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.9, count: 480 } },
  { id: 42, title: "Classic White Leather Court Sneakers", price: 95.00, category: "footwear", keywords: "shoe sneakers white leather casual", description: "Clean minimalist low-top sneakers for daily outfits.", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 350 } },
  { id: 43, title: "Adidas Ultraboost Knit Trainers", price: 159.00, category: "footwear", keywords: "shoe sneakers adidas running trainers", description: "Energy-returning midsole with sock-like Primeknit fit.", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 290 } },
  { id: 44, title: "Suede Chelsea Ankle Boots", price: 118.00, category: "footwear", keywords: "boots shoe leather ankle winter", description: "Pull-on elastic side panels with durable crepe sole.", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 165 } },
  { id: 45, title: "High-Top Retro Basketball Sneakers", price: 112.00, category: "footwear", keywords: "shoe sneakers hightop basketball", description: "Padded ankle collar and cushioned rubber cupsole.", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 240 } },
  { id: 46, title: "Women's Strappy Block Heel Sandals", price: 68.00, category: "footwear", keywords: "heels sandals shoe party womens", description: "Comfortable 2.5-inch block heel with cushioned footbed.", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 190 } },
  { id: 47, title: "Men's Leather Penny Loafers", price: 105.00, category: "footwear", keywords: "loafers shoe formal leather mens", description: "Hand-stitched full-grain leather slip-on dress shoes.", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 130 } },
  { id: 48, title: "All-Terrain Trail Hiking Boots", price: 138.00, category: "footwear", keywords: "boots hiking outdoor trail shoe", description: "Waterproof membrane and high-traction lugged outsole.", image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 215 } },
  { id: 49, title: "Canvas Low-Top Skate Sneakers", price: 58.00, category: "footwear", keywords: "shoe canvas sneakers casual", description: "Classic vulcanized rubber sole with sturdy canvas upper.", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 320 } },
  { id: 50, title: "Slip-On Comfort Cork Sandals", price: 46.00, category: "footwear", keywords: "sandals slippers summer shoe", description: "Contoured suede footbed that molds to your feet.", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 275 } },

  // ================= BAGS & ACCESSORIES (10) =================
  { id: 51, title: "Everyday Waterproof Laptop Backpack", price: 69.00, category: "accessories", keywords: "bag backpack travel laptop school", description: "Padded 16-inch laptop compartment with anti-theft pocket.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 410 } },
  { id: 52, title: "Structured Leather Crossbody Handbag", price: 92.00, category: "accessories", keywords: "bag handbag purse leather womens", description: "Detachable shoulder strap with gold-tone turnlock closure.", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 245 } },
  { id: 53, title: "Polarized Aviator UV400 Sunglasses", price: 64.00, category: "accessories", keywords: "sunglasses glasses eyewear sun", description: "Lightweight metal frame with anti-glare polarized lenses.", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 195 } },
  { id: 54, title: "RFID Blocking Slim Leather Wallet", price: 38.00, category: "accessories", keywords: "wallet cardholder leather pocket", description: "Holds up to 10 cards and bills without bulky pockets.", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 310 } },
  { id: 55, title: "Canvas & Leather Weekend Duffle Bag", price: 110.00, category: "accessories", keywords: "bag duffle travel luggage gym", description: "Spacious cabin-sized weekender bag with shoe compartment.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a45?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.8, count: 170 } },
  { id: 56, title: "Reversible Full-Grain Leather Belt", price: 44.00, category: "accessories", keywords: "belt leather waist formal mens", description: "Swivel buckle switches easily between black and brown.", image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 155 } },
  { id: 57, title: "Organic Canvas Everyday Tote Bag", price: 32.00, category: "accessories", keywords: "bag tote shopper canvas", description: "Heavyweight cotton canvas tote with interior zip pocket.", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.5, count: 220 } },
  { id: 58, title: "Classic Cotton Twill Baseball Cap", price: 24.99, category: "accessories", keywords: "cap hat headwear sun casual", description: "Washed cotton dad hat with adjustable brass strap.", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.6, count: 280 } },
  { id: 59, title: "Cashmere Blend Winter Scarf", price: 49.00, category: "accessories", keywords: "scarf winter shawl wrap", description: "Ultra-soft fringed scarf for warmth and style.", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 135 } },
  { id: 60, title: "Retro Tortoiseshell Wayfarer Sunglasses", price: 58.00, category: "accessories", keywords: "sunglasses glasses eyewear retro", description: "Acetate frame with scratch-resistant UV protection lenses.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80", rating: { rate: 4.7, count: 205 } }
];

// Search Bar Real-time Filter
function applyFilters() {
  const rawQuery = searchInput.value.trim().toLowerCase();
  const queryWords = rawQuery.split(/\s+/).filter(Boolean);
  const sortOrder = sortFilter.value;

  clearSearchBtn.hidden = rawQuery.length === 0;

  let filtered = allProducts.filter((product) => {
    const searchableText = `${product.title} ${product.keywords} ${product.description}`.toLowerCase();
    return (
      queryWords.length === 0 ||
      queryWords.every((word) => searchableText.includes(word))
    );
  });

  if (sortOrder === "low-to-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-to-low") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOrder === "rating") {
    filtered.sort((a, b) => b.rating.rate - a.rating.rate);
  }

  resultsCount.textContent = `Showing ${filtered.length} Product${filtered.length === 1 ? "" : "s"}`;
  renderProducts(filtered);
}

function renderProducts(products) {
  if (products.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No products found for "${escapeHtml(searchInput.value)}"</h3>
        <p>Try searching another word in the search bar.</p>
        <button class="reset-btn" onclick="resetSearch()">Show All Products</button>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <div class="image-box">
          <span class="rating-badge">★ ${product.rating.rate}</span>
          <img src="${product.image}" alt="${escapeHtml(product.title)}" loading="lazy">
        </div>
        <div class="card-content">
          <h2 class="product-title" title="${escapeHtml(product.title)}">${escapeHtml(product.title)}</h2>
          <div class="card-footer">
            <span class="price">$${product.price.toFixed(2)}</span>
            <button class="view-btn" onclick="openModal(${product.id})">Details</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function resetSearch() {
  searchInput.value = "";
  sortFilter.value = "default";
  searchInput.focus();
  applyFilters();
}

window.resetSearch = resetSearch;

window.openModal = function (id) {
  const product = allProducts.find((item) => item.id === id);
  if (!product) return;

  modalBody.innerHTML = `
    <img src="${product.image}" alt="${escapeHtml(product.title)}">
    <div>
      <h2 style="margin: 0 0 10px; font-size: 1.25rem;">${escapeHtml(product.title)}</h2>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 14px;">${escapeHtml(product.description)}</p>
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <strong style="font-size: 1.4rem;">$${product.price.toFixed(2)}</strong>
        <span style="color: var(--accent); font-weight: 700;">★ ${product.rating.rate} (${product.rating.count} reviews)</span>
      </div>
    </div>
  `;
  modal.hidden = false;
};

// Saved Theme
if (localStorage.getItem("quickshop-theme") === "dark") {
  document.body.classList.add("dark-theme");
  themeIcon.innerHTML = "☀";
  themeText.textContent = "Light Mode";
}

// Event Listeners
themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeIcon.innerHTML = isDark ? "☀" : "☾";
  themeText.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("quickshop-theme", isDark ? "dark" : "light");
});

resetAllBtn.addEventListener("click", resetSearch);
closeModalBtn.addEventListener("click", () => (modal.hidden = true));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.hidden = true;
});
searchInput.addEventListener("input", applyFilters);
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  applyFilters();
});
sortFilter.addEventListener("change", applyFilters);

// Initial Render
applyFilters();