// js/wishlist.js

function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function toggleWishlist(id, name, price, img) {
    let wishlist = getWishlist();
    const index = wishlist.findIndex(p => p.id === id);

    if (index > -1) {
        wishlist.splice(index, 1);
        alert(`Removed ${name} from Wishlist.`);
    } else {
        wishlist.push({ id, name, price, img });
        alert(`Added ${name} to Wishlist! ❤️`);
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    if (document.getElementById('wishlist-grid')) {
        renderWishlist();
    }
}

function renderWishlist() {
    const container = document.getElementById('wishlist-grid');
    if (!container) return;

    let wishlist = getWishlist();
    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 50px;'>Your wishlist is empty.</p>";
        return;
    }

    wishlist.forEach(item => {
        container.innerHTML += `
            <div class="product-card">
                <button class="wishlist-btn active" onclick="toggleWishlist(${item.id}, '${item.name}', ${item.price}, '${item.img}')">❤️</button>
                <img src="${item.img}" alt="${item.name}">
                <div class="product-info">
                    <h3>${item.name}</h3>
                    <p class="price">${item.price.toLocaleString()}đ</p>
                    <button onclick="addToCart(${item.id}, '${item.name}', ${item.price}, '${item.img}')">Add to Cart</button>
                </div>
            </div>
        `;
    });
}

document.addEventListener('DOMContentLoaded', renderWishlist);