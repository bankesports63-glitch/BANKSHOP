// --- 1. PRODUCT DATA (ข้อมูลสินค้าพร้อมรูปภาพจากเน็ต) ---
const products = [
    // รูปภาพหนังแท้ / สีแดง
    { id: 1, name: "Breaker King Pro", brand: "Breaker", price: 1790, description: "รองเท้าฟุตซอลระดับท็อปหนังแท้ ให้ความรู้สึกสัมผัสบอลที่ดีเยี่ยม", image: "https://www.breaker-shoes.com/wp-content/uploads/2025/03/CM-016_BLUE_%E0%B8%84%E0%B8%B9%E0%B9%88-300x300.jpg", sku: "BK-PRO-R", stock: 15 },
    // รูปภาพโมเดิร์น / น้ำหนักเบา
    { id: 2, name: "Pan Vigor X", brand: "Pan", price: 1250, description: "รองเท้าฟุตซอลหนัง PU น้ำหนักเบา ยึดเกาะพื้นได้ดี", image: "https://pan-thailand.com/cdn/shop/files/APF14PB_4ImageBGWhite_567c6232-d3a4-4eea-9511-3065c3a142af.jpg?v=1716787879&width=713", sku: "PV-VX-BL", stock: 22 },
    // รูปภาพคลาสสิก / สีขาว
    { id: 3, name: "Adidas Top Sala", brand: "Adidas", price: 2990, description: "ดีไซน์คลาสสิกของ Adidas ระบายอากาศได้ดีเยี่ยม เหมาะกับการเล่นในร่ม", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd604080?w=250&h=200&fit=crop&q=80", sku: "AD-TS-WH", stock: 8 },
    // รูปภาพสตรีท / สีเข้ม
    { id: 4, name: "Nike Street Gato", brand: "Nike", price: 2100, description: "รองเท้าสตรีทฟุตบอลผสมผสานดีไซน์ทันสมัยและความทนทาน", image: "https://images.unsplash.com/photo-1525966222134-fcfa970e51c8?w=250&h=200&fit=crop&q=80", sku: "NK-SG-GR", stock: 30 },
    // รูปภาพราคาประหยัด / ทนทาน
    { id: 5, name: "Breaker X-Terminator", brand: "Breaker", price: 990, description: "รองเท้าฟุตซอลราคาประหยัด คุ้มค่า ทนทานต่อการใช้งานหนัก", image: "https://images.unsplash.com/photo-1595156641774-8b63489e249e?w=250&h=200&fit=crop&q=80", sku: "BK-XT-GN", stock: 45 },
    // รูปภาพคุณภาพสูง / เน้นการยิง
    { id: 6, name: "Mizuno Sala Premium", brand: "Mizuno", price: 3490, description: "รองเท้าที่เน้นความสบายและความแม่นยำในการยิงประตู", image: "https://images.unsplash.com/photo-1518002171978-659f81f185f4?w=250&h=200&fit=crop&q=80", sku: "MZ-SP-YE", stock: 5 },
    // รูปภาพสีสดใส / พัฒนาใหม่
    { id: 7, name: "Pan Balanca Evo", brand: "Pan", price: 1890, description: "รุ่นยอดนิยมที่ถูกพัฒนาให้มีน้ำหนักเบาและกระชับเท้ามากขึ้น", image: "https://images.unsplash.com/photo-1560769629-9fa2a5a544be?w=250&h=200&fit=crop&q=80", sku: "PV-BE-YL", stock: 18 },
    // รูปภาพรองเท้าควบคุมบอล / สีดำเข้ม
    { id: 8, name: "Adidas Predator 24", brand: "Adidas", price: 3500, description: "รองเท้าสำหรับผู้เล่นที่ต้องการการควบคุมบอลสูงสุด ด้วยเทคโนโลยี Demonscale", image: "https://images.unsplash.com/photo-1582266858223-1c86d8a264a9?w=250&h=200&fit=crop&q=80", sku: "AD-PR-BK", stock: 10 },
    // รูปภาพรองเท้าความเร็ว / สีสว่าง
    { id: 9, name: "Nike Mercurial Vapor", brand: "Nike", price: 4200, description: "สุดยอดความเร็ว น้ำหนักเบาที่สุด เหมาะสำหรับเกมรุกที่เน้นสปีด", image: "https://images.unsplash.com/photo-1520699047926-2a7e71c6628b?w=250&h=200&fit=crop&q=80", sku: "NK-MV-RD", stock: 12 },
    // รูปภาพรุ่นใหม่ / สีส้ม
    { id: 10, name: "Breaker Matrix 7", brand: "Breaker", price: 1350, description: "รุ่นใหม่ล่าสุดของ Breaker เน้นความทนทานและราคาเข้าถึงง่าย", image: "https://images.unsplash.com/photo-1527719363073-77d24275f148?w=250&h=200&fit=crop&q=80", sku: "BK-M7-OR", stock: 25 },
];

// --- 2. STATE MANAGEMENT & INITIALIZATION ---
let currentCart = JSON.parse(localStorage.getItem('bankshop_cart')) || []; 
let currentProduct = null;
let currentProducts = [...products]; 

// DOM Elements 
const cartCountEl = document.getElementById('cartCount');
const productGridEl = document.getElementById('productGrid');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutAmountEl = document.getElementById('checkoutAmount');
const noProductFoundEl = document.getElementById('noProductFound');
const cartItemsEl = document.getElementById('cartItems');

// Filter/Sort Elements 
const brandFilterEl = document.getElementById('brandFilter');
const priceFilterEl = document.getElementById('priceFilter');
const sortByEl = document.getElementById('sortBy');
const searchEl = document.getElementById('search');

// Modal Elements 
const productModal = document.getElementById('productModal');
const cartModal = document.getElementById('cartModal');
const checkoutModal = document.getElementById('checkoutModal');

// --- 3. CORE FUNCTIONS ---

// ฟังก์ชันวาดแค็ตตาล็อกสินค้า (เหมือนในลิงก์)
function renderCatalog() {
    productGridEl.innerHTML = ''; 
    
    if (currentProducts.length === 0) {
        noProductFoundEl.classList.remove('hidden');
        return;
    } else {
        noProductFoundEl.classList.add('hidden');
    }

    currentProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-id', product.id);
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="info">
                <h4>${product.name}</h4>
                <div class="price">${product.price.toLocaleString('th-TH')} บาท</div>
                <small>${product.brand}</small>
            </div>
        `;
        card.addEventListener('click', () => openProductModal(product.id));
        productGridEl.appendChild(card);
    });
}

// สร้างตัวเลือกใน Filter
function populateBrandFilter() {
    const brands = [...new Set(products.map(p => p.brand))].sort();
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandFilterEl.appendChild(option);
    });
}

// ฟังก์ชันหลักที่ทำให้เว็บเสถียร (กรอง + ค้นหา + จัดเรียง)
function applyFiltersAndSort() {
    let filtered = [...products];

    // 1. Search Filter (ค้นหา)
    const searchTerm = searchEl.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.brand.toLowerCase().includes(searchTerm)
        );
    }

    // 2. Brand Filter (กรองตามแบรนด์)
    const selectedBrand = brandFilterEl.value;
    if (selectedBrand) {
        filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    // 3. Price Filter (กรองตามราคา)
    const selectedPriceRange = priceFilterEl.value;
    if (selectedPriceRange) {
        const [min, max] = selectedPriceRange.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    // 4. Sorting (จัดเรียง)
    const sortBy = sortByEl.value;
    switch (sortBy) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name, 'th'));
            break;
        case 'new':
        default:
            break; 
    }

    currentProducts = filtered;
    renderCatalog();
}

// --- 4. CART FUNCTIONS ---

function updateCartCount() {
    const count = currentCart.reduce((total, item) => total + item.qty, 0);
    cartCountEl.textContent = count;
}

function calculateCartTotal() {
    return currentCart.reduce((total, item) => total + (item.price * item.qty), 0);
}

// บันทึกตะกร้าลงเครื่อง (ทำให้เสถียร)
function saveCart() {
    localStorage.setItem('bankshop_cart', JSON.stringify(currentCart));
}

function addToCart(product, qty) {
    const existingItemIndex = currentCart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
        currentCart[existingItemIndex].qty += qty;
    } else {
        currentCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: qty
        });
    }

    saveCart();
    updateCartCount();
    alert(`เพิ่ม ${qty} x ${product.name} ลงในตะกร้าแล้ว!`);
}

function removeFromCart(productId) {
    currentCart = currentCart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function renderCart() {
    const total = calculateCartTotal();
    cartTotalEl.textContent = total.toLocaleString('th-TH');
    checkoutAmountEl.textContent = total.toLocaleString('th-TH');

    if (currentCart.length === 0) {
        cartItemsEl.innerHTML = '<p style="text-align:center; padding: 20px;">ตะกร้าว่างเปล่า</p>';
        return;
    }
    
    let cartHTML = '';
    currentCart.forEach(item => {
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-details">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <strong>${item.name}</strong> 
                        <div>${item.price.toLocaleString('th-TH')} x ${item.qty} ชิ้น</div>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <strong style="margin-right: 15px;">รวม: ${(item.price * item.qty).toLocaleString('th-TH')} บาท</strong>
                    <button class="remove-btn" data-id="${item.id}">ลบ</button>
                </div>
            </div>
        `;
    });
    cartItemsEl.innerHTML = cartHTML; 

    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// --- 5. MODAL & SLIDESHOW FUNCTIONS ---

// เปิด Modal (หน้าต่าง Pop-up) ดูรายละเอียดสินค้า
function openProductModal(id) {
    currentProduct = products.find(p => p.id === id);
    if (!currentProduct) return;

    document.getElementById('modalImg').src = currentProduct.image;
    document.getElementById('modalTitle').textContent = currentProduct.name;
    document.getElementById('modalPrice').textContent = `${currentProduct.price.toLocaleString('th-TH')} บาท`;
    document.getElementById('modalDesc').textContent = currentProduct.description;
    document.getElementById('modalStock').textContent = `ในสต็อก: ${currentProduct.stock} ชิ้น`;
    document.getElementById('modalSKU').textContent = currentProduct.sku;
    document.getElementById('qty').value = 1; 

    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.onclick = () => {
        const qty = parseInt(document.getElementById('qty').value);
        if (qty > 0 && qty <= currentProduct.stock) {
            addToCart(currentProduct, qty);
            productModal.classList.add('hidden'); 
        } else if (qty > currentProduct.stock) {
            alert(`สินค้าในสต็อกมีเพียง ${currentProduct.stock} ชิ้น`);
        }
    };

    productModal.classList.remove('hidden');
}

function closeModals() {
    productModal.classList.add('hidden');
    cartModal.classList.add('hidden');
    checkoutModal.classList.add('hidden');
}

function openCartModal() {
    renderCart(); 
    cartModal.classList.remove('hidden');
}

function openCheckoutModal() {
    const total = calculateCartTotal();
    if (total === 0) {
        alert("กรุณาเพิ่มสินค้าในตะกร้าก่อนชำระเงิน");
        return;
    }
    document.getElementById('checkoutAmount').textContent = total.toLocaleString('th-TH');
    cartModal.classList.add('hidden');
    checkoutModal.classList.remove('hidden');
}

function startSlideshow() {
    const slides = document.querySelectorAll('.hero .slides img');
    if (slides.length === 0) return; 
    let currentSlide = 0;

    slides[currentSlide].classList.add('active'); 

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000); 
}

// --- 6. EVENT LISTENERS AND INITIALIZATION ---
// จุดเริ่มต้นการทำงานของเว็บ
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial setup
    populateBrandFilter();
    applyFiltersAndSort();
    updateCartCount();
    startSlideshow();

    // 2. Filter/Search Event Listeners
    brandFilterEl.addEventListener('change', applyFiltersAndSort);
    priceFilterEl.addEventListener('change', applyFiltersAndSort);
    sortByEl.addEventListener('change', applyFiltersAndSort);
    searchEl.addEventListener('input', applyFiltersAndSort); // ค้นหาทันทีที่พิมพ์

    // 3. Modal Controls
    document.getElementById('openCart').addEventListener('click', openCartModal);

    document.getElementById('closeProduct').addEventListener('click', closeModals);
    document.getElementById('closeCart').addEventListener('click', closeModals);
    document.getElementById('closeCheckout').addEventListener('click', closeModals);
    
    // Clicking outside modal to close
    [productModal, cartModal, checkoutModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModals();
            }
        });
    });

    // 4. Checkout Process
    document.getElementById('checkoutBtn').addEventListener('click', openCheckoutModal);
    document.getElementById('confirmPaid').addEventListener('click', () => {
        alert("ขอบคุณสำหรับการแจ้งชำระเงิน! กรุณาส่งสลิปมาที่ LINE: @bankshop เพื่อยืนยันคำสั่งซื้อ (ระบบจะล้างตะกร้าสินค้า)");
        currentCart = [];
        saveCart();
        updateCartCount();
        closeModals();
        renderCart(); 
    });
});