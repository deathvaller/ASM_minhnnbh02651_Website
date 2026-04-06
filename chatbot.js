// js/chatbot.js

// Giả lập danh sách sản phẩm để Bot có dữ liệu truy vấn
const shopProducts = [
    { id: 101, name: "Nike Tech Fleece", price: 1400000, img: "images/Nike Tech Fleece.jfif", category: "apparel" },
    { id: 102, name: "Adidas Ultraboost", price: 3200000, img: "images/Adidas Ultraboost 22.webp", category: "footwear" },
    { id: 103, name: "Nike Metcon 8", price: 3500000, img: "images/Nike Metcon 8.jfif", category: "footwear" },
    { id: 104, name: "Adidas NMD R1", price: 2800000, img: "images/Adidas NMD R1 'Black Reflective'.jfif", category: "footwear" }
];

// Biến lưu ngữ cảnh (Sản phẩm người dùng vừa hỏi đến)
let lastMentionedProduct = null;

function toggleChat() {
    const chatWin = document.getElementById('chat-window');
    chatWin.classList.toggle('hidden');
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage(msg, 'user');
    input.value = '';

    setTimeout(() => {
        const response = getAIResponse(msg.toLowerCase());
        appendMessage(response, 'bot');
    }, 600);
}

function appendMessage(text, sender) {
    const chatBody = document.getElementById('chat-body');
    const msgDiv = document.createElement('div');
    msgDiv.className = sender === 'user' ? 'user-msg' : 'bot-msg';
    msgDiv.innerHTML = text; // Dùng innerHTML để có thể hiển thị link hoặc format
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function getAIResponse(input) {
    const userName = localStorage.getItem('currentUserName') || "Customer";
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    // --- 1. ĐIỀU HƯỚNG THÔNG MINH (NAVIGATION) ---
    if (input.includes("men") || input.includes("nam")) {
        window.location.href = "men.html";
        return "Redirecting you to the Men's Collection...";
    }
    if (input.includes("women") || input.includes("nữ")) {
        window.location.href = "women.html";
        return "Opening the Women's Collection for you!";
    }
    if (input.includes("shoes") || input.includes("giày") || input.includes("footwear")) {
        window.location.href = "footwear.html";
        return "Let's look at our premium Footwear!";
    }

    if (input.includes("apparel") || input.includes("áo") || input.includes("áo thể thao")) {
        window.location.href = "apparel.html";
        return "Let's look at our apparel!";
    }

    // --- 2. HỖ TRỢ USER (LOGIN/PROFILE) ---
    if (input.includes("login") || input.includes("đăng nhập")) {
        window.location.href = "login.html";
        return "Please log in here to manage your orders.";
    }
    if (input.includes("profile") || input.includes("thông tin")) {
        window.location.href = "profile.html";
        return "Taking you to your personal profile.";
    }

    // --- 3. E-COMMERCE LOGIC (CART/WISHLIST) ---
    // Xem giỏ hàng
    if (input.includes("cart") || input.includes("giỏ hàng")) {
        if (cart.length === 0) return "Your cart is empty. Do you want to see some <b>recommendations</b>?";
        let summary = cart.map(i => `${i.name} (x${i.quantity})`).join(", ");
        return `You have: ${summary}. <br><a href="cart.html" style="color:red">Go to Cart Page</a>`;
    }

    // Thêm vào giỏ hàng bằng chat (Ví dụ: "Mua Nike Metcon")
    if (input.includes("mua") || input.includes("buy") || input.includes("add")) {
        let product = shopProducts.find(p => input.includes(p.name.toLowerCase()));
        if (product) {
            addToCart(product.id, product.name, product.price, product.img);
            return `I've added <b>${product.name}</b> to your cart! Anything else?`;
        }
        return "Which product would you like to buy? Please specify the name.";
    }

    // Wishlist
    if (input.includes("wishlist") || input.includes("yêu thích")) {
        window.location.href = "wishlist.html";
        return "Opening your favorite items...";
    }

    // --- 4. AI SMART & RECOMMENDATION ---
    // Gợi ý theo hành vi (Chạy bộ / Nike / Adidas)
    if (input.includes("run") || input.includes("chạy")) {
        return "For runners, the <b>Adidas Ultraboost</b> is the best choice for comfort and energy return!";
    }
    if (input.includes("nike")) {
        return "Nike fan? You'll love the <b>Nike Metcon 8</b> for training or <b>Tech Fleece</b> for style.";
    }

    // Chat theo ngữ cảnh (Contextual - "Cái này", "Đôi này")
    if (input.includes("size") || input.includes("này")) {
        return "Most of our shoes are available from size 38 to 45. Which one are you looking at?";
    }

    // Upsell (Mua giày gợi ý tất/áo)
    if (input.includes("tất") || input.includes("socks") || input.includes("áo")) {
        return "Great choice! A pro runner always pairs shoes with our <b>Nike Tech Fleece</b> apparel.";
    }

    // --- 5. CORE Q&A ---
    if (input.includes("ship") || input.includes("giao hàng")) {
        return "We offer free shipping on orders over 2,000,000đ. Standard delivery takes 2-3 days.";
    }
    if (input.includes("address") || input.includes("địa chỉ")) {
        return "We are located at BTEC College Campus. Come visit us!";
    }

    if (input.includes("mua") || input.includes("buy") || input.includes("add")) {
        // Kiểm tra đăng nhập qua Bot
        if (!localStorage.getItem('currentUserName')) {
            return "Oops! You need to <b>Login</b> first to buy products. <br><a href='login.html'>Go to Login Page</a>";
        }

        let product = shopProducts.find(p => input.includes(p.name.toLowerCase()));
        if (product) {
            addToCart(product.id, product.name, product.price, product.img);
            return `I've added <b>${product.name}</b> to your cart!`;
        }
        return "Which product do you want to buy?";
    }

    return `Sorry ${userName}, I'm still learning. Try asking about 'Men's shoes', 'My cart', or 'Shipping policy'.`;

}