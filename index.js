// App State Management
let productsData = [];

// DOM Element Targets
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');

// 1. Fetch Data directly from Public FakeStore API
async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    
    if (!response.ok) {
      throw new Error('Network structure failure or standard server block.');
    }
    
    productsData = await response.json();
    applyFiltersAndSearch(); // Initial render setup
  } catch (error) {
    productsGrid.innerHTML = `<div class="error-state">Error Loading Products: ${error.message}</div>`;
  }
}

// 2. Render UI Interface Components
function displayProducts(products) {
  if (products.length === 0) {
    productsGrid.innerHTML = `<div class="no-results">No products match your criteria. Try adjusting search terms.</div>`;
    return;
  }

  productsGrid.innerHTML = products.map(item => {
    return `
      <article class="product-card">
        <div class="img-container">
          <img class="product-img" src="${item.image}" alt="${item.title}" loading="lazy">
        </div>
        <div class="product-details">
          <span class="product-category">${item.category}</span>
          <h2 class="product-title" title="${item.title}">${item.title}</h2>
          <div class="meta-row">
            <span class="product-price">$${item.price.toFixed(2)}</span>
            <span class="product-rating">★ ${item.rating ? item.rating.rate : 'N/A'}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// 3. Centralized Filtering & Search Logic Engine
function applyFiltersAndSearch() {
  const query = searchInput.value.toLowerCase().trim();
  const activeCategory = categoryFilter.value;
  const activeSort = sortFilter.value;

  // Step A: Handle Search & Category Filtering together
  let updatedList = productsData.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(query);
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Step B: Handle Price Sorting Updates
  if (activeSort === 'low-to-high') {
    updatedList.sort((a, b) => a.price - b.price);
  } else if (activeSort === 'high-to-low') {
    updatedList.sort((a, b) => b.price - a.price);
  }

  // Update View Structure
  displayProducts(updatedList);
}

// Interactive Real-Time Event Target System
searchInput.addEventListener('input', applyFiltersAndSearch);
categoryFilter.addEventListener('change', applyFiltersAndSearch);
sortFilter.addEventListener('change', applyFiltersAndSearch);

// Boot operations on runtime validation
fetchProducts();