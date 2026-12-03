
// ======================================
// ESTATEHUB - PREMIUM REAL ESTATE WEBSITE
// ======================================

// Property Database (Demo Data)

const properties = [
    {
        id: 1,
        name: "The Grand Luxury Villa",
        location: "Gurgaon, Haryana",
        type: "Villa",
        price: 25000000,
        bedrooms: 4,
        bathrooms: 4,
        area: 3200,
        status: "Featured",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000",
        description: "Experience luxury living in this beautifully designed villa featuring spacious interiors, elegant architecture, a private garden and premium amenities."
    },
    {
        id: 2,
        name: "Modern City Residence",
        location: "Delhi, India",
        type: "Apartment",
        price: 8500000,
        bedrooms: 3,
        bathrooms: 2,
        area: 1650,
        status: "For Sale",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
        description: "A contemporary apartment with sophisticated interiors, a modern kitchen, comfortable bedrooms and convenient city connectivity."
    },
    {
        id: 3,
        name: "The Heritage Family Home",
        location: "Jaipur, Rajasthan",
        type: "House",
        price: 12000000,
        bedrooms: 3,
        bathrooms: 3,
        area: 2100,
        status: "For Sale",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
        description: "A welcoming independent family home with thoughtfully designed living spaces, beautiful interiors and a peaceful neighbourhood."
    },
    {
        id: 4,
        name: "Contemporary Residence",
        location: "Noida, Uttar Pradesh",
        type: "House",
        price: 18000000,
        bedrooms: 4,
        bathrooms: 3,
        area: 2600,
        status: "Featured",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
        description: "Discover a beautiful contemporary home with generous living spaces, elegant architecture and modern comfort."
    },
    {
        id: 5,
        name: "The Elegant Apartment",
        location: "Mumbai, Maharashtra",
        type: "Apartment",
        price: 9500000,
        bedrooms: 2,
        bathrooms: 2,
        area: 1250,
        status: "For Sale",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
        description: "A stylish city apartment offering comfortable interiors, a functional layout and excellent connectivity to important locations."
    },
    {
        id: 6,
        name: "The Garden Estate",
        location: "Udaipur, Rajasthan",
        type: "Villa",
        price: 35000000,
        bedrooms: 5,
        bathrooms: 5,
        area: 3800,
        status: "Featured",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000",
        description: "An exclusive luxury villa with beautiful outdoor spaces, premium interiors and an exceptional residential atmosphere."
    }
];

// ======================================
// DOM ELEMENTS
// ======================================

const propertyGrid = document.getElementById("propertyGrid");
const locationSearch = document.getElementById("locationSearch");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");

const searchBtn = document.getElementById("searchBtn");
const propertyCount = document.getElementById("propertyCount");
const noResults = document.getElementById("noResults");

const favoriteCount = document.getElementById("favoriteCount");
const favoritesLink = document.getElementById("favoritesLink");

const modal = document.getElementById("propertyModal");
const modalBody = document.getElementById("modalBody");

let showingFavorites = false;

let favorites = [];

try {
    const storedFavorites = JSON.parse(
        localStorage.getItem("estateFavorites") || "[]"
    );

    if (Array.isArray(storedFavorites)) {
        favorites = storedFavorites.filter(
            id => Number.isInteger(id) &&
            properties.some(property => property.id === id)
        );
    }
} catch {
    favorites = [];
}

// ======================================
// PRICE FORMATTING
// ======================================

function formatPrice(price) {
    if (price >= 10000000) {
        return "₹" + (price / 10000000).toFixed(2) + " Cr";
    }

    return "₹" + (price / 100000).toFixed(2) + " Lakh";
}

// ======================================
// SAFE HTML TEXT
// ======================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// ======================================
// UPDATE FAVORITES
// ======================================

function updateFavorites() {
    localStorage.setItem(
        "estateFavorites",
        JSON.stringify(favorites)
    );

    favoriteCount.textContent = favorites.length;
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    updateFavorites();
    renderProperties();
}

// ======================================
// DISPLAY PROPERTY CARDS
// ======================================

function renderProperties(list = properties) {
    propertyGrid.innerHTML = "";

    propertyCount.textContent =
        `Showing ${list.length} of ${properties.length} properties`;

    noResults.hidden = list.length !== 0;

    list.forEach(property => {
        const isFavorite = favorites.includes(property.id);

        const card = document.createElement("article");

        card.className = "property-card";

        card.innerHTML = `
            <div class="property-image">

                <img
                    src="${escapeHTML(property.image)}"
                    alt="${escapeHTML(property.name)}"
                    loading="lazy">

                <span class="property-badge">
                    ${escapeHTML(property.status)}
                </span>

                <button
                    class="favorite-btn ${isFavorite ? "active" : ""}"
                    data-favorite="${property.id}"
                    aria-label="Toggle favorite"
                    aria-pressed="${isFavorite}">
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

            <div class="property-info">

                <span class="property-category">
                    ${escapeHTML(property.type)}
                </span>

                <h3>${escapeHTML(property.name)}</h3>

                <p class="property-location">
                    📍 ${escapeHTML(property.location)}
                </p>

                <div class="property-price">
                    ${formatPrice(property.price)}
                </div>

                <div class="property-details">
                    <span>🛏 ${property.bedrooms} Beds</span>
                    <span>🛁 ${property.bathrooms} Baths</span>
                    <span>▧ ${property.area} Sq.ft</span>
                </div>

                <button
                    class="details-btn"
                    data-details="${property.id}">
                    View Property Details ↗
                </button>

            </div>
        `;

        propertyGrid.appendChild(card);
    });
}

// ======================================
// SEARCH AND FILTER
// ======================================

function searchProperties() {

    const location = locationSearch.value
        .toLowerCase()
        .trim();

    const type = typeFilter.value;
    const maxPrice = priceFilter.value;
    const sort = sortFilter.value;

    let filtered = properties.filter(property => {

        const matchesLocation =
            property.location.toLowerCase().includes(location);

        const matchesType =
            type === "all" || property.type === type;

        const matchesPrice =
            maxPrice === "all" ||
            property.price <= Number(maxPrice);

        const matchesFavorite =
            !showingFavorites ||
            favorites.includes(property.id);

        return matchesLocation &&
            matchesType &&
            matchesPrice &&
            matchesFavorite;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderProperties(filtered);
}

// Search Button

searchBtn.addEventListener("click", () => {
    showingFavorites = false;
    searchProperties();

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });
});

// Enter Key Search

locationSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        showingFavorites = false;
        searchProperties();
    }
});

// Sort Properties

sortFilter.addEventListener("change", searchProperties);

// Change filters automatically

typeFilter.addEventListener("change", searchProperties);
priceFilter.addEventListener("change", searchProperties);

// ======================================
// FAVORITES FILTER
// ======================================

favoritesLink.addEventListener("click", () => {

    showingFavorites = !showingFavorites;

    searchProperties();

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

});

// ======================================
// SHOW ALL PROPERTIES
// ======================================

document.getElementById("showAllBtn").addEventListener("click", event => {

    event.preventDefault();

    showingFavorites = false;

    locationSearch.value = "";
    typeFilter.value = "all";
    priceFilter.value = "all";
    sortFilter.value = "featured";

    searchProperties();
});

// ======================================
// PROPERTY DETAILS MODAL
// ======================================

function openPropertyDetails(id) {

    const property = properties.find(item => item.id === id);

    if (!property) return;

    modalBody.innerHTML = `
        <img
            src="${escapeHTML(property.image)}"
            alt="${escapeHTML(property.name)}"
            class="modal-image">

        <div class="modal-details">

            <span class="property-category">
                ${escapeHTML(property.type)} PROPERTY
            </span>

            <h2 id="modalTitle">
                ${escapeHTML(property.name)}
            </h2>

            <p>📍 ${escapeHTML(property.location)}</p>

            <div class="modal-price">
                ${formatPrice(property.price)}
            </div>

            <div class="modal-meta">
                <span>🛏 ${property.bedrooms} Bedrooms</span>
                <span>🛁 ${property.bathrooms} Bathrooms</span>
                <span>▧ ${property.area} Sq.ft</span>
            </div>

            <p>${escapeHTML(property.description)}</p>

            <a
                href="#contact"
                class="dark-btn modal-contact">
                Enquire About This Property ↗
            </a>

        </div>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("closeModal").focus();
}

function closePropertyDetails() {

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

// Property Grid Click Events

propertyGrid.addEventListener("click", event => {

    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        const id = Number(favoriteButton.dataset.favorite);
        toggleFavorite(id);
        return;
    }

    const detailsButton = event.target.closest("[data-details]");

    if (detailsButton) {
        const id = Number(detailsButton.dataset.details);
        openPropertyDetails(id);
    }
});

// Close Modal

document.getElementById("closeModal").addEventListener(
    "click",
    closePropertyDetails
);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closePropertyDetails();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
        closePropertyDetails();
    }
});

// Close Modal When Enquiry Link Is Clicked

modalBody.addEventListener("click", event => {
    if (event.target.closest(".modal-contact")) {
        closePropertyDetails();
    }
});

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");
    });

});

// ======================================
// RESET FILTERS
// ======================================

document.getElementById("resetFilters").addEventListener("click", () => {

    showingFavorites = false;

    locationSearch.value = "";
    typeFilter.value = "all";
    priceFilter.value = "all";
    sortFilter.value = "featured";

    searchProperties();
});

// ======================================
// CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !phone || !message) {

        formMessage.style.color = "#c0392b";
        formMessage.textContent = "Please complete all fields.";

        return;
    }

    if (!emailPattern.test(email)) {

        formMessage.style.color = "#c0392b";
        formMessage.textContent = "Please enter a valid email address.";

        return;
    }

    if (!/^[0-9+\-\s()]{7,15}$/.test(phone)) {

        formMessage.style.color = "#c0392b";
        formMessage.textContent = "Please enter a valid phone number.";

        return;
    }

    formMessage.style.color = "#267b48";

    formMessage.textContent =
        `Thank you, ${name}! Your enquiry has been validated. This demo does not send it to a server yet.`;

    contactForm.reset();

});

// ======================================
// FOOTER YEAR
// ======================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// ======================================
// INITIALIZE WEBSITE
// ======================================

updateFavorites();


renderProperties(properties);
