// js/cart.js

const MAX_STOCK = 5; // Giới hạn hàng tồn kho cho mỗi sản phẩm[cite: 15]

// Hàm kiểm tra trạng thái đăng nhập
function checkLoginStatus() {
    const user = localStorage.getItem('currentUserName');
    if (!user) {
        alert("🔒 Access Denied: Please login to add products or checkout!");
        window.location.href = "login.html";
        return false;
    }
    return true;
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || []; // Lấy dữ liệu giỏ hàng từ localStorage[cite: 15]
}

function addToCart(id, name, price, img) {
    // Chặn nếu người dùng chưa đăng nhập
    if (!checkLoginStatus()) return;

    let cart = getCart();
    let found = cart.find(p => p.id === id);

    if (found) {
        // Kiểm tra giới hạn 5 sản phẩm[cite: 15]
        if (found.quantity >= MAX_STOCK) {
            alert(`You have reached the maximum limit for this product! (Max ${MAX_STOCK} items)`);
            return;
        }
        found.quantity++;
    } else {
        const imagePath = img || 'images/Nike Tech Fleece.jfif';
        cart.push({ id, name, price, img: imagePath, quantity: 1 }); // Lưu sản phẩm mới kèm ảnh[cite: 15]
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`Successfully added ${name} to your cart!`);
    updateCartUI();
}

function updateCartUI() {
    let cart = getCart();
    let cartItems = document.getElementById('cart-items');
    let totalPrice = document.getElementById('total-price');

    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<tr><td colspan='5' style='text-align:center; padding: 40px;'>Your cart is empty.</td></tr>";
    } else {
        cart.forEach((item) => {
            let itemTotal = item.price * item.quantity;
            total += itemTotal;
            cartItems.innerHTML += `
                <tr style="border-bottom: 1px solid #eee;">
                    <td style="display: flex; align-items: center; gap: 20px; padding: 15px 0;">
                        <img src="${item.img}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                        <span style="font-weight: bold; font-size: 16px;">${item.name}</span>
                    </td>
                    <td style="text-align: center;">${item.price.toLocaleString()}đ</td>
                    <td style="text-align: center;">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                        <span style="margin: 0 10px; font-weight: bold;">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </td>
                    <td style="text-align: center; font-weight: bold; color: #e74c3c;">${itemTotal.toLocaleString()}đ</td>
                    <td style="text-align: center;">
                        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
                    </td>
                </tr>
            `;
        });
    }
    totalPrice.innerText = total.toLocaleString() + "đ";
}

function changeQty(id, delta) {
    let cart = getCart();
    let item = cart.find(p => p.id === id);
    if (item) {
        if (delta > 0 && item.quantity >= MAX_STOCK) {
            alert(`Maximum order limit reached (${MAX_STOCK} items).`);
            return;
        }
        
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeItem(id);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    }
}

function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(p => p.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function clearCart() {
    // Phải đăng nhập mới được thanh toán
    if (!checkLoginStatus()) return;

    if (confirm("Confirm payment and complete your purchase?")) {
        localStorage.removeItem('cart');
        alert("Purchase successful! Thank you for shopping with V-Sport Hub.");
        location.reload();
    }
}

document.addEventListener('DOMContentLoaded', updateCartUI);