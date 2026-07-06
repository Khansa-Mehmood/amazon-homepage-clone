// 1. UNIFORM QUAD-GRID DATA STORE (Fully working images, no prices, no stars)
const productsData = [
    {
        type: "quad",
        title: "Gaming Accessories",
        linkText: "Shop latest headsets",
        keyword: "gaming headset mechanical keyboard mouse controllers",
        items: [
            { label: "Headsets", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=200" },
            { label: "Keyboards", img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=200" },
            { label: "Mice", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=200" },
            { label: "Chairs", img: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Deals on Smartphones",
        linkText: "Explore smart wearables",
        keyword: "smartphone active smart watch phone cases chargers",
        items: [
            { label: "Smartphones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=200" },
            { label: "Watches", img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=200" },
            { label: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=200" },
            { label: "Cases", img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Refresh Your Space",
        linkText: "Browse home & bedding",
        keyword: "luxury home bedding set furniture room pillows decor",
        items: [
            { label: "Bedding", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=200" },
            { label: "Pillows", img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=200" },
            { label: "Lighting", img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=200" },
            { label: "Decor", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Electronics & Gadgets",
        linkText: "See more electronics",
        keyword: "slim windows laptop computer monitor pc tablets cables",
        items: [
            { label: "Laptops", img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=200" },
            { label: "Monitors", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=200" },
            { label: "Tablets", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=200" },
            { label: "Accessories", img: "https://images.unsplash.com/photo-1547119957-637f8679db1e?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Must-haves for every student",
        linkText: "Shop Back to School",
        keyword: "school student backpack calculator markers notebook",
        items: [
            { label: "Calculators", img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=200" },
            { label: "Notebooks", img: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=200" },
            { label: "Pencil Cases", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=200" },
            { label: "Backpacks", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Fashion trends you like",
        linkText: "Explore more",
        keyword: "fashion dress knits jackets jewelry clothes",
        items: [
            { label: "Dresses", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=200" },
            { label: "Knits", img: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=200" },
            { label: "Jackets", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=200" },
            { label: "Jewelry", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Gear up to get fit",
        linkText: "Discover more",
        keyword: "fit gym exercise tracking weight dumbell running",
        items: [
            { label: "Clothing", img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=200" },
            { label: "Trackers", img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=200" },
            { label: "Equipment", img: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?q=80&w=200" },
            { label: "Deals", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=200" }
        ]
    },
    {
        type: "quad",
        title: "Level up your beauty routine",
        linkText: "See more",
        keyword: "beauty routine makeup brushes sponges mirrors",
        items: [
            { label: "Makeup", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=200" },
            { label: "Brushes", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=200" },
            { label: "Sponges", img: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=200" },
            { label: "Mirrors", img: "https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=200" }
        ]
    }
];

let cartItemsCount = 0;

// Grab Elements from Document DOM
const productGrid = document.getElementById('productGrid');
const backToTopBtn = document.getElementById('backToTop');
const cartCountSpan = document.getElementById('cartCount');
const searchInput = document.querySelector('.search-input');
const searchIconBtn = document.querySelector('.search-icon');

// 2. RENDER ENGINE (Generates 4-Pack grids beautifully)
function displayProducts(filteredList = productsData) {
    if (!productGrid) return;
    
    if (filteredList.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1 / -1; background: white; padding: 40px; text-align: center; border-radius: 2px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <h3 style="color: #c45500; margin-bottom: 8px;">No results found.</h3>
                <p style="color: #555;">Try searching for terms like "gaming", "fashion", "school", or "fit".</p>
            </div>`;
        return;
    }

    productGrid.innerHTML = filteredList.map(product => {
        const quadItemsHTML = product.items.map(item => `
            <div class="quad-item" data-product="${item.label}">
                <div class="quad-img" style="background-image: url('${item.img}');"></div>
                <span class="quad-label">${item.label}</span>
            </div>`).join('');

        return `
            <div class="box">
                <div class="box-content">
                    <h2>${product.title}</h2>
                    <div class="quad-grid">${quadItemsHTML}</div>
                    <a class="see-more" href="#" data-product="${product.title}">${product.linkText}</a>
                </div>
            </div>`;
    }).join('');

    setupInteractionListeners();
}

// 3. SEARCH ENGINE WITH HERO BANNER HIDING
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const heroSection = document.querySelector('.hero-section');
    const shopSection = document.querySelector('.shop-section');
    
    const results = productsData.filter(item => {
        return item.title.toLowerCase().includes(searchTerm) || 
               item.keyword.toLowerCase().includes(searchTerm);
    });
    
    if (searchTerm !== "") {
        if (heroSection) heroSection.style.display = 'none';
        if (shopSection) shopSection.style.marginTop = '20px';
    } else {
        if (heroSection) heroSection.style.display = 'block';
        if (shopSection) shopSection.style.marginTop = '-180px';
    }
    
    displayProducts(results);
}

// Bind Search Events
if (searchIconBtn) searchIconBtn.addEventListener('click', handleSearch);
if (searchInput) searchInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') handleSearch(); });

// 4. INTERACTION EVENT LISTENERS FOR CART
function setupInteractionListeners() {
    document.querySelectorAll('.see-more').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            updateCartCounter(e.target.getAttribute('data-product'));
        });
    });

    document.querySelectorAll('.quad-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const productLabel = e.currentTarget.getAttribute('data-product');
            updateCartCounter(productLabel);
        });
    });
}

function updateCartCounter(name) {
    cartItemsCount++;
    if (cartCountSpan) {
        cartCountSpan.textContent = cartItemsCount;
        cartCountSpan.style.transform = 'scale(1.3) translateX(-50%)';
        setTimeout(() => { cartCountSpan.style.transform = 'scale(1) translateX(-50%)'; }, 200);
    }
    console.log(`🛒 Added item to cart: ${name}`);
}

// Back to Top Smooth Scroll
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

// Initial Core Run
displayProducts();