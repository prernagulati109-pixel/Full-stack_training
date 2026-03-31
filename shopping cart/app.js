const products = [
    { id: 1, name: 'Mobile', price: 28000, image: 'https://m.media-amazon.com/images/I/61TLDQrtEOL._SL1500_.jpg' },
    { id: 2, name: 'Laptop', price: 78000, image: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6425/6425056_rd.jpg' },
    { id: 3, name: 'Headphones', price: 1000, image: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572447_sd.jpg' },
    { id: 4, name: 'Tablet', price: 65000, image: 'https://tse1.mm.bing.net/th/id/OIP.7rH5nwp1-pK8bqkOwUeJFwHaGY?pid=Api&P=0&h=180' },
    { id: 5, name: 'Smartwatch', price: 1500, image: 'https://m.media-amazon.com/images/I/61icsCcbdKL._SL1500_.jpg' },
    { id: 6, name: "iphone SE", price: 15000, image: "https://freepngimg.com/save/21604-smartphone-transparent-background/460x460" },
    { id: 7, name: "Laptop", price: 55000, image: "https://png.pngtree.com/png-vector/20250522/ourmid/pngtree-modern-laptop-computer-with-screen-open-technology-digital-device-png-image_16345445.png" },
    { id: 8, name: "Headphones", price: 800, image: "https://png.pngtree.com/png-vector/20250703/ourmid/pngtree-black-headphones-sleek-3d-render-png-image_16600605.webp" },
    { id: 9, name: "Keyboard", price: 1200, image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/309112_0_htbyej.png" },
    { id: 10, name: "Mouse", price: 700, image: "https://img.pikbest.com/backgrounds/20241129/computer-gaming-mouse-transparent-background_11145602.jpg!sw800" },
    { id: 11, name: "Tablet", price: 45000, image: "https://i2.wp.com/www.reviews-tablet.com/wp-content/uploads/2021/05/2021-Feonal-10-inch-Android-Tablet-Android-10-min.jpg?w=1500&ssl=1" },
    { id: 12, name: "Smartwatch", price: 12000, image: "https://m.media-amazon.com/images/I/71AcGKTe9+L._AC_SL1500_.jpg" },
    { id: 13, name: "Monitor", price: 15000, image: "https://www.bhphotovideo.com/images/images2500x2500/asus_pb298q_29_ultra_wide_ah_ips_1026084.jpg" },
    { id: 14, name: "Printer", price: 8000, image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6516/6516132cv12d.jpg" },
    { id: 15, name: "Camera", price: 30000, image: "https://www.shutterbug.com/images/18/SHUP-180100-GOODS-02.jpg" },
    { id: 16, name: "Speaker", price: 2000, image: "https://m.media-amazon.com/images/I/81b1vgAABmL.jpg" },
    { id: 17, name: "Router", price: 3000, image: "https://tse2.mm.bing.net/th/id/OIP.58D86EG5vJcxm5hLfqibsQHaE0?pid=Api&P=0&h=180" },
    { id: 18, name: "Charger", price: 500, image: "https://m.media-amazon.com/images/I/61nYNJ7O1BL.jpg" },
];

let cart = [];

// Render products
function renderProducts(list = products) {
    document.getElementById('products').innerHTML = list.map(p => `
        <div class="product-card ${p.price > 1000 ? 'expensive' : ''}">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p><strong>Rs ${p.price}</strong></p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Search filter
function filterProducts() {
    const q = document.getElementById('search').value.toLowerCase();
    renderProducts(products.filter(p => p.name.toLowerCase().includes(q)));
}

// Add to cart
function addToCart(id) {
    const item = cart.find(i => i.id === id);
    if (item) item.quantity++;
    else cart.push({ ...products.find(p => p.id === id), quantity: 1 });
    renderCart();
}

// Update quantity
function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    renderCart();
}

// Render cart
function renderCart() {
    const cartBox = document.getElementById('cart-items');
    cartBox.innerHTML = cart.map(i => `
        <div class="cart-item">
            <span>${i.name} (Rs ${i.price} × ${i.quantity})</span>
            <div>
                <button onclick="updateQuantity(${i.id}, -1)">-</button>
                <button onclick="updateQuantity(${i.id}, 1)">+</button>
            </div>
        </div>
    `).join('');

    let totalItems = 0, totalPrice = 0;
    cart.forEach(i => {
        totalItems += i.quantity;
        totalPrice += i.price * i.quantity;
    });

    document.getElementById('total-items').textContent = totalItems;
    document.getElementById('total-price').textContent = totalPrice.toFixed(2);
}

renderProducts();
