// -------------------------------------------------------------
// KiddyLand Toy Shop Application Logic
// -------------------------------------------------------------

// 1. Product Database
const products = [
    {
        id: 1,
        name: "ตัวต่อเลโก้บล็อกก่อสร้างชุดจัมโบ้",
        category: "blocks",
        categoryTh: "ตัวต่อ",
        price: 290,
        color: "แดง",
        shape: "ลูกบาศก์",
        image: "assets/images/toy-blocks.png",
        description: "ตัวต่อเลโก้ขนาดใหญ่สีสันสดใส ผลิตจากพลาสติกเนื้อหนา ปลอดสารพิษ ช่วยเสริมสร้างความคิดสร้างสรรค์ มิติสัมพันธ์ และฝึกประสานงานระหว่างมือและสายตา เหมาะสำหรับเด็กอายุ 2 ปีขึ้นไป"
    },
    {
        id: 2,
        name: "ตัวต่อยานอวกาศกู้ภัยอินเตอร์สเตลลาร์",
        category: "blocks",
        categoryTh: "ตัวต่อ",
        price: 350,
        color: "น้ำเงิน",
        shape: "ลูกบาศก์",
        image: "assets/images/toy-blocks.png",
        description: "ชุดตัวต่อธีมยานอวกาศพร้อมห้องสั่งการ ช่วยกระตุ้นจินตนาการเกี่ยวกับการสำรวจจักรวาล ประกอบง่าย แข็งแรงทนทาน สีสันสดใสสวยงาม"
    },
    {
        id: 3,
        name: "หอคอยบล็อกตัวต่อทรงกระบอกสีรุ้ง",
        category: "blocks",
        categoryTh: "ตัวต่อ",
        price: 420,
        color: "เหลือง",
        shape: "ทรงกระบอก",
        image: "assets/images/toy-blocks.png",
        description: "ตัวต่อรูปแบบทรงกระบอกแนวตั้ง ช่วยสอนเด็กเรื่องขนาด การทรงตัว และลำดับชั้นความสูงต่ำได้อย่างสนุกสนาน สีเหลืองสดใสสะดุดตา"
    },
    {
        id: 4,
        name: "ตัวต่อดับเพลิงพาสทัฟไซส์มินิ",
        category: "blocks",
        categoryTh: "ตัวต่อ",
        price: 490,
        color: "แดง",
        shape: "ทรงกระบอก",
        image: "assets/images/toy-blocks.png",
        description: "ชุดตัวต่อเพื่อต่อเป็นสถานีและรถดับเพลิง มาพร้อมตัวละครนักดับเพลิงและหัวฉีดรูปทรงกระบอก ช่วยส่งเสริมพัฒนาการด้านการเล่าเรื่องและการเล่นบทบาทสมมติ"
    },
    {
        id: 5,
        name: "บล็อกไม้เรขาคณิตธรรมชาติขัดเนียน",
        category: "wooden",
        categoryTh: "บล็อกไม้",
        price: 590,
        color: "ไม้ธรรมชาติ",
        shape: "สี่เหลี่ยม",
        image: "assets/images/toy-wood.png",
        description: "ของเล่นคลาสสิกทำจากเนื้อไม้จริง 100% ปราศจากสารเคมี ขัดขอบมนเนียนเรียบไร้เสี้ยน โชว์ลายไม้ธรรมชาติสวยงาม เหมาะสำหรับสมาธิและการประสานสายตา"
    },
    {
        id: 6,
        name: "บล็อกไม้สถาปนิกน้อยเฉดสีพาสเทล",
        category: "wooden",
        categoryTh: "บล็อกไม้",
        price: 650,
        color: "พาสเทล",
        shape: "สามเหลี่ยม",
        image: "assets/images/toy-wood.png",
        description: "บล็อกไม้รูปทรงเรขาคณิตสามเหลี่ยมหลังคาบ้าน ระบายด้วยสีน้ำพาสเทลไร้สารพิษ (Non-toxic) ช่วยกระตุ้นการรับรู้สีสันและการทำงานประสานกันของกล้ามเนื้อมัดเล็ก"
    },
    {
        id: 7,
        name: "ชุดสร้างปราสาทบล็อกไม้พรีเมียมสีหวาน",
        category: "wooden",
        categoryTh: "บล็อกไม้",
        price: 720,
        color: "พาสเทล",
        shape: "สี่เหลี่ยม",
        image: "assets/images/toy-wood.png",
        description: "สร้างปราสาทในฝันของคุณด้วยบล็อกไม้รูปทรงกล่องและสี่เหลี่ยมผืนผ้า สีพาสเทลสุดพรีเมียม ผิวเรียบละมุนมือ แข็งแรงทนทานและส่งต่อเป็นมรดกได้"
    },
    {
        id: 8,
        name: "รถลากบล็อกไม้ทรงเรขาคณิตเสริมการเรียนรู้",
        category: "wooden",
        categoryTh: "บล็อกไม้",
        price: 480,
        color: "ไม้ธรรมชาติ",
        shape: "สามเหลี่ยม",
        image: "assets/images/toy-wood.png",
        description: "รถลากจูงไม้พร้อมช่องหยอดบล็อกไม้รูปทรงต่างๆ ช่วยให้เด็กสนุกไปกับการจับคู่รูปทรงและการฝึกเดินลากจูง ผลิตจากไม้ธรรมชาติ แข็งแรงทนทาน"
    },
    {
        id: 9,
        name: "สกุชชี่ปังปอนด์ยักษ์ นุ่มฟูสโลว์สุดๆ",
        category: "squishy",
        categoryTh: "สกุชชี่",
        price: 120,
        color: "เหลือง",
        shape: "ขนมปัง",
        image: "assets/images/toy-squishy.png",
        description: "สกุชชี่รูปขนมปังปอนด์กลิ่นหอมนมสดอ่อนๆ เนื้อละเอียดนุ่มมือ บีบแล้วค่อยๆ ฟูคืนตัวอย่างช้าๆ (Slow rising) ของเล่นแก้เครียดและบริหารข้อมือชั้นดี"
    },
    {
        id: 10,
        name: "สกุชชี่อุ้งเท้าน้องแมว สีชมพูพาสเทลแสนหวาน",
        category: "squishy",
        categoryTh: "สกุชชี่",
        price: 150,
        color: "ชมพู",
        shape: "แมว",
        image: "assets/images/toy-squishy.png",
        description: "สกุชชี่อุ้งเท้าน้องแมวสุดคิ้วท์ นิ่มมือบีบฟินสุดๆ สีชมพูหวานประดับลายหัวใจ ขนาดพกพาสะดวก นำไปห้อยกระเป๋าหรือตกแต่งโต๊ะเขียนหนังสือได้"
    },
    {
        id: 11,
        name: "สกุชชี่ครัวซองต์เนยสดอบใหม่ หอมละมุน",
        category: "squishy",
        categoryTh: "สกุชชี่",
        price: 130,
        color: "เหลือง",
        shape: "ขนมปัง",
        image: "assets/images/toy-squishy.png",
        description: "จำลองครัวซองต์สีเหลืองทอง อบอวลด้วยกลิ่นเนยอ่อนๆ บีบแล้วคืนตัวนุ่มนวล ช่วยคลายความเครียดสะสมสำหรับเด็กและผู้ใหญ่"
    },
    {
        id: 12,
        name: "สกุชชี่น้องแมวหลับปุ๋ยบนเบาะรองนุ่ม",
        category: "squishy",
        categoryTh: "สกุชชี่",
        price: 160,
        color: "ชมพู",
        shape: "แมว",
        image: "assets/images/toy-squishy.png",
        description: "น้องแมวนอนหลับน่าเอ็นดู ผลิตจากโฟม PU นุ่มหนืดคุณภาพสูงทนต่อการบีบเค้น ปลอดภัยต่อเด็กๆ กลิ่นหอมผลไม้สดชื่น"
    },
    {
        id: 13,
        name: "ตุ๊กตาหมีเทดดี้กอดอุ่น สีช็อกโกแลต",
        category: "doll",
        categoryTh: "ตุ๊กตา",
        price: 390,
        color: "น้ำตาล",
        shape: "หมี",
        image: "assets/images/toy-doll.png",
        description: "เพื่อนคู่ยากยามค่ำคืน ตุ๊กตาหมีเทดดี้สีน้ำตาลขนนุ่มฟูละเอียด น่ากอดอย่างยิ่ง ตัดเย็บประณีต แน่นหนา ไม่หลุดลุ่ยง่าย เหมาะสำหรับเป็นของขวัญวันเกิด"
    },
    {
        id: 14,
        name: "ตุ๊กตากระต่ายหูยาวปุยเมฆ สีขาวนวล",
        category: "doll",
        categoryTh: "ตุ๊กตา",
        price: 450,
        color: "ขาว",
        shape: "กระต่าย",
        image: "assets/images/toy-doll.png",
        description: "ตุ๊กตากระต่ายหูยาวสีขาวสะอาดตา ขนสัมผัสนุ่มลื่นพิเศษประดุจปุยฝ้าย ปลอดภัยสำหรับผิวบอบบางของทารก ซักทำความสะอาดง่ายโดยไม่เสียทรง"
    },
    {
        id: 15,
        name: "ตุ๊กตาหมีขาวขั้วโลกเหนือนุ่มนิ่มพรีเมียม",
        category: "doll",
        categoryTh: "ตุ๊กตา",
        price: 420,
        color: "ขาว",
        shape: "หมี",
        image: "assets/images/toy-doll.png",
        description: "ตุ๊กตาหมีขาวตัวใหญ่สัมผัสนุ่มเด้งสไตล์ญี่ปุ่น ยืดหยุ่นดีเยี่ยม เหมาะสำหรับใช้หนุนนอน กอดเล่น หรือตั้งโชว์ตกแต่งห้องนอนให้ดูอบอุ่น"
    },
    {
        id: 16,
        name: "ตุ๊กตากระต่ายเนยสวีทตี้หูโบว์ สีครีมน้ำตาล",
        category: "doll",
        categoryTh: "ตุ๊กตา",
        price: 480,
        color: "น้ำตาล",
        shape: "กระต่าย",
        image: "assets/images/toy-doll.png",
        description: "ตุ๊กตากระต่ายน้อยสุดน่ารักสีน้ำตาลอ่อนประดับโบว์ลายตาราง คัดสรรวัสดุด้านในเป็นใยสังเคราะห์พรีเมียม ไม่ยุบตัว แข็งแรงและนุ่มนิ่มสุดขีด"
    }
];

// 2. Application State
let cart = JSON.parse(localStorage.getItem('kiddyland_cart')) || [];
let activeFilters = {
    category: null,
    color: null,
    shape: null
};
let selectedProductForDetail = null;

// 3. Document Element Selectors
const productGrid = document.getElementById('product-grid');
const filterStatusBar = document.getElementById('filter-status-bar');
const activeFiltersList = document.getElementById('active-filters-list');
const clearFiltersBtn = document.getElementById('clear-filters-btn');
const cartCount = document.getElementById('cart-count');
const cartDrawerCount = document.getElementById('cart-drawer-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartItemsContainer = document.getElementById('cart-items-container');

// Modals & Drawers
const detailModal = document.getElementById('detail-modal');
const memberModal = document.getElementById('member-modal');
const cartDrawer = document.getElementById('cart-drawer');

// Mobile Navigation
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');

// Modal Elements
const modalProductImg = document.getElementById('modal-product-img');
const modalProductCat = document.getElementById('modal-product-cat');
const modalProductTitle = document.getElementById('modal-product-title');
const modalProductPrice = document.getElementById('modal-product-price');
const modalProductDesc = document.getElementById('modal-product-desc');
const modalProductColor = document.getElementById('modal-product-color');
const modalProductShape = document.getElementById('modal-product-shape');
const qtyInput = document.getElementById('qty-input');
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus = document.getElementById('qty-plus');
const modalAddToCart = document.getElementById('modal-add-to-cart');

// -------------------------------------------------------------
// Core Initialization & Rendering
// -------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// Render the product grid based on current filters
function renderProducts() {
    // Filter the items list
    const filteredProducts = products.filter(product => {
        if (activeFilters.category && product.category !== activeFilters.category) return false;
        if (activeFilters.color && product.color !== activeFilters.color) return false;
        if (activeFilters.shape && product.shape !== activeFilters.shape) return false;
        return true;
    });

    // Clear grid
    productGrid.innerHTML = '';

    // Show filtered cards
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="no-products-state">
                <p>😔 ไม่พบของเล่นตรงกับความต้องการของคุณ ลองเลือกดูแบบอื่นนะจ๊ะ</p>
                <button class="btn btn-primary" onclick="clearAllFilters()">แสดงสินค้าทั้งหมด</button>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <span class="product-badge">มาใหม่!</span>
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-body">
                <span class="product-cat">${product.categoryTh}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-attributes">
                    <span class="attr-tag">🎨 ${product.color}</span>
                    <span class="attr-tag">📐 ${product.shape}</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">฿${product.price.toLocaleString()}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-detail" data-id="${product.id}">ดูรายละเอียด</button>
                    <button class="btn-add-cart" data-id="${product.id}">ใส่ตะกร้า</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });

    updateFilterBarUI();
}

// -------------------------------------------------------------
// Filters & Search Logic
// -------------------------------------------------------------

function setFilter(type, value) {
    activeFilters[type] = value;
    renderProducts();
    // Scroll to products section if not already in view
    document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
}

function removeFilter(type) {
    activeFilters[type] = null;
    renderProducts();
}

function clearAllFilters() {
    activeFilters.category = null;
    activeFilters.color = null;
    activeFilters.shape = null;
    renderProducts();
}

// Update filter status tags container
function updateFilterBarUI() {
    const hasFilters = activeFilters.category || activeFilters.color || activeFilters.shape;
    
    if (!hasFilters) {
        filterStatusBar.style.display = 'none';
        return;
    }

    filterStatusBar.style.display = 'block';
    activeFiltersList.innerHTML = '';

    const catMapping = {
        blocks: 'ตัวต่อ',
        wooden: 'บล็อกไม้',
        squishy: 'สกุชชี่',
        doll: 'ตุ๊กตา'
    };

    if (activeFilters.category) {
        createFilterTag('หมวดหมู่', catMapping[activeFilters.category], 'category');
    }
    if (activeFilters.color) {
        createFilterTag('สี', activeFilters.color, 'color');
    }
    if (activeFilters.shape) {
        createFilterTag('รูปทรง', activeFilters.shape, 'shape');
    }
}

function createFilterTag(label, value, type) {
    const tag = document.createElement('div');
    tag.className = 'filter-tag';
    tag.innerHTML = `
        <span>${label}: <strong>${value}</strong></span>
        <button aria-label="ลบฟิลเตอร์ ${value}" data-filter-type="${type}">&times;</button>
    `;
    // Add close action
    tag.querySelector('button').addEventListener('click', () => {
        removeFilter(type);
    });
    activeFiltersList.appendChild(tag);
}

// -------------------------------------------------------------
// Shopping Cart Operations
// -------------------------------------------------------------

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            color: product.color,
            shape: product.shape,
            categoryTh: product.categoryTh,
            quantity: quantity
        });
    }

    // Save and Update
    saveCart();
    updateCartUI();
    
    // Auto open cart drawer as visual confirmation
    openDrawer(cartDrawer);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('kiddyland_cart', JSON.stringify(cart));
}

// Render dynamic items list in drawer & update totals
function updateCartUI() {
    // Count total quantities
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;
    cartDrawerCount.textContent = totalCount;

    // Calculate total price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = `฿${totalPrice.toLocaleString()}`;

    // Render items list
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-state">
                <div class="empty-cart-icon">🛒</div>
                <p>ยังไม่มีของในตะกร้าเลยจ้า</p>
                <button class="btn btn-primary" id="drawer-start-shopping">เริ่มช้อปเลย!</button>
            </div>
        `;
        document.getElementById('drawer-start-shopping')?.addEventListener('click', () => {
            closeDrawer(cartDrawer);
            document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
        });
        return;
    }

    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-meta">🎨 สี ${item.color} | 📐 ทรง ${item.shape}</div>
                <div class="cart-item-price">฿${(item.price * item.quantity).toLocaleString()}</div>
                <div class="cart-item-qty-control">
                    <button class="btn-qty-dec" data-id="${item.id}">−</button>
                    <input type="number" class="input-qty" value="${item.quantity}" data-id="${item.id}" min="1">
                    <button class="btn-qty-inc" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="cart-item-delete" data-id="${item.id}" aria-label="ลบสินค้าออกจากตะกร้า">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
        `;
        
        // Event handling for items controls inside drawer
        itemEl.querySelector('.btn-qty-dec').addEventListener('click', () => {
            updateCartQuantity(item.id, item.quantity - 1);
        });

        itemEl.querySelector('.btn-qty-inc').addEventListener('click', () => {
            updateCartQuantity(item.id, item.quantity + 1);
        });

        itemEl.querySelector('.input-qty').addEventListener('change', (e) => {
            updateCartQuantity(item.id, parseInt(e.target.value) || 1);
        });

        itemEl.querySelector('.cart-item-delete').addEventListener('click', () => {
            removeFromCart(item.id);
        });

        cartItemsContainer.appendChild(itemEl);
    });
}

// -------------------------------------------------------------
// Modals & Drawer State Handlers
// -------------------------------------------------------------

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function openDrawer(drawer) {
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDrawer(drawer) {
    drawer.classList.remove('active');
    document.body.style.overflow = '';
}

// Show detailed popup of the toy
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    selectedProductForDetail = product;
    qtyInput.value = 1;

    // Fill elements
    modalProductImg.src = product.image;
    modalProductImg.alt = product.name;
    modalProductCat.textContent = product.categoryTh;
    modalProductTitle.textContent = product.name;
    modalProductPrice.textContent = `฿${product.price.toLocaleString()}`;
    modalProductDesc.textContent = product.description;
    modalProductColor.textContent = product.color;
    modalProductShape.textContent = product.shape;

    openModal(detailModal);
}

// -------------------------------------------------------------
// Event Listeners Setup
// -------------------------------------------------------------

function setupEventListeners() {
    
    // Toggle Mobile Navigation
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Mobile navigation links click behavior (toggle submenus on mobile)
    const navDropdowns = document.querySelectorAll('.nav-item.dropdown');
    navDropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('open');
            } else {
                // If on desktop, filter directly by category clicking the main link
                const category = link.getAttribute('data-category');
                if (category) {
                    clearAllFilters();
                    setFilter('category', category);
                }
            }
        });
    });

    // Header logo click action: resets all views and scroll to top
    document.getElementById('logo-brand').addEventListener('click', (e) => {
        e.preventDefault();
        clearAllFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Submenu links inside dropdown menus
    const filterLinks = document.querySelectorAll('[data-filter-type]');
    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // prevent closing elements incorrectly
            
            const filterType = link.getAttribute('data-filter-type');
            const filterVal = link.getAttribute('data-filter-val');
            const cat = link.getAttribute('data-filter-cat');

            // Apply category + subfilter color or shape
            clearAllFilters();
            if (cat) {
                activeFilters.category = cat;
            }
            setFilter(filterType, filterVal);
            
            // Close mobile menu if active
            navMenu.classList.remove('active');
            navDropdowns.forEach(d => d.classList.remove('open'));
        });
    });

    // Footer links filtering
    const footerLinks = document.querySelectorAll('[data-footer-cat]');
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = link.getAttribute('data-footer-cat');
            clearAllFilters();
            setFilter('category', cat);
        });
    });

    // Handle button clicks in product card dynamically via delegation
    productGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-detail')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            showProductDetail(id);
        } else if (e.target.classList.contains('btn-add-cart')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            addToCart(id, 1);
        }
    });

    // Search bar / clear actions
    clearFiltersBtn.addEventListener('click', () => {
        clearAllFilters();
    });

    // Modal Control: Details
    document.getElementById('close-detail-modal').addEventListener('click', () => {
        closeModal(detailModal);
    });
    document.getElementById('detail-backdrop').addEventListener('click', () => {
        closeModal(detailModal);
    });

    // Detail Modal actions (Quantity Adjustments)
    qtyMinus.addEventListener('click', () => {
        const val = parseInt(qtyInput.value) || 1;
        qtyInput.value = Math.max(1, val - 1);
    });
    qtyPlus.addEventListener('click', () => {
        const val = parseInt(qtyInput.value) || 1;
        qtyInput.value = Math.min(99, val + 1);
    });
    qtyInput.addEventListener('change', () => {
        const val = parseInt(qtyInput.value) || 1;
        qtyInput.value = Math.max(1, Math.min(99, val));
    });

    modalAddToCart.addEventListener('click', () => {
        if (selectedProductForDetail) {
            const qty = parseInt(qtyInput.value) || 1;
            addToCart(selectedProductForDetail.id, qty);
            closeModal(detailModal);
        }
    });

    // Cart Drawer Toggle
    const cartToggleBtns = document.querySelectorAll('.cart-toggle');
    cartToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            openDrawer(cartDrawer);
            // Close mobile navigation menu if open
            navMenu.classList.remove('active');
        });
    });
    document.getElementById('close-cart-drawer').addEventListener('click', () => {
        closeDrawer(cartDrawer);
    });
    document.getElementById('cart-backdrop').addEventListener('click', () => {
        closeDrawer(cartDrawer);
    });

    // Member Modal Controls
    document.getElementById('member-btn').addEventListener('click', () => {
        openModal(memberModal);
        navMenu.classList.remove('active');
    });
    document.getElementById('close-member-modal').addEventListener('click', () => {
        closeModal(memberModal);
    });
    document.getElementById('member-backdrop').addEventListener('click', () => {
        closeModal(memberModal);
    });

    // Checkout operation Simulation
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('ตะกร้าของคุณยังว่างอยู่เลยจ้า! เลือกช้อปของเล่นกันก่อนนะ');
            return;
        }
        
        let summary = "--- ใบสั่งซื้อของเล่น KiddyLand ---\n\n";
        cart.forEach(item => {
            summary += `• ${item.name} (${item.quantity} ชิ้น) - ฿${(item.price * item.quantity).toLocaleString()}\n`;
        });
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        summary += `\nยอดรวมสุทธิ: ฿${totalPrice.toLocaleString()}\n\nคุณต้องการยืนยันการทำรายการสั่งซื้อนี้ใช่หรือไม่?`;

        if (confirm(summary)) {
            alert('🎉 สั่งซื้อของเล่นสำเร็จแล้วจ้า! ทางร้านจะจัดเตรียมพัสดุและจัดส่งให้เร็วที่สุด ขอบคุณที่ใช้บริการ KiddyLand ค่ะ 🧸');
            cart = [];
            saveCart();
            updateCartUI();
            closeDrawer(cartDrawer);
        }
    });
}
