
// ==========================================
// BHAY-NAP - BOARDING HOUSE FINDER
// Updated JavaScript - No Favorites Feature
// ==========================================

// BOARDING HOUSE DATA

const houses = [
    {
        id: 1,
        name: "Green Haven Boarding House",
        location: "Hamtic, Antique",
        price: 2500,
        type: "Single Room",
        image: "https://a0.muscache.com/im/pictures/3a82350a-da40-4761-94e7-74d613610685.jpg?im_w=720",
        gallery: [
            "https://a0.muscache.com/im/pictures/3a82350a-da40-4761-94e7-74d613610685.jpg?im_w=720",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/785638541.jpg?k=f92f4600162e9a5165162254ce0243a6c2fbaa1ca637674c028471340d2b9287&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/700691860.jpg?k=1c1f50af76fe1fbc4214d9f5c53325127ab8194df6758c0ad31f633f870489cc&o=",
            "data:image/jpeg;base64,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"
        ],
        description: "A simple and affordable private room suitable for students.",
        amenities: ["Bed", "Electricity", "Water", "Study Area"],
        owner: "Maria Santos",
        phone: "09677435210"
    },
    {
        id: 2,
        name: "Casa Student Residence",
        location: "Hamtic, Antique",
        price: 1800,
        type: "Shared Room",
        image: "https://odfcdn.dormy.ph/internal/img/to_webp%2Cwebp_q_80%2Crs_360xauto%2Clightness_5/ff3cd744-8af1-7e38-0da8-3ab22e67fa51.jpeg",
        gallery: [
            "https://odfcdn.dormy.ph/internal/img/to_webp%2Cwebp_q_80%2Crs_360xauto%2Clightness_5/ff3cd744-8af1-7e38-0da8-3ab22e67fa51.jpeg",
            "https://maniladormitory.com/wp-content/uploads/2022/09/VCON-Suites-Sta-Cruz-Dormitory-18-scaled.jpg",
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/ec/70/ab/photo0jpg.jpg?h=1200&s=1&w=1200",
            "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM1NTAzNjg3MjI0NTMwOTcyMA%3D%3D/original/fb8ccd96-d744-49aa-a067-48e4359e867b.jpeg?im_w=720"
        ],
        description: "A basic shared room for students looking for affordable accommodation.",
        amenities: ["Bed", "Shared Bathroom", "Electricity", "Water"],
        owner: "Juan Dela Cruz",
        phone: "09908434221"
    },
    {
        id: 3,
        name: "Student Corner House",
        location: "San Jose, Antique",
        price: 2000,
        type: "Single Room",
        image: "https://media.karousell.com/media/photos/products/2023/6/27/bataan_house__lot_in_san_pablo_1687873507_6ebde99d_progressive",
        gallery: [
            "https://media.karousell.com/media/photos/products/2023/6/27/bataan_house__lot_in_san_pablo_1687873507_6ebde99d_progressive",
            "https://q-xx.bstatic.com/xdata/images/hotel/840x460/389497993.jpg?k=d334ed023697f7d5b50740f08f2626e0c54b70d1f7818c925652bda6dc39c0b8&o=",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/498921377.jpg?k=4625896cdd890ae80178f8e32e335656e5fb4e87374634bd966fb8118afb1665&o=",
            "https://pix10.agoda.net/hotelImages/agoda-homes/7032055/4c5887e7eb098c5845ff1522409f61c0.jpg?ca=9&ce=1&s=1024x768"
        ],
        description: "A small private room with basic facilities for students.",
        amenities: ["Private Room", "Bed", "Electricity", "Water"],
        owner: "Ana Reyes",
        phone: "095463250803"
    },
    {
        id: 4,
        name: "Bahay ni Lola",
        location: "Tobias Fornier, Antique",
        price: 1500,
        type: "Bed Space",
        image: "https://ik.imagekit.io/tvlk/apr-asset/TzEv3ZUmG4-4Dz22hvmO9NUDzw1DGCIdWl4oPtKumOg%3D/lodging/111000000/110810000/110803700/110803636/a1e25606_z.jpg?_src=imagekit&tr=q-80%2Cc-at_max%2Cw-1280%2Ch-720",
        gallery: [
            "https://ik.imagekit.io/tvlk/apr-asset/TzEv3ZUmG4-4Dz22hvmO9NUDzw1DGCIdWl4oPtKumOg%3D/lodging/111000000/110810000/110803700/110803636/a1e25606_z.jpg?_src=imagekit&tr=q-80%2Cc-at_max%2Cw-1280%2Ch-720",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/640552768.jpg?k=86d3a2543421be2cad4e677d955b08257c75f8842a5ab34522b8b9c53bc77427&o=",
            "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
            "https://cf.bstatic.com/xdata/images/hotel/max1024x768/630196994.jpg?k=819175cc44081c2bfe2ac41dd519b02d7cb1aff4f80e7bac30f42f33a24369cb&o="
        ],
        description: "A low-cost bed space with shared facilities for students.",
        amenities: ["Bed Space", "Shared Bathroom", "Water", "Electricity"],
        owner: "Roberto Garcia",
        phone: "09780923614"
    },
    {
        id: 5,
        name: "Comfort Nest Dormitory",
        location: "Sibalom, Antique",
        price: 1000,
        type: "Shared Room",
        image: "https://www.all-real-estate.com/uploaded_files/8/1/1/4/81143113d1b63988e83dee314d5cd7ed.jpg",
        gallery: [
            "https://www.all-real-estate.com/uploaded_files/8/1/1/4/81143113d1b63988e83dee314d5cd7ed.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyVuutz68iiPMjOptor9ypKxByuVY7qS4nbNpM5HAtoA&s=10",
            "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=80"
        ],
        description: "A simple shared dormitory room with basic facilities.",
        amenities: ["Bed", "Shared Room", "Water", "Electricity"],
        owner: "Liza Mendoza",
        phone: "09233895043"
    },
    {
        id: 6,
        name: "Maple Leaf Rooms",
        location: "Hamtic, Antique",
        price: 1500,
        type: "Single Room",
        image: "https://odfcdn.dormy.ph/internal/img/rs_600xauto%2Cto_webp/b99eb229-301a-4fc0-2eed-ae53985616ab.jpeg",
        gallery: [
            "https://odfcdn.dormy.ph/internal/img/rs_600xauto%2Cto_webp/b99eb229-301a-4fc0-2eed-ae53985616ab.jpeg",
            "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
        ],
        description: "A basic private boarding room for students who want their own space.",
        amenities: ["Private Room", "Bed", "Water", "Electricity"],
        owner: "Mark Anthony Cruz",
        phone: "09367849920"
    }
];


// ==========================================
// LOCAL STORAGE
// ==========================================

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

let currentUser = readStorage("bhaynap_user", null);

// ==========================================
// DISPLAY BOARDING HOUSES
// ==========================================

function renderHouses(list) {
    const grid = document.getElementById("listingGrid");
    const count = document.getElementById("listingCount");

    if (!grid || !count) return;

    count.textContent =
        `${list.length} boarding house${list.length !== 1 ? "s" : ""} found`;

    if (list.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h3>No boarding houses found 🏠</h3>
                <p>Try changing your search, rent, or room type.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = list.map(house => `
        <div class="house-card">

            <div class="house-image">
                <img
                    src="${house.image}"
                    alt="${house.name}"
                    loading="lazy"
                >

                <span class="house-badge">${house.type}</span>
            </div>

            <div class="house-info">

                <h3>${house.name}</h3>

                <p class="location">
                    📍 ${house.location}
                </p>

                <div class="price">
                    ₱${house.price.toLocaleString("en-PH")}
                    <span>/ month</span>
                </div>

                <div class="house-meta">
                    <span>🛏 ${house.type}</span>
                    <span>👥 Student Friendly</span>
                </div>

                <div class="card-actions">

                    <button
                        class="details-btn"
                        onclick="showDetails(${house.id})"
                    >
                        View Details
                    </button>

                    <button
                        class="contact-btn"
                        onclick="showContact(${house.id})"
                    >
                        Contact
                    </button>

                </div>
            </div>
        </div>
    `).join("");
}




function togglePassword(inputId, button) {

    const passwordInput = document.getElementById(inputId);
    const icon = button.querySelector("i");

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");

        button.setAttribute("aria-label", "Hide password");

    } else {

        passwordInput.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");

        button.setAttribute("aria-label", "Show password");

    }
}
// ==========================================
// SEARCH AND FILTERS
// ==========================================

function applyFilters() {
    const search = document
        .getElementById("searchInput").value
        .toLowerCase().trim();

    const rentValue = document.getElementById("rentInput").value;
    const room = document.getElementById("roomFilter").value;
    const sort = document.getElementById("sortFilter").value;

    let filtered = houses.filter(house => {

        const matchesSearch =
            house.name.toLowerCase().includes(search) ||
            house.location.toLowerCase().includes(search);

        const matchesRent =
            rentValue === "" || house.price <= Number(rentValue);

        const matchesRoom =
            room === "all" || house.type === room;

        return matchesSearch && matchesRent && matchesRoom;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderHouses(filtered);
}

function resetFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("rentInput").value = "";
    document.getElementById("roomFilter").value = "all";
    document.getElementById("sortFilter").value = "default";

    renderHouses(houses);
}

// ==========================================
// HOUSE DETAILS
// ==========================================

function showDetails(id) {
    const house = houses.find(h => h.id === id);

    if (!house) return;

    const gallery = house.gallery || [house.image];

    document.getElementById("detailsContent").innerHTML = `

        <div class="house-gallery">

            <img
                id="mainHousePhoto"
                class="detail-image"
                src="${gallery[0]}"
                alt="${house.name}"
            >

            <div class="gallery-thumbnails">

                ${gallery.map((photo, index) => `
                    <img
                        src="${photo}"
                        alt="Room photo ${index + 1}"
                        class="gallery-thumb ${index === 0 ? "selected" : ""}"
                        onclick="changeHousePhoto(${id}, ${index})"
                    >
                `).join("")}

            </div>
        </div>

        <span class="tag">${house.type}</span>

        <h2>${house.name}</h2>

        <p class="location">
            📍 ${house.location}
        </p>

        <div class="detail-price">
            ₱${house.price.toLocaleString("en-PH")} / month
        </div>

        <p class="detail-description">
            ${house.description}
        </p>

        <h3>Room Amenities</h3>

        <div class="amenities">
            ${house.amenities.map(item => `
                <span>✓ ${item}</span>
            `).join("")}
        </div>

        <h3 class="gallery-heading">
            Accommodation Photos
        </h3>

        <p class="gallery-caption">
            Explore the room and interior spaces.
        </p>

        <div class="detail-actions">

            <button
                class="btn-primary"
                onclick="showContact(${house.id})"
            >
                Contact Owner
            </button>

        </div>
    `;

    openModal("detailsModal");
}

// ==========================================
// CHANGE HOUSE PHOTO
// ==========================================

function changeHousePhoto(houseId, photoIndex) {
    const house = houses.find(h => h.id === houseId);

    if (!house) return;

    const gallery = house.gallery || [house.image];

    if (!gallery[photoIndex]) return;

    const mainPhoto = document.getElementById("mainHousePhoto");

    if (!mainPhoto) return;

    mainPhoto.src = gallery[photoIndex];

    document.querySelectorAll(".gallery-thumb").forEach((thumb, index) => {
        thumb.classList.toggle(
            "selected",
            index === photoIndex
        );
    });
}

// ==========================================
// CONTACT OWNER
// ==========================================

function showContact(id) {
    const house = houses.find(h => h.id === id);

    if (!house) return;

    document.getElementById("contactContent").innerHTML = `

        <span class="tag">OWNER INFORMATION</span>

        <h2>${house.name}</h2>

        <p class="location">
            📍 ${house.location}
        </p>

        <hr style="margin:20px 0;border:0;border-top:1px solid #e4e7de">

        <h3>Contact Details</h3>

        <p style="margin-top:15px">
            👤 <strong>${house.owner}</strong>
        </p>

        <p style="margin-top:12px">
            📞 ${house.phone}
        </p>

        <p style="margin-top:12px">
            💰 ₱${house.price.toLocaleString("en-PH")} / month
        </p>

    
    `;

    closeModal("detailsModal");
    openModal("contactModal");
}

function copyContact(phone) {
    if (!phone || phone === "Contact information not provided") {
        alert("The owner's phone number has not been provided yet.");
        return;
    }

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(phone)
            .then(() => alert("Phone number copied!"))
            .catch(() => alert("Phone number: " + phone));
    } else {
        alert("Phone number: " + phone);
    }
}

// ==========================================
// SIGN UP
// ==========================================

function signup(event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();

    const email = document.getElementById("signupEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("signupPassword").value;

    let users = readStorage("bhaynap_users", []);

    if (users.some(user => user.email === email)) {
        alert("This email is already registered.");
        return;
    }

    const newUser = {
        name,
        email,
        password
    };

    users.push(newUser);

    localStorage.setItem(
        "bhaynap_users",
        JSON.stringify(users)
    );

    currentUser = { name, email };

    localStorage.setItem(
        "bhaynap_user",
        JSON.stringify(currentUser)
    );

    closeModal("signupModal");

    document.querySelector("#signupModal form").reset();

    updateUserDisplay();

    alert("Account created successfully! Welcome to BHAY-NAP.");
}

// ==========================================
// LOG IN
// ==========================================

function login(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const users = readStorage("bhaynap_users", []);

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        alert("Incorrect email or password.");
        return;
    }

    currentUser = {
        name: user.name,
        email: user.email
    };

    localStorage.setItem(
        "bhaynap_user",
        JSON.stringify(currentUser)
    );

    closeModal("loginModal");

    document.querySelector("#loginModal form").reset();

    updateUserDisplay();

    alert("Login successful! Welcome, " + user.name);
}

// ==========================================
// LOG OUT
// ==========================================

function logout() {
    currentUser = null;

    localStorage.removeItem("bhaynap_user");

    updateUserDisplay();

    alert("You have logged out.");
}

// ==========================================
// UPDATE USER DISPLAY
// ==========================================

function updateUserDisplay() {
    const display = document.getElementById("userDisplay");
    const logoutBtn = document.getElementById("logoutBtn");

    const loginButtons = document.querySelectorAll(
        ".nav-actions > button:not(#logoutBtn)"
    );

    if (currentUser) {
        display.textContent = "Hi, " + currentUser.name;

        logoutBtn.classList.remove("hidden");

        loginButtons.forEach(button => {
            button.classList.add("hidden");
        });

    } else {
        display.textContent = "";

        logoutBtn.classList.add("hidden");

        loginButtons.forEach(button => {
            button.classList.remove("hidden");
        });
    }
}

// ==========================================
// MODAL FUNCTIONS
// ==========================================

function openLogin() {
    openModal("loginModal");
}

function openSignup() {
    openModal("signupModal");
}

function openModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.add("show");
        document.body.style.overflow = "hidden";
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);

    if (modal) {
        modal.classList.remove("show");

        if (!document.querySelector(".modal.show")) {
            document.body.style.overflow = "";
        }
    }
}

function switchModal(from, to) {
    closeModal(from);
    openModal(to);
}

// ==========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal(modal.id);
        }

    });

});

// CLOSE MODAL USING ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal.show").forEach(modal => {
            closeModal(modal.id);
        });

    }

});

// ==========================================
// SEARCH USING ENTER
// ==========================================

document.getElementById("searchInput").addEventListener("keydown", event => {

    if (event.key === "Enter") {
        applyFilters();
    }

});

document.getElementById("rentInput").addEventListener("keydown", event => {

    if (event.key === "Enter") {
        applyFilters();
    }

});

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

updateUserDisplay();

renderHouses(houses);
