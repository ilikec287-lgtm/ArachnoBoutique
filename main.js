// ArachnoBoutique - Main JavaScript File
// Handles all interactive functionality across the website

// Global Variables
let cart = JSON.parse(localStorage.getItem('arachnoboutique-cart')) || [];
let currentPage = window.location.pathname.split('/').pop() || 'index.html';

// Product Database
const products = [
    {
        id: 'phidippus-regius',
        name: 'Phidippus regius',
        commonName: 'Regal Jumping Spider',
        price: 45,
        category: 'jumping-spiders',
        experience: 'beginner',
        size: 'medium',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/www.bigappleherp.com/b3f9965590b2f2e942ca85f0418babf72ae0ef7c.jpg',
        description: 'Large, intelligent jumping spider with striking markings. Excellent for beginners.',
        careLevel: 'Easy',
        lifespan: '1-3 years',
        temperament: 'Curious, docile'
    },
    {
        id: 'brachypelma-hamorii',
        name: 'Brachypelma hamorii',
        commonName: 'Mexican Red-Knee Tarantula',
        price: 120,
        category: 'tarantulas',
        experience: 'beginner',
        size: 'large',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/fearnottarantulas.com/1ae9bf7ffba696b6992b6013c8d6ed4deeecc3da.jpg',
        description: 'Docile, long-lived tarantula with stunning red leg joints. Perfect beginner species.',
        careLevel: 'Easy',
        lifespan: '15-30 years',
        temperament: 'Calm, slow-moving'
    },
    {
        id: 'phidippus-audax',
        name: 'Phidippus audax',
        commonName: 'Bold Jumping Spider',
        price: 35,
        category: 'jumping-spiders',
        experience: 'beginner',
        size: 'medium',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/c452783e441066aa56e5eb495effca74f8c26b5e.jpg',
        description: 'Widespread species known for curious behavior and metallic chelicerae.',
        careLevel: 'Easy',
        lifespan: '1-2 years',
        temperament: 'Active, bold'
    },
    {
        id: 'grammostola-rosea',
        name: 'Grammostola rosea',
        commonName: 'Chilean Rose Hair Tarantula',
        price: 100,
        category: 'tarantulas',
        experience: 'beginner',
        size: 'large',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/df5514cd74d37d6d493882b2ceaada5fd4ed0763.jpg',
        description: 'Most popular beginner tarantula. Hardy, calm, and beautiful rose-colored hairs.',
        careLevel: 'Easy',
        lifespan: '15-20 years',
        temperament: 'Docile, predictable'
    },
    {
        id: 'grammostola-pulchra',
        name: 'Grammostola pulchra',
        commonName: 'Brazilian Black Tarantula',
        price: 150,
        category: 'tarantulas',
        experience: 'beginner',
        size: 'large',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/6c9794a50882844aa574baa29bd8d0cd38e50ec7.jpg',
        description: 'Stunning black tarantula with velvety appearance. Extremely docile and gentle.',
        careLevel: 'Easy',
        lifespan: '20-25 years',
        temperament: 'Very calm, slow-moving'
    },
    {
        id: 'tliltocatl-albopilosus',
        name: 'Tliltocatl albopilosus',
        commonName: 'Curly Hair Tarantula',
        price: 90,
        category: 'tarantulas',
        experience: 'beginner',
        size: 'medium',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/extension.psu.edu/7ba0b90a9ff3a40e9aac1226280b94b6fb524ea1.jpeg',
        description: 'Fluffy, laid-back tarantula perfect for beginners. Unique curly hair appearance.',
        careLevel: 'Easy',
        lifespan: '10-15 years',
        temperament: 'Calm, adaptable'
    },
    {
        id: 'platycryptus-undatus',
        name: 'Platycryptus undatus',
        commonName: 'Tan Jumping Spider',
        price: 25,
        category: 'jumping-spiders',
        experience: 'beginner',
        size: 'small',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/bantam.earth/b06c597937d48336c39c63140d783c50a5c3fddc.jpg',
        description: 'Small but active jumping spider with distinctive tan and black markings.',
        careLevel: 'Easy',
        lifespan: '1-2 years',
        temperament: 'Active, territorial'
    },
    {
        id: 'salticus-scenicus',
        name: 'Salticus scenicus',
        commonName: 'Zebra Jumping Spider',
        price: 30,
        category: 'jumping-spiders',
        experience: 'beginner',
        size: 'small',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/bugguide.net/dcafc24c63c041c15f062780666d9ca6b5df7eea.jpg',
        description: 'Small species with dramatic black and white stripes. Excellent vision and agility.',
        careLevel: 'Easy',
        lifespan: '1-2 years',
        temperament: 'Energetic, bold'
    },
    {
        id: 'chrysilla-lauta',
        name: 'Chrysilla lauta',
        commonName: 'Elegant Golden Jumping Spider',
        price: 55,
        category: 'jumping-spiders',
        experience: 'intermediate',
        size: 'medium',
        availability: 'pre-order',
        image: 'https://kimi-web-img.moonshot.cn/img/www.shesregallybold.com/a5d9b22c139abcd6652d966ca57799f62d2038e5.jpg',
        description: 'Stunning golden spider with athletic build. Hardy and adaptable species.',
        careLevel: 'Moderate',
        lifespan: '2-3 years',
        temperament: 'Active, climbing'
    },
    {
        id: 'hyllus-semicupreus',
        name: 'Hyllus semicupreus',
        commonName: 'Heavy-bodied Jumper',
        price: 50,
        category: 'jumping-spiders',
        experience: 'intermediate',
        size: 'medium',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/i.guim.co.uk/1c70e7c19cc30fb8ceeb19cc8dbbbe641d6de98c.jpg',
        description: 'Impressive jumping spider with distinct patterns and defensive displays.',
        careLevel: 'Moderate',
        lifespan: '2-3 years',
        temperament: 'Defensive, active'
    },
    {
        id: 'chromatopelma-cyaneopubescens',
        name: 'Chromatopelma cyaneopubescens',
        commonName: 'Green Bottle Blue Tarantula',
        price: 180,
        category: 'tarantulas',
        experience: 'intermediate',
        size: 'medium',
        availability: 'in-stock',
        image: 'https://kimi-web-img.moonshot.cn/img/i.guim.co.uk/21ebd7911240af8a22894792c64d748dc0039533.jpg',
        description: 'Vibrant blue and green tarantula with webbing behavior. Faster and more skittish.',
        careLevel: 'Moderate',
        lifespan: '12-15 years',
        temperament: 'Skittish, fast'
    },
    {
        id: 'poecilotheria-regalis',
        name: 'Poecilotheria regalis',
        commonName: 'Indian Ornamental Tarantula',
        price: 250,
        category: 'rare-species',
        experience: 'expert',
        size: 'large',
        availability: 'pre-order',
        image: 'https://kimi-web-img.moonshot.cn/img/mymodernmet.com/aceb9d5781be3ead82147a04652312fa5fe73b1f.jpeg',
        description: 'Stunning arboreal tarantula with intricate patterns. For experienced keepers only.',
        careLevel: 'Advanced',
        lifespan: '12-18 years',
        temperament: 'Defensive, fast'
    },
    {
        id: 'pterinochilus-murinus',
        name: 'Pterinochilus murinus',
        commonName: 'Orange Baboon Tarantula',
        price: 200,
        category: 'rare-species',
        experience: 'expert',
        size: 'medium',
        availability: 'pre-order',
        image: 'https://kimi-web-img.moonshot.cn/img/www.color-meanings.com/bc0beccb0aad645838533a3c55248290b04204d7.jpeg',
        description: 'Beautiful orange tarantula with defensive temperament. Recommended for experts only.',
        careLevel: 'Advanced',
        lifespan: '10-15 years',
        temperament: 'Defensive, aggressive'
    },
    {
        id: 'haplopelma-lividum',
        name: 'Haplopelma lividum',
        commonName: 'Cobalt Blue Tarantula',
        price: 300,
        category: 'rare-species',
        experience: 'expert',
        size: 'medium',
        availability: 'pre-order',
        image: 'https://kimi-web-img.moonshot.cn/img/thumbs.dreamstime.com/73b6eddc81d2a22c8e9d674a748a2cfb1e4df54d.jpg',
        description: 'Stunning blue tarantula that spends most time burrowing. Expert care required.',
        careLevel: 'Advanced',
        lifespan: '12-20 years',
        temperament: 'Defensive, burrowing'
    },
    {
        id: 'monocentropus-balfouri',
        name: 'Monocentropus balfouri',
        commonName: 'Socotra Island Blue',
        price: 400,
        category: 'rare-species',
        experience: 'expert',
        size: 'large',
        availability: 'pre-order',
        image: 'https://kimi-web-img.moonshot.cn/img/media.istockphoto.com/456c1d6ae2f0a4045eeded024bf810efc3e057de.jpg',
        description: 'Extremely rare blue baboon tarantula from Socotra Island. For serious collectors.',
        careLevel: 'Advanced',
        lifespan: '15-25 years',
        temperament: 'Defensive, communal'
    }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateCartDisplay();
    initializePageSpecificFeatures();
    initializeScrollAnimations();
    initializeCommonFeatures();
}

function initializePageSpecificFeatures() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomePage();
            break;
        case 'shop.html':
            initializeShopPage();
            break;
        case 'care.html':
            initializeCarePage();
            break;
        case 'about.html':
            initializeAboutPage();
            break;
    }
}

// Home Page Initialization
function initializeHomePage() {
    // Initialize hero text animation
    if (document.getElementById('hero-text')) {
        const typed = new Typed('#hero-text', {
            strings: ['Discover the Extraordinary', 'Experience Arachnid Beauty', 'Premium Spiders & Tarantulas'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: false
        });
    }
    
    // Initialize featured products carousel
    if (document.getElementById('featured-carousel')) {
        new Splide('#featured-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: { perPage: 2 },
                768: { perPage: 1 }
            }
        }).mount();
    }
    
    // Add to cart functionality for featured products
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = this.dataset.product;
            const price = parseFloat(this.dataset.price);
            addToCart(productId, price);
        });
    });
}

// Shop Page Initialization
function initializeShopPage() {
    loadProducts();
    initializeFilters();
    initializeSearch();
    initializeSort();
    initializePriceRange();
    
    // Load more products functionality
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more products
            this.textContent = 'Loading...';
            setTimeout(() => {
                this.textContent = 'Load More Products';
                // In a real app, this would load additional products
            }, 1000);
        });
    }
}

function loadProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // Update results count
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filteredProducts.length} products`;
    }
    
    // Initialize product modal functionality
    initializeProductModals();
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card rounded-xl p-6 cursor-pointer';
    card.dataset.productId = product.id;
    
    card.innerHTML = `
        <div class="aspect-square mb-4 overflow-hidden rounded-lg">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
        </div>
        <h3 class="font-crimson text-xl font-bold text-charcoal mb-1">${product.name}</h3>
        <p class="text-slate mb-2">${product.commonName}</p>
        <p class="text-sm text-slate mb-4">${product.description}</p>
        <div class="flex justify-between items-center mb-3">
            <span class="text-xl font-bold text-copper">$${product.price}</span>
            <span class="px-2 py-1 bg-${getExperienceColor(product.experience)} text-white text-xs rounded-full">${product.experience}</span>
        </div>
        <div class="flex space-x-2">
            <button class="flex-1 btn-primary text-white py-2 rounded-lg font-medium add-to-cart-btn" 
                    data-product="${product.id}" data-price="${product.price}">
                Add to Cart
            </button>
            <button class="px-4 py-2 border border-copper text-copper rounded-lg hover:bg-copper hover:text-white transition-colors view-details-btn" 
                    data-product="${product.id}">
                Details
            </button>
        </div>
    `;
    
    return card;
}

function getExperienceColor(experience) {
    switch(experience) {
        case 'beginner': return 'sage';
        case 'intermediate': return 'amber';
        case 'expert': return 'burgundy';
        default: return 'slate';
    }
}

function initializeFilters() {
    const filterInputs = document.querySelectorAll('.species-filter, .experience-filter, .size-filter, .availability-filter');
    
    filterInputs.forEach(input => {
        input.addEventListener('change', applyFilters);
    });
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clear-filters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            filterInputs.forEach(input => {
                input.checked = true;
            });
            applyFilters();
        });
    }
}

function applyFilters() {
    const speciesFilters = Array.from(document.querySelectorAll('.species-filter:checked')).map(cb => cb.value);
    const experienceFilters = Array.from(document.querySelectorAll('.experience-filter:checked')).map(cb => cb.value);
    const sizeFilters = Array.from(document.querySelectorAll('.size-filter:checked')).map(cb => cb.value);
    const availabilityFilters = Array.from(document.querySelectorAll('.availability-filter:checked')).map(cb => cb.value);
    const maxPrice = parseInt(document.getElementById('price-range')?.value || 400);
    
    const filteredProducts = products.filter(product => {
        return speciesFilters.includes(product.category) &&
               experienceFilters.includes(product.experience) &&
               sizeFilters.includes(product.size) &&
               availabilityFilters.includes(product.availability) &&
               product.price <= maxPrice;
    });
    
    loadProducts(filteredProducts);
}

function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.commonName.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            loadProducts(filteredProducts);
        });
    }
}

function initializeSort() {
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortBy = this.value;
            let sortedProducts = [...products];
            
            switch(sortBy) {
                case 'name':
                    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                case 'price-low':
                    sortedProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    sortedProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'popularity':
                    // Simulate popularity sorting
                    sortedProducts.sort((a, b) => (b.id.length - a.id.length));
                    break;
            }
            
            loadProducts(sortedProducts);
        });
    }
}

function initializePriceRange() {
    const priceRange = document.getElementById('price-range');
    const priceDisplay = document.getElementById('price-display');
    
    if (priceRange && priceDisplay) {
        priceRange.addEventListener('input', function() {
            priceDisplay.textContent = `Up to $${this.value}`;
            applyFilters();
        });
    }
}

function initializeProductModals() {
    // View details buttons
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = this.dataset.product;
            showProductModal(productId);
        });
    });
    
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = this.dataset.product;
            const price = parseFloat(this.dataset.price);
            addToCart(productId, price);
        });
    });
}

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    
    if (modal && modalBody) {
        modalBody.innerHTML = `
            <div class="grid md:grid-cols-2 gap-8 p-8">
                <div>
                    <img src="${product.image}" alt="${product.name}" class="w-full h-auto rounded-lg">
                </div>
                <div>
                    <h2 class="font-crimson text-3xl font-bold text-charcoal mb-2">${product.name}</h2>
                    <p class="text-copper font-semibold mb-4">${product.commonName}</p>
                    <p class="text-slate mb-6">${product.description}</p>
                    
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="bg-sage/20 rounded-lg p-4">
                            <h4 class="font-semibold text-charcoal mb-1">Care Level</h4>
                            <p class="text-slate text-sm">${product.careLevel}</p>
                        </div>
                        <div class="bg-amber/20 rounded-lg p-4">
                            <h4 class="font-semibold text-charcoal mb-1">Lifespan</h4>
                            <p class="text-slate text-sm">${product.lifespan}</p>
                        </div>
                        <div class="bg-burgundy/20 rounded-lg p-4">
                            <h4 class="font-semibold text-charcoal mb-1">Temperament</h4>
                            <p class="text-slate text-sm">${product.temperament}</p>
                        </div>
                        <div class="bg-copper/20 rounded-lg p-4">
                            <h4 class="font-semibold text-charcoal mb-1">Price</h4>
                            <p class="text-slate text-sm font-bold">$${product.price}</p>
                        </div>
                    </div>
                    
                    <button class="w-full btn-primary text-white py-3 rounded-lg font-semibold add-to-cart-modal" 
                            data-product="${product.id}" data-price="${product.price}">
                        Add to Cart - $${product.price}
                    </button>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        
        // Add event listener to modal add to cart button
        modalBody.querySelector('.add-to-cart-modal').addEventListener('click', function() {
            addToCart(productId, product.price);
            modal.style.display = 'none';
        });
    }
}

// Care Page Initialization
function initializeCarePage() {
    initializeSpeciesSelector();
    initializeHabitatBuilder();
}

function initializeSpeciesSelector() {
    const speciesSelectors = document.querySelectorAll('.species-selector');
    const careContents = document.querySelectorAll('.care-content');
    
    speciesSelectors.forEach(selector => {
        selector.addEventListener('click', function() {
            const species = this.dataset.species;
            
            // Update active selector
            speciesSelectors.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            
            // Update active content
            careContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === species) {
                    content.classList.add('active');
                }
            });
        });
    });
}

function initializeHabitatBuilder() {
    const habitatCanvas = document.getElementById('habitat-canvas');
    const habitatItems = document.querySelectorAll('.habitat-item-selector');
    const clearBtn = document.getElementById('clear-habitat');
    const saveBtn = document.getElementById('save-habitat');
    
    if (!habitatCanvas) return;
    
    let draggedItem = null;
    
    // Make items draggable
    habitatItems.forEach(item => {
        item.addEventListener('click', function() {
            const itemType = this.dataset.item;
            addHabitatItem(itemType);
        });
    });
    
    // Clear habitat
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            habitatCanvas.innerHTML = '<div class="absolute inset-0 flex items-center justify-center text-slate/50"><p>Drag items from the palette to build your habitat</p></div>';
        });
    }
    
    // Save habitat design
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const items = habitatCanvas.querySelectorAll('.habitat-item');
            if (items.length === 0) {
                alert('Please add some items to your habitat first!');
                return;
            }
            
            // Simulate saving
            this.textContent = 'Saving...';
            setTimeout(() => {
                this.textContent = 'Save Design';
                alert('Habitat design saved successfully!');
            }, 1000);
        });
    }
    
    function addHabitatItem(itemType) {
        const canvasRect = habitatCanvas.getBoundingClientRect();
        const item = document.createElement('div');
        item.className = 'habitat-item absolute w-12 h-12 cursor-move';
        item.style.left = Math.random() * (canvasRect.width - 48) + 'px';
        item.style.top = Math.random() * (canvasRect.height - 48) + 'px';
        
        // Remove placeholder text
        const placeholder = habitatCanvas.querySelector('div');
        if (placeholder && placeholder.textContent.includes('Drag items')) {
            placeholder.remove();
        }
        
        // Set item appearance based on type
        switch(itemType) {
            case 'branch':
                item.innerHTML = '<div class="w-full h-full bg-copper rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg></div>';
                break;
            case 'plant':
                item.innerHTML = '<div class="w-full h-full bg-forest rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg></div>';
                break;
            case 'water-dish':
                item.innerHTML = '<div class="w-full h-full bg-burgundy rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg></div>';
                break;
            case 'hide':
                item.innerHTML = '<div class="w-full h-full bg-amber rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg></div>';
                break;
        }
        
        // Make item draggable
        item.addEventListener('mousedown', function(e) {
            draggedItem = this;
            const rect = this.getBoundingClientRect();
            const offsetX = e.clientX - rect.left;
            const offsetY = e.clientY - rect.top;
            
            function moveItem(e) {
                const canvasRect = habitatCanvas.getBoundingClientRect();
                const x = e.clientX - canvasRect.left - offsetX;
                const y = e.clientY - canvasRect.top - offsetY;
                
                draggedItem.style.left = Math.max(0, Math.min(x, canvasRect.width - 48)) + 'px';
                draggedItem.style.top = Math.max(0, Math.min(y, canvasRect.height - 48)) + 'px';
            }
            
            function stopMoving() {
                document.removeEventListener('mousemove', moveItem);
                document.removeEventListener('mouseup', stopMoving);
                draggedItem = null;
            }
            
            document.addEventListener('mousemove', moveItem);
            document.addEventListener('mouseup', stopMoving);
        });
        
        habitatCanvas.appendChild(item);
    }
}

// About Page Initialization
function initializeAboutPage() {
    // Initialize timeline animations
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.1 });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
}

// Common Features
function initializeCommonFeatures() {
    initializeCart();
    initializeModals();
    initializeNewsletterSignup();
}

function initializeCart() {
    // Cart toggle
    const cartToggle = document.getElementById('cart-toggle');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartToggle && cartSidebar) {
        cartToggle.addEventListener('click', function() {
            cartSidebar.classList.remove('translate-x-full');
            if (cartOverlay) cartOverlay.classList.remove('hidden');
        });
    }
    
    if (cartClose && cartSidebar) {
        cartClose.addEventListener('click', function() {
            cartSidebar.classList.add('translate-x-full');
            if (cartOverlay) cartOverlay.classList.add('hidden');
        });
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', function() {
            cartSidebar.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
        });
    }
}

function initializeModals() {
    // Product modal close
    const modal = document.getElementById('product-modal');
    const modalClose = document.querySelector('.modal-close');
    
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    if (modal) {
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

function initializeNewsletterSignup() {
    const newsletterForm = document.querySelector('form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                // Simulate newsletter signup
                const button = this.querySelector('button[type="submit"]');
                const originalText = button.textContent;
                button.textContent = 'Subscribing...';
                
                setTimeout(() => {
                    button.textContent = 'Subscribed!';
                    this.querySelector('input[type="email"]').value = '';
                    
                    setTimeout(() => {
                        button.textContent = originalText;
                    }, 2000);
                }, 1000);
            }
        });
    }
}

// Shopping Cart Functions
function addToCart(productId, price, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            commonName: product.commonName,
            price: price,
            image: product.image,
            quantity: quantity
        });
    }
    
    updateCartDisplay();
    saveCart();
    showCartNotification(product.name);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    saveCart();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
            saveCart();
        }
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update cart count badge
    if (cartCount) {
        if (totalItems > 0) {
            cartCount.textContent = totalItems;
            cartCount.classList.remove('hidden');
        } else {
            cartCount.classList.add('hidden');
        }
    }
    
    // Update cart total
    if (cartTotal) {
        cartTotal.textContent = `$${totalPrice}`;
    }
    
    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-slate text-center">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="flex items-center space-x-4 mb-4 p-4 border border-gray-200 rounded-lg">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover">
                    <div class="flex-1">
                        <h4 class="font-semibold text-charcoal">${item.name}</h4>
                        <p class="text-slate text-sm">${item.commonName}</p>
                        <p class="text-copper font-semibold">$${item.price}</p>
                    </div>
                    <div class="flex items-center space-x-2">
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" 
                                class="w-8 h-8 bg-slate text-white rounded-full flex items-center justify-center">-</button>
                        <span class="w-8 text-center">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" 
                                class="w-8 h-8 bg-copper text-white rounded-full flex items-center justify-center">+</button>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" 
                            class="text-red-500 hover:text-red-700">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            `).join('');
        }
    }
}

function saveCart() {
    localStorage.setItem('arachnoboutique-cart', JSON.stringify(cart));
}

function showCartNotification(productName) {
    // Create and show a notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-copper text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.innerHTML = `
        <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Added ${productName} to cart!
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll Animations
function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Utility Functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Make functions globally available
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;