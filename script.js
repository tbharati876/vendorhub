/* =====================================================
   VENDORHUB - WEDDING VENDOR MARKETPLACE
   Frontend-only application using JavaScript + LocalStorage
   ===================================================== */

// -------------------- 1. STORAGE --------------------

const STORAGE = {
    vendors: "vendorhub_vendors",
    users: "vendorhub_users",
    bookings: "vendorhub_bookings",
    reviews: "vendorhub_reviews",
    favorites: "vendorhub_favorites",
    categories: "vendorhub_categories",
    currentUser: "vendorhub_current_user"
};

function loadData(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

const defaultCategories = [
    "Venues",
    "Photographers",
    "Caterers",
    "Florists",
    "Makeup Artists",
    "DJs",
    "Planners"
];

const defaultVendors = [
    {
        id: 1,
        name: "Grand Palace Venue",
        category: "Venues",
        location: "Mumbai",
        rating: 4.9,
        price: 50000,
        price_range: "₹50,000 - ₹5,00,000",
        description: "An elegant wedding venue with beautiful interiors, spacious halls and exceptional hospitality.",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=85",
        services: ["Wedding Reception", "Sangeet", "Mehendi"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "palace@vendorhub.com",
        approved: true,
        featured: true
    },
    {
        id: 2,
        name: "Shutter Magic Photography",
        category: "Photographers",
        location: "Delhi",
        rating: 4.8,
        price: 30000,
        price_range: "₹30,000 - ₹1,50,000",
        description: "Capturing your special moments through creative, candid and cinematic wedding photography.",
        image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85",
        services: ["Wedding Photography", "Pre-wedding", "Candid Photography"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "shutter@vendorhub.com",
        approved: true,
        featured: true
    },
    {
        id: 3,
        name: "Royal Feast Catering",
        category: "Caterers",
        location: "Hyderabad",
        rating: 4.7,
        price: 500,
        price_range: "₹500 - ₹2,000 per plate",
        description: "Delicious multi-cuisine wedding catering with customized menus and professional service.",
        image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=85",
        services: ["Wedding Catering", "Buffet", "Dessert Counter"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "feast@vendorhub.com",
        approved: true,
        featured: true
    },
    {
        id: 4,
        name: "Bloom Wedding Florals",
        category: "Florists",
        location: "Bengaluru",
        rating: 4.8,
        price: 20000,
        price_range: "₹20,000 - ₹1,00,000",
        description: "Beautiful floral arrangements, mandap decorations and customized wedding themes.",
        image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85",
        services: ["Floral Decoration", "Mandap Decoration", "Stage Decoration"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "bloom@vendorhub.com",
        approved: true,
        featured: true
    },
    {
        id: 5,
        name: "Glamour Bridal Studio",
        category: "Makeup Artists",
        location: "Chennai",
        rating: 4.9,
        price: 15000,
        price_range: "₹15,000 - ₹75,000",
        description: "Professional bridal makeup, hairstyling and beauty services for your wedding day.",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=85",
        services: ["Bridal Makeup", "Engagement Makeup", "Hairstyling"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "glamour@vendorhub.com",
        approved: true,
        featured: true
    },
    {
        id: 6,
        name: "DJ Rhythm Events",
        category: "DJs",
        location: "Pune",
        rating: 4.6,
        price: 12000,
        price_range: "₹12,000 - ₹60,000",
        description: "Professional DJ and sound services for wedding celebrations and receptions.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85",
        services: ["Wedding DJ", "Sound System", "Dance Floor"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "rhythm@vendorhub.com",
        approved: true,
        featured: false
    },
    {
        id: 7,
        name: "Dream Wedding Planners",
        category: "Planners",
        location: "Mumbai",
        rating: 4.8,
        price: 40000,
        price_range: "₹40,000 - ₹2,00,000",
        description: "Complete wedding planning, coordination and event management services.",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
        services: ["Full Wedding Planning", "Event Coordination", "Destination Weddings"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "dream@vendorhub.com",
        approved: true,
        featured: true
    },
    {
        id: 8,
        name: "Elegant Celebration Hall",
        category: "Venues",
        location: "Hyderabad",
        rating: 4.6,
        price: 35000,
        price_range: "₹35,000 - ₹3,00,000",
        description: "A stylish celebration space for weddings, receptions and family functions.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
        services: ["Wedding Reception", "Engagement", "Family Events"],
        packages: ["Basic Package", "Premium Package", "Luxury Package"],
        ownerEmail: "elegant@vendorhub.com",
        approved: true,
        featured: false
    }
];

let categories = loadData(STORAGE.categories, defaultCategories);
let vendors = loadData(STORAGE.vendors, defaultVendors);
let users = loadData(STORAGE.users, []);
let bookings = loadData(STORAGE.bookings, []);
let reviews = loadData(STORAGE.reviews, []);
let favorites = loadData(STORAGE.favorites, {});
let currentUser = loadData(STORAGE.currentUser, null);

if (!localStorage.getItem(STORAGE.vendors)) {
    saveData(STORAGE.vendors, vendors);
}

if (!localStorage.getItem(STORAGE.categories)) {
    saveData(STORAGE.categories, categories);
}

// Demo admin account
if (!users.some(user => user.email === "admin@vendorhub.com")) {
    users.push({
        id: 1,
        name: "Administrator",
        email: "admin@vendorhub.com",
        password: "admin123",
        phone: "",
        role: "admin"
    });
    saveData(STORAGE.users, users);
}

// -------------------- 2. HELPERS --------------------

const $ = selector => document.querySelector(selector);

const $$ = selector => [...document.querySelectorAll(selector)];

function saveAll() {
    saveData(STORAGE.vendors, vendors);
    saveData(STORAGE.users, users);
    saveData(STORAGE.bookings, bookings);
    saveData(STORAGE.reviews, reviews);
    saveData(STORAGE.favorites, favorites);
    saveData(STORAGE.categories, categories);
    saveData(STORAGE.currentUser, currentUser);
}

function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

function getVendor(id) {
    return vendors.find(v => v.id === Number(id));
}

function getUser(id) {
    return users.find(u => u.id === Number(id));
}

function toast(message) {
    const element = $("#toast");
    if (!element) return;

    element.textContent = message;
    element.classList.add("show");

    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => element.classList.remove("show"), 2800);
}

function getCurrentFavorites() {
    if (!currentUser) return [];
    return favorites[currentUser.id] || [];
}

function isFavorite(id) {
    return getCurrentFavorites().includes(Number(id));
}

function getVendorReviews(id) {
    return reviews.filter(review => review.vendorId === Number(id));
}

function averageRating(id) {
    const list = getVendorReviews(id);

    if (!list.length) return null;

    return (
        list.reduce((sum, review) => sum + Number(review.rating), 0) /
        list.length
    ).toFixed(1);
}

function vendorRating(vendor) {
    return averageRating(vendor.id) || vendor.rating || "New";
}

function visibleVendors() {
    return vendors.filter(vendor => vendor.approved);
}

// -------------------- 3. NAVIGATION --------------------

function navigateTo(page) {
    const section = document.getElementById(page);

    if (!section) {
        toast("Page not found");
        return;
    }

    if (page === "customer-dashboard" && (!currentUser || currentUser.role !== "customer")) {
        return requireLogin();
    }

    if (page === "vendor-dashboard" && (!currentUser || currentUser.role !== "vendor")) {
        return requireLogin();
    }

    if (page === "admin-dashboard" && (!currentUser || currentUser.role !== "admin")) {
        return requireLogin();
    }

    $$(".page-section").forEach(item => item.classList.remove("active"));
    section.classList.add("active");

    if (page === "home") renderHome();
    if (page === "vendors") renderVendors();
    if (page === "categories") renderCategories();
    if (page === "customer-dashboard") renderCustomerDashboard();
    if (page === "vendor-dashboard") renderVendorDashboard();
    if (page === "admin-dashboard") renderAdminDashboard();
    if (page === "wishlist") renderWishlist();

    $("#nav-links")?.classList.remove("open");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function requireLogin() {
    toast("Please login to continue");
    navigateTo("login");
}

function openDashboard() {
    if (!currentUser) return requireLogin();

    const pages = {
        customer: "customer-dashboard",
        vendor: "vendor-dashboard",
        admin: "admin-dashboard"
    };

    navigateTo(pages[currentUser.role] || "login");
}

// -------------------- 4. NAVIGATION UI --------------------

function updateNavigation() {
    const login = $("#login-nav");
    const register = $("#register-nav");
    const dashboard = $("#dashboard-nav");
    const logout = $("#logout-btn");

    if (login) login.style.display = currentUser ? "none" : "";
    if (register) register.style.display = currentUser ? "none" : "";
    if (dashboard) dashboard.style.display = currentUser ? "" : "none";
    if (logout) logout.style.display = currentUser ? "" : "none";

    if (dashboard && currentUser) {
        dashboard.textContent =
            currentUser.role === "admin" ? "Admin Dashboard" :
            currentUser.role === "vendor" ? "Vendor Dashboard" :
            "My Dashboard";
    }
}

// -------------------- 5. CATEGORY RENDERING --------------------

const categoryIcons = {
    "Venues": "fa-building",
    "Photographers": "fa-camera",
    "Caterers": "fa-utensils",
    "Florists": "fa-spa",
    "Makeup Artists": "fa-wand-magic-sparkles",
    "DJs": "fa-music",
    "Planners": "fa-calendar-check"
};

function categoryCard(category) {
    const count = visibleVendors().filter(v => v.category === category).length;
    const icon = categoryIcons[category] || "fa-heart";

    return `
        <div class="category-card" onclick="chooseCategory('${escapeHTML(category)}')">
            <div class="category-icon">
                <i class="fas ${icon}"></i>
            </div>
            <h3>${escapeHTML(category)}</h3>
            <p>${count} vendors available</p>
        </div>
    `;
}

function renderCategories() {
    const html = categories.map(categoryCard).join("");

    if ($("#home-categories")) $("#home-categories").innerHTML = html;
    if ($("#all-categories")) $("#all-categories").innerHTML = html;
}

function chooseCategory(category) {
    navigateTo("vendors");

    if ($("#filter-category")) {
        $("#filter-category").value = category;
    }

    renderVendors();
}

// -------------------- 6. VENDOR CARDS --------------------

function vendorCard(vendor) {
    const favorite = isFavorite(vendor.id);

    return `
        <article class="vendor-card">
            <div class="vendor-image">
                <img
                    src="${escapeHTML(vendor.image || "")}"
                    alt="${escapeHTML(vendor.name)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/900x600/eee7ff/7542df?text=Wedding+Vendor';"
                >

                <span class="vendor-category-badge">${escapeHTML(vendor.category)}</span>

                <button class="favorite-btn"
                    aria-label="Toggle favorite"
                    onclick="toggleFavorite(${vendor.id})">
                    <i class="${favorite ? "fas" : "far"} fa-heart"></i>
                </button>
            </div>

            <div class="vendor-info">
                <h3>${escapeHTML(vendor.name)}</h3>

                <p class="vendor-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${escapeHTML(vendor.location)}
                </p>

                <p class="vendor-rating">
                    ★ ${vendorRating(vendor)}
                    <span>(${getVendorReviews(vendor.id).length} reviews)</span>
                </p>

                <p class="vendor-price">${escapeHTML(vendor.price_range || money(vendor.price))}</p>

                <p class="vendor-description">${escapeHTML(vendor.description)}</p>

                <div class="vendor-actions">
                    <button class="btn btn-outline" onclick="viewVendor(${vendor.id})">
                        View Details
                    </button>

                    <button class="btn btn-primary" onclick="startBooking(${vendor.id})">
                        Book Now
                    </button>
                </div>
            </div>
        </article>
    `;
}

// -------------------- 7. HOME --------------------

function renderHome() {
    renderCategories();

    const featured = visibleVendors()
        .filter(v => v.featured)
        .slice(0, 6);

    if ($("#featured-vendors")) {
        $("#featured-vendors").innerHTML = featured.map(vendorCard).join("");
    }
}

// -------------------- 8. SEARCH AND FILTER --------------------

function renderVendors() {
    const search = ($("#vendor-search")?.value || "").toLowerCase().trim();
    const category = $("#filter-category")?.value || "";
    const location = ($("#filter-location")?.value || "").toLowerCase().trim();
    const rating = Number($("#filter-rating")?.value || 0);
    const sort = $("#sort-vendors")?.value || "default";

    let list = visibleVendors().filter(vendor => {
        const searchText = [
            vendor.name,
            vendor.category,
            vendor.location,
            vendor.description,
            ...(vendor.services || [])
        ].join(" ").toLowerCase();

        const matchesSearch = !search || searchText.includes(search);
        const matchesCategory = !category || vendor.category === category;
        const matchesLocation = !location ||
            vendor.location.toLowerCase().includes(location);

        const matchesRating = !rating || Number(vendorRating(vendor)) >= rating;

        return matchesSearch && matchesCategory &&
            matchesLocation && matchesRating;
    });

    if (sort === "rating") {
        list.sort((a, b) => Number(vendorRating(b)) - Number(vendorRating(a)));
    } else if (sort === "price-low") {
        list.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
        list.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
        list.sort((a, b) => a.name.localeCompare(b.name));
    }

    if ($("#vendor-list")) {
        $("#vendor-list").innerHTML = list.map(vendorCard).join("");
    }

    if ($("#vendor-empty")) {
        $("#vendor-empty").hidden = list.length > 0;
    }
}

// -------------------- 9. VENDOR DETAILS --------------------

function viewVendor(id) {
    const vendor = getVendor(id);

    if (!vendor || !vendor.approved) {
        toast("Vendor is unavailable");
        return;
    }

    const vendorReviews = getVendorReviews(id);

    $("#vendor-detail-content").innerHTML = `
        <button class="btn btn-outline" onclick="navigateTo('vendors')">
            <i class="fas fa-arrow-left"></i> Back to Vendors
        </button>

        <div class="detail-layout" style="margin-top:25px">
            <div>
                <img class="detail-image"
                    src="${escapeHTML(vendor.image)}"
                    alt="${escapeHTML(vendor.name)}"
                    onerror="this.onerror=null;this.src='https://placehold.co/900x600/eee7ff/7542df?text=Wedding+Vendor';">

                <div class="dashboard-panel">
                    <h2>About This Vendor</h2>
                    <p>${escapeHTML(vendor.description)}</p>

                    <h3 style="margin-top:20px">Services Offered</h3>
                    <div class="detail-services">
                        ${(vendor.services || []).map(service =>
                            `<span class="service-tag">${escapeHTML(service)}</span>`
                        ).join("")}
                    </div>

                    <h3>Available Packages</h3>
                    <ul>
                        ${(vendor.packages || []).map(item =>
                            `<li>${escapeHTML(item)}</li>`
                        ).join("")}
                    </ul>
                </div>
            </div>

            <div class="detail-content">
                <span class="vendor-category-badge">${escapeHTML(vendor.category)}</span>
                <h1>${escapeHTML(vendor.name)}</h1>
                <p><i class="fas fa-map-marker-alt"></i> ${escapeHTML(vendor.location)}</p>
                <p class="vendor-rating">★ ${vendorRating(vendor)} / 5</p>
                <h2 style="color:var(--primary)">${escapeHTML(vendor.price_range || money(vendor.price))}</h2>

                <button class="btn btn-primary" onclick="startBooking(${vendor.id})">
                    Book This Vendor
                </button>

                <button class="btn btn-outline" onclick="toggleFavorite(${vendor.id})">
                    <i class="fas fa-heart"></i> Save Favorite
                </button>

                <hr style="margin:25px 0;border:0;border-top:1px solid var(--border)">

                <h2>Customer Reviews</h2>

                ${vendorReviews.length ? vendorReviews.map(review => `
                    <div class="review-card">
                        <strong>${escapeHTML(review.userName)}</strong>
                        <div class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5-review.rating)}</div>
                        <p>${escapeHTML(review.comment)}</p>
                        <small>${new Date(review.date).toLocaleDateString()}</small>
                    </div>
                `).join("") : "<p>No reviews yet. Be the first to review!</p>"}

                <h3 style="margin-top:25px">Write a Review</h3>
                <form class="form-card" onsubmit="submitReview(event,${vendor.id})">
                    <label>Rating</label>
                    <select name="rating" required>
                        <option value="">Select Rating</option>
                        <option value="5">5 - Excellent</option>
                        <option value="4">4 - Very Good</option>
                        <option value="3">3 - Good</option>
                        <option value="2">2 - Fair</option>
                        <option value="1">1 - Poor</option>
                    </select>

                    <label>Your Review</label>
                    <textarea name="comment" rows="3" required minlength="5"></textarea>

                    <button type="submit" class="btn btn-primary">Submit Review</button>
                </form>
            </div>
        </div>
    `;

    navigateTo("vendor-details");
}

// -------------------- 10. FAVORITES --------------------

function toggleFavorite(id) {
    if (!currentUser || currentUser.role !== "customer") {
        toast("Login as a customer to save favorites");
        return requireLogin();
    }

    const list = favorites[currentUser.id] || [];
    id = Number(id);

    if (list.includes(id)) {
        favorites[currentUser.id] = list.filter(item => item !== id);
        toast("Removed from favorites");
    } else {
        favorites[currentUser.id] = [...list, id];
        toast("Added to favorites");
    }

    saveData(STORAGE.favorites, favorites);

    renderHome();
    renderVendors();
    renderWishlist();
}

function renderWishlist() {
    const container = $("#wishlist-vendors");
    if (!container) return;

    const list = getCurrentFavorites()
        .map(getVendor)
        .filter(v => v && v.approved);

    container.innerHTML = list.length
        ? list.map(vendorCard).join("")
        : "<p class='empty-message'>You haven't saved any vendors yet.</p>";
}

// -------------------- 11. REGISTRATION --------------------

function handleRegistration(event) {
    event.preventDefault();

    const name = $("#register-name").value.trim();
    const email = $("#register-email").value.trim().toLowerCase();
    const phone = $("#register-phone").value.trim();
    const password = $("#register-password").value;
    const role = $("#register-role").value;

    if (users.some(user => user.email === email)) {
        toast("An account with this email already exists");
        return;
    }

    if (email === "admin@vendorhub.com") {
        toast("This email is reserved for the administrator");
        return;
    }

    const user = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        role
    };

    users.push(user);

    if (role === "vendor") {
        vendors.push({
            id: Date.now() + 1,
            name: name + " Wedding Services",
            category: "Venues",
            location: "Your City",
            rating: 0,
            price: 0,
            price_range: "Contact for pricing",
            description: "New vendor listing. Please update your business profile.",
            image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=85",
            services: ["Wedding Services"],
            packages: ["Basic Package", "Premium Package", "Luxury Package"],
            ownerEmail: email,
            approved: false,
            featured: false
        });
    }

    saveAll();
    event.target.reset();

    toast("Registration successful! Please login.");

    navigateTo("login");

    $("#login-email").value = email;
    $("#login-role").value = role;
}

// -------------------- 12. LOGIN AND LOGOUT --------------------

function handleLogin(event) {
    event.preventDefault();

    const email = $("#login-email").value.trim().toLowerCase();
    const password = $("#login-password").value;
    const role = $("#login-role").value;

    const user = users.find(item =>
        item.email === email &&
        item.password === password &&
        item.role === role
    );

    if (!user) {
        toast("Invalid email, password or account type");
        return;
    }

    currentUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };

    saveAll();
    updateNavigation();

    event.target.reset();

    toast("Welcome, " + user.name + "!");

    openDashboard();
}

function logout() {
    currentUser = null;
    saveAll();
    updateNavigation();
    toast("You have logged out");
    navigateTo("home");
}

// -------------------- 13. BOOKING --------------------

function startBooking(id) {
    if (!currentUser || currentUser.role !== "customer") {
        toast("Please login as a customer to book");
        return requireLogin();
    }

    const vendor = getVendor(id);

    if (!vendor || !vendor.approved) {
        toast("Vendor is unavailable");
        return;
    }

    $("#booking-vendor-id").value = vendor.id;
    $("#booking-vendor").value = vendor.name;

    $("#booking-service").innerHTML =
        '<option value="">Select Service</option>' +
        (vendor.services || []).map(service =>
            `<option value="${escapeHTML(service)}">${escapeHTML(service)}</option>`
        ).join("");

    $("#booking-package").innerHTML =
        '<option value="">Select Package</option>' +
        (vendor.packages || []).map(item =>
            `<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`
        ).join("");

    $("#booking-date").min = new Date().toISOString().split("T")[0];

    navigateTo("booking");
}

function handleBooking(event) {
    event.preventDefault();

    if (!currentUser || currentUser.role !== "customer") {
        return requireLogin();
    }

    const vendorId = Number($("#booking-vendor-id").value);
    const vendor = getVendor(vendorId);
    const date = $("#booking-date").value;

    if (!vendor || !vendor.approved) {
        toast("Vendor is unavailable");
        return;
    }

    if (!date || date < new Date().toISOString().split("T")[0]) {
        toast("Please choose a valid future date");
        return;
    }

    const booking = {
        id: "VH-" + Date.now(),
        vendorId,
        vendorName: vendor.name,
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerEmail: currentUser.email,
        service: $("#booking-service").value,
        date,
        package: $("#booking-package").value,
        guests: Number($("#booking-guests").value || 0),
        notes: $("#booking-notes").value.trim(),
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    bookings.unshift(booking);
    saveAll();

    event.target.reset();

    $("#confirmation-content").innerHTML = `
        <div class="confirmation-card">
            <i class="fas fa-circle-check"></i>
            <h1>Booking Request Submitted!</h1>
            <p>Your booking request has been saved successfully.</p>
            <h2>${escapeHTML(booking.id)}</h2>
            <p><strong>Vendor:</strong> ${escapeHTML(booking.vendorName)}</p>
            <p><strong>Service:</strong> ${escapeHTML(booking.service)}</p>
            <p><strong>Date:</strong> ${escapeHTML(booking.date)}</p>
            <p><strong>Package:</strong> ${escapeHTML(booking.package)}</p>
            <p><strong>Status:</strong> Pending</p>
            <button class="btn btn-primary" onclick="navigateTo('customer-dashboard')">
                View My Bookings
            </button>
        </div>
    `;

    navigateTo("booking-confirmation");
    toast("Booking submitted successfully");
}

// -------------------- 14. REVIEWS --------------------

function submitReview(event, vendorId) {
    event.preventDefault();

    if (!currentUser || currentUser.role !== "customer") {
        toast("Please login as a customer to review");
        return requireLogin();
    }

    const form = event.target;
    const rating = Number(form.elements.rating.value);
    const comment = form.elements.comment.value.trim();

    const hasCompletedBooking = bookings.some(booking =>
        booking.vendorId === Number(vendorId) &&
        booking.customerId === currentUser.id &&
        ["Confirmed", "Completed"].includes(booking.status)
    );

    if (!hasCompletedBooking) {
        toast("You can review this vendor after a confirmed booking");
        return;
    }

    if (reviews.some(review =>
        review.vendorId === Number(vendorId) &&
        review.userId === currentUser.id
    )) {
        toast("You have already reviewed this vendor");
        return;
    }

    reviews.push({
        id: Date.now(),
        vendorId: Number(vendorId),
        userId: currentUser.id,
        userName: currentUser.name,
        rating,
        comment,
        date: new Date().toISOString()
    });

    saveAll();
    toast("Review submitted successfully");
    viewVendor(vendorId);
}

// -------------------- 15. CUSTOMER DASHBOARD --------------------

function renderCustomerDashboard() {
    if (!currentUser || currentUser.role !== "customer") return;

    const myBookings = bookings.filter(b => b.customerId === currentUser.id);

    $("#customer-profile").innerHTML = `
        <h2>Welcome, ${escapeHTML(currentUser.name)}</h2>
        <p><strong>Email:</strong> ${escapeHTML(currentUser.email)}</p>
        <p><strong>Account Type:</strong> Customer</p>
        <p><strong>Total Bookings:</strong> ${myBookings.length}</p>
        <button class="btn btn-outline" onclick="navigateTo('wishlist')">
            View Favorites
        </button>
    `;

    $("#customer-bookings").innerHTML = makeBookingTable(myBookings, "customer");

    const favoriteVendors = getCurrentFavorites()
        .map(getVendor)
        .filter(v => v && v.approved);

    $("#customer-favorites").innerHTML = favoriteVendors.length
        ? favoriteVendors.map(vendorCard).join("")
        : "<p>No favorite vendors saved.</p>";

    $("#customer-recommendations").innerHTML =
        visibleVendors().slice(0, 3).map(vendorCard).join("");
}

// -------------------- 16. BOOKING TABLE --------------------

function makeBookingTable(list, mode) {
    if (!list.length) return "<p class='empty-message'>No bookings found.</p>";

    return `
        <table>
            <thead>
                <tr>
                    <th>Booking ID</th>
                    <th>${mode === "vendor" ? "Customer" : "Vendor"}</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Package</th>
                    <th>Status</th>
                    ${mode === "customer" ? "<th>Action</th>" : "<th>Actions</th>"}
                </tr>
            </thead>
            <tbody>
                ${list.map(booking => `
                    <tr>
                        <td>${escapeHTML(booking.id)}</td>
                        <td>${escapeHTML(mode === "vendor" ? booking.customerName : booking.vendorName)}</td>
                        <td>${escapeHTML(booking.service)}</td>
                        <td>${escapeHTML(booking.date)}</td>
                        <td>${escapeHTML(booking.package)}</td>
                        <td><span class="status ${booking.status.toLowerCase()}">${escapeHTML(booking.status)}</span></td>
                        <td>
                            ${mode === "vendor" ? `
                                ${booking.status === "Pending" ? `
                                    <button class="btn btn-success btn-small" onclick="updateBooking('${booking.id}','Confirmed')">Accept</button>
                                    <button class="btn btn-danger btn-small" onclick="updateBooking('${booking.id}','Rejected')">Reject</button>
                                ` : booking.status === "Confirmed" ? `
                                    <button class="btn btn-primary btn-small" onclick="updateBooking('${booking.id}','Completed')">Complete</button>
                                ` : "-"}
                            ` : `
                                ${["Pending", "Confirmed"].includes(booking.status) ? `
                                    <button class="btn btn-danger btn-small" onclick="cancelBooking('${booking.id}')">Cancel</button>
                                ` : "-"}
                            `}
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function updateBooking(id, status) {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;

    const vendor = getVendor(booking.vendorId);

    if (!currentUser || !vendor || vendor.ownerEmail !== currentUser.email) {
        toast("You are not allowed to update this booking");
        return;
    }

    booking.status = status;
    saveAll();

    renderVendorDashboard();
    toast("Booking status updated");
}

function cancelBooking(id) {
    const booking = bookings.find(b => b.id === id);

    if (!booking || booking.customerId !== currentUser?.id) {
        toast("Booking not found");
        return;
    }

    if (!["Pending", "Confirmed"].includes(booking.status)) {
        toast("This booking cannot be cancelled");
        return;
    }

    booking.status = "Cancelled";
    saveAll();

    renderCustomerDashboard();
    toast("Booking cancelled");
}

// -------------------- 17. VENDOR DASHBOARD --------------------

function getOwnedVendor() {
    return vendors.find(v => v.ownerEmail === currentUser?.email);
}

function renderVendorDashboard() {
    if (!currentUser || currentUser.role !== "vendor") return;

    const vendor = getOwnedVendor();

    if (!vendor) {
        $("#vendor-dashboard-stats").innerHTML = "<p>No vendor listing found.</p>";
        return;
    }

    const myBookings = bookings.filter(b => b.vendorId === vendor.id);
    const myReviews = getVendorReviews(vendor.id);

    $("#vendor-dashboard-stats").innerHTML = `
        <div class="stat-card"><i class="fas fa-calendar-check"></i><h3>${myBookings.length}</h3><p>Total Bookings</p></div>
        <div class="stat-card"><i class="fas fa-clock"></i><h3>${myBookings.filter(b => b.status === "Pending").length}</h3><p>Pending Requests</p></div>
        <div class="stat-card"><i class="fas fa-star"></i><h3>${vendorRating(vendor)}</h3><p>Average Rating</p></div>
        <div class="stat-card"><i class="fas fa-comment"></i><h3>${myReviews.length}</h3><p>Total Reviews</p></div>
    `;

    $("#edit-vendor-id").value = vendor.id;
    $("#vendor-business-name").value = vendor.name;
    $("#vendor-business-category").value = vendor.category;
    $("#vendor-business-location").value = vendor.location;
    $("#vendor-business-price").value = vendor.price;
    $("#vendor-business-services").value = (vendor.services || []).join(", ");
    $("#vendor-business-image").value = vendor.image || "";
    $("#vendor-business-description").value = vendor.description || "";

    $("#vendor-bookings").innerHTML = makeBookingTable(myBookings, "vendor");

    $("#vendor-reviews").innerHTML = myReviews.length
        ? myReviews.map(review => `
            <div class="review-card">
                <strong>${escapeHTML(review.userName)}</strong>
                <span class="review-stars">${"★".repeat(review.rating)}</span>
                <p>${escapeHTML(review.comment)}</p>
            </div>
        `).join("")
        : "<p>No reviews yet.</p>";

    $("#vendor-business-name").disabled = false;
    $("#vendor-business-category").disabled = false;
    $("#vendor-business-location").disabled = false;
    $("#vendor-business-price").disabled = false;
    $("#vendor-business-services").disabled = false;
    $("#vendor-business-image").disabled = false;
    $("#vendor-business-description").disabled = false;

    if ($("#vendor-approval-message")) {
        $("#vendor-approval-message").remove();
    }

    if (!vendor.approved) {
        $("#vendor-profile-form").insertAdjacentHTML(
            "beforebegin",
            '<p id="vendor-approval-message" class="empty-message">Your vendor listing is awaiting administrator approval. You can update your details while waiting.</p>'
        );
    }
}

function saveVendorProfile(event) {
    event.preventDefault();

    const vendor = getOwnedVendor();
    if (!vendor) return;

    const price = Number($("#vendor-business-price").value);

    if (price < 0) {
        toast("Enter a valid price");
        return;
    }

    vendor.name = $("#vendor-business-name").value.trim();
    vendor.category = $("#vendor-business-category").value;
    vendor.location = $("#vendor-business-location").value.trim();
    vendor.price = price;
    vendor.price_range = money(price) + " onwards";
    vendor.services = $("#vendor-business-services").value
        .split(",").map(s => s.trim()).filter(Boolean);
    vendor.image = $("#vendor-business-image").value.trim() || vendor.image;
    vendor.description = $("#vendor-business-description").value.trim();

    saveAll();
    renderVendorDashboard();
    toast("Vendor profile updated");
}

// -------------------- 18. ADMIN DASHBOARD --------------------

function renderAdminDashboard() {
    if (!currentUser || currentUser.role !== "admin") return;

    const approved = vendors.filter(v => v.approved).length;
    const pending = vendors.filter(v => !v.approved).length;

    $("#admin-stats").innerHTML = `
        <div class="stat-card"><i class="fas fa-store"></i><h3>${vendors.length}</h3><p>Total Vendors</p></div>
        <div class="stat-card"><i class="fas fa-users"></i><h3>${users.length}</h3><p>Total Users</p></div>
        <div class="stat-card"><i class="fas fa-calendar-check"></i><h3>${bookings.length}</h3><p>Total Bookings</p></div>
        <div class="stat-card"><i class="fas fa-star"></i><h3>${reviews.length}</h3><p>Total Reviews</p></div>
    `;

    renderAdminVendors();
    renderAdminUsers();
    renderAdminBookings();
    renderAdminReviews();
    renderAdminCategories();
}

function renderAdminVendors() {
    $("#admin-vendors").innerHTML = `
        <table>
            <thead>
                <tr><th>Vendor</th><th>Category</th><th>Location</th><th>Approval</th><th>Actions</th></tr>
            </thead>
            <tbody>
                ${vendors.map(v => `
                    <tr>
                        <td>${escapeHTML(v.name)}</td>
                        <td>${escapeHTML(v.category)}</td>
                        <td>${escapeHTML(v.location)}</td>
                        <td><span class="status ${v.approved ? "approved" : "pending"}">${v.approved ? "Approved" : "Pending"}</span></td>
                        <td>
                            ${!v.approved ? `<button class="btn btn-success btn-small" onclick="approveVendor(${v.id})">Approve</button>` : ""}
                            <button class="btn btn-danger btn-small" onclick="deleteVendor(${v.id})">Delete</button>
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function renderAdminUsers() {
    $("#admin-users").innerHTML = `
        <table>
            <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Action</th></tr>
            </thead>
            <tbody>
                ${users.map(user => `
                    <tr>
                        <td>${escapeHTML(user.name)}</td>
                        <td>${escapeHTML(user.email)}</td>
                        <td>${escapeHTML(user.phone || "-")}</td>
                        <td>${escapeHTML(user.role)}</td>
                        <td>
                            ${user.role !== "admin" ? `
                                <button class="btn btn-danger btn-small" onclick="deleteUser(${user.id})">Delete</button>
                            ` : "Protected"}
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function renderAdminBookings() {
    $("#admin-bookings").innerHTML = `
        <table>
            <thead>
                <tr><th>ID</th><th>Customer</th><th>Vendor</th><th>Service</th><th>Date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
                ${bookings.map(b => `
                    <tr>
                        <td>${escapeHTML(b.id)}</td>
                        <td>${escapeHTML(b.customerName)}</td>
                        <td>${escapeHTML(b.vendorName)}</td>
                        <td>${escapeHTML(b.service)}</td>
                        <td>${escapeHTML(b.date)}</td>
                        <td><span class="status ${b.status.toLowerCase()}">${escapeHTML(b.status)}</span></td>
                        <td>
                            <select onchange="adminUpdateBooking('${b.id}',this.value)">
                                ${["Pending","Confirmed","Rejected","Completed","Cancelled"].map(s =>
                                    `<option value="${s}" ${b.status === s ? "selected" : ""}>${s}</option>`
                                ).join("")}
                            </select>
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function renderAdminReviews() {
    $("#admin-reviews").innerHTML = `
        <table>
            <thead>
                <tr><th>Customer</th><th>Vendor</th><th>Rating</th><th>Comment</th><th>Action</th></tr>
            </thead>
            <tbody>
                ${reviews.map(review => {
                    const vendor = getVendor(review.vendorId);

                    return `
                        <tr>
                            <td>${escapeHTML(review.userName)}</td>
                            <td>${escapeHTML(vendor?.name || "Deleted vendor")}</td>
                            <td>${review.rating}/5</td>
                            <td>${escapeHTML(review.comment)}</td>
                            <td><button class="btn btn-danger btn-small" onclick="deleteReview(${review.id})">Delete</button></td>
                        </tr>
                    `;
                }).join("")}
            </tbody>
        </table>
    `;
}

function renderAdminCategories() {
    $("#admin-categories").innerHTML = categories.map(category => `
        <div class="review-card" style="display:flex;justify-content:space-between;align-items:center;margin:10px 0">
            <strong>${escapeHTML(category)}</strong>
            <button class="btn btn-danger btn-small" onclick="deleteCategory('${escapeHTML(category)}')">Delete</button>
        </div>
    `).join("");
}

function approveVendor(id) {
    const vendor = getVendor(id);
    if (!vendor) return;

    vendor.approved = true;
    saveAll();
    renderAdminDashboard();
    toast("Vendor approved successfully");
}

function deleteVendor(id) {
    if (!confirm("Delete this vendor and its related data?")) return;

    vendors = vendors.filter(v => v.id !== Number(id));
    bookings = bookings.filter(b => b.vendorId !== Number(id));
    reviews = reviews.filter(r => r.vendorId !== Number(id));

    Object.keys(favorites).forEach(key => {
        favorites[key] = favorites[key].filter(v => v !== Number(id));
    });

    saveAll();
    renderAdminDashboard();
    toast("Vendor deleted");
}

function deleteUser(id) {
    const user = getUser(id);

    if (!user || user.role === "admin") return;
    if (!confirm("Delete this user?")) return;

    users = users.filter(u => u.id !== Number(id));

    if (user.role === "vendor") {
        const owned = vendors.filter(v => v.ownerEmail === user.email);
        const ids = owned.map(v => v.id);

        vendors = vendors.filter(v => v.ownerEmail !== user.email);
        bookings = bookings.filter(b => !ids.includes(b.vendorId));
        reviews = reviews.filter(r => !ids.includes(r.vendorId));
    }

    saveAll();
    renderAdminDashboard();
    toast("User deleted");
}

function adminUpdateBooking(id, status) {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;

    booking.status = status;
    saveAll();
    renderAdminDashboard();
    toast("Booking updated");
}

function deleteReview(id) {
    reviews = reviews.filter(review => review.id !== Number(id));
    saveAll();
    renderAdminDashboard();
    toast("Review deleted");
}

function addCategory(event) {
    event.preventDefault();

    const name = $("#new-category").value.trim();

    if (!name) return;

    if (categories.some(c => c.toLowerCase() === name.toLowerCase())) {
        toast("Category already exists");
        return;
    }

    categories.push(name);
    saveAll();

    event.target.reset();
    renderAdminDashboard();
    renderCategories();

    toast("Category added");
}

function deleteCategory(name) {
    const used = vendors.some(v => v.category === name);

    if (used) {
        toast("This category is being used by vendors");
        return;
    }

    if (!confirm("Delete this category?")) return;

    categories = categories.filter(c => c !== name);
    saveAll();

    renderAdminDashboard();
    renderCategories();

    toast("Category deleted");
}

// -------------------- 19. CONTACT FORM --------------------

function handleContact(event) {
    event.preventDefault();
    event.target.reset();
    toast("Thank you! Your message has been submitted.");
}

// -------------------- 20. EVENTS --------------------

function setupEvents() {
    $("#login-nav")?.addEventListener("click", () => navigateTo("login"));
    $("#register-nav")?.addEventListener("click", () => navigateTo("register"));
    $("#dashboard-nav")?.addEventListener("click", openDashboard);
    $("#logout-btn")?.addEventListener("click", logout);

    $("#menu-toggle")?.addEventListener("click", () => {
        $("#nav-links")?.classList.toggle("open");
    });

    $$("[data-page]").forEach(button => {
        button.addEventListener("click", () => navigateTo(button.dataset.page));
    });

    $$(".nav-links a[href^='#']").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            const page = link.getAttribute("href").substring(1);

            if (document.getElementById(page)) {
                navigateTo(page);
            }
        });
    });

    $("#hero-search")?.addEventListener("submit", event => {
        event.preventDefault();

        navigateTo("vendors");

        $("#vendor-search").value = $("#hero-search-input").value;
        $("#filter-category").value = $("#hero-category").value;

        renderVendors();
    });

    ["#vendor-search", "#filter-category", "#filter-location",
     "#filter-rating", "#sort-vendors"].forEach(selector => {
        $(selector)?.addEventListener("input", renderVendors);
        $(selector)?.addEventListener("change", renderVendors);
    });

    $("#register-form")?.addEventListener("submit", handleRegistration);
    $("#login-form")?.addEventListener("submit", handleLogin);
    $("#booking-form")?.addEventListener("submit", handleBooking);
    $("#vendor-profile-form")?.addEventListener("submit", saveVendorProfile);
    $("#category-form")?.addEventListener("submit", addCategory);
    $("#contact-form")?.addEventListener("submit", handleContact);
}

// -------------------- 21. INITIALIZATION --------------------

function initializeVendorHub() {
    updateNavigation();
    renderCategories();
    renderHome();
    renderVendors();
    setupEvents();

    // Show the home page first.
    navigateTo("home");
}

document.addEventListener("DOMContentLoaded", initializeVendorHub);
