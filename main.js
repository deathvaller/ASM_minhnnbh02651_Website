function searchProduct() {
    let input = document.getElementById("search");
    let filter = input.value.toLowerCase().trim();

    let products = document.querySelectorAll(".product-card");
    products.forEach(p => {
        let name = p.innerText.toLowerCase();
        p.style.display = name.includes(filter) ? "block" : "none";
    });

    input.onkeydown = function (e) {
        if (e.key === "Enter") {
            handleGlobalNavigation(filter);
        }
    };
}

function handleGlobalNavigation(keyword) {
    const pages = {
        "men": "men.html",
        "man": "men.html",
        "women": "women.html",
        "woman": "women.html",
        "shoes": "footwear.html",
        "footwear": "footwear.html",
        "apparel": "apparel.html",
        "shirt": "apparel.html",
        "blog": "blog.html",
        "wishlist": "wishlist.html",
        "cart": "cart.html",
        "contact": "contact.html",
        "about": "about.html",
        "introduction": "about.html"
    };

    for (let key in pages) {
        if (keyword.includes(key)) {
            window.location.href = pages[key];
            return;
        }
    }

    window.location.href = "all-products.html";
}

function filterCategory(category) {
    let products = document.querySelectorAll(".product-card");
    products.forEach(p => {
        if (category === "all") {
            p.style.display = "block";
        } else {
            p.style.display = p.classList.contains(category) ? "block" : "none";
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const loggedInUser = localStorage.getItem('currentUserName');
    const userInfo = document.getElementById('user-info');

    if (loggedInUser && userInfo) {
        const userObject = JSON.parse(localStorage.getItem(loggedInUser));
        const displayName = (userObject && userObject.fullname) ? userObject.fullname : loggedInUser;

        userInfo.innerHTML = `
            <a href="profile.html" style="color: #fff; font-weight: bold;">Hi, ${displayName}</a> | 
            <a href="#" onclick="logout()" style="color: #ccc; font-size: 12px; text-decoration: none;">Logout</a>
        `;
    }
    showSlides();
});

function logout() {
    if (confirm("Are you sure you want to sign out?")) {
        localStorage.removeItem('currentUserName');
        window.location.href = "index.html";
    }
}

let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    if (slides.length === 0) return;
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}
/**
 * @param {string} sliderId
 * @param {number} distance
 */
function scrollSlider(sliderId, distance) {
    const slider = document.getElementById(sliderId);
    if (slider) {
        slider.scrollBy({
            left: distance,
            behavior: 'smooth'
        });
    }
}