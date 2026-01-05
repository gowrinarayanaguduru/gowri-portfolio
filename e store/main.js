let subjects = {
    "1st Class": ["English", "Maths", "Telugu"],
    "2nd Class": ["English", "Maths", "Science"],
    "3rd Class": ["English", "Maths", "EVS"],
    "4th Class": ["English", "Maths", "Science"],
    "5th Class": ["English", "Maths", "Social Science"],
    "6th Class": ["English", "Maths", "Science", "Social"],
    "7th Class": ["English", "Maths", "Science", "Social"],
    "8th Class": ["English", "Maths", "Physics", "Chemistry"],
    "9th Class": ["English", "Maths", "Biology", "Physics"],
    "10th Class": ["English", "Maths", "Science", "Social"],
    "11th Class": ["Physics", "Chemistry", "Maths", "Biology"],
    "12th Class": ["Physics", "Chemistry", "Maths", "Computer Science"],
    "Diploma": ["Engineering Maths", "C Programming", "Electronics"],
    "B.Tech": ["Data Structures", "Operating Systems", "Machine Learning"]
};

let books = {
    "English": "ebooks/english.pdf",
    "Maths": "ebooks/maths.pdf",
    "Science": "ebooks/science.pdf",
    "Telugu": "ebooks/telugu.pdf",
    "EVS": "ebooks/evs.pdf",
    "Social Science": "ebooks/social.pdf",
    "Social": "ebooks/social.pdf",
    "Physics": "ebooks/physics.pdf",
    "Chemistry": "ebooks/chemistry.pdf",
    "Biology": "ebooks/biology.pdf",
    "Computer Science": "ebooks/computerscience.pdf",
    "Engineering Maths": "ebooks/engmaths.pdf",
    "C Programming": "ebooks/cprogramming.pdf",
    "Electronics": "ebooks/electronics.pdf",
    "Data Structures": "ebooks/datastructures.pdf",
    "Operating Systems": "ebooks/os.pdf",
    "Machine Learning": "ebooks/machinelearning.pdf"
};

let cart = [];
let navHistory = ['home']; // Stack for navigation state: 'home', 'subjects', 'books'
let currentClass = '';

function updateBreadcrumb(text) {
    const nav = document.getElementById('nav-controls');
    const title = document.getElementById('current-section-title');

    if (navHistory.length > 1) {
        nav.classList.remove('hidden');
        title.innerText = text;
    } else {
        nav.classList.add('hidden');
        title.innerText = '';
    }
}

// Show subjects when a class is selected
function showSubjects(className) {
    currentClass = className;
    let subjectContainer = document.getElementById("subjects");
    subjectContainer.innerHTML = "";

    subjects[className].forEach(sub => {
        // Using list items now
        subjectContainer.innerHTML += `
            <div class="list-item" onclick="showBooks('${sub}')" style="cursor: pointer;">
                <span>${sub}</span>
                <span style="color: var(--text-muted);">❯</span>
            </div>`;
    });

    document.getElementById("class-container").classList.add("hidden");
    document.getElementById("subject-selection").classList.remove("hidden");

    navHistory.push('subjects');
    updateBreadcrumb(`${className} / Subjects`);
}

// Show books when a subject is selected
function showBooks(subject) {
    let bookContainer = document.getElementById("books");

    // Check if book exists
    let actionBtn = books[subject]
        ? `<button class="btn-primary" onclick="addToCart('${subject}')">Add to Cart 🛒</button>`
        : `<button class="btn-secondary" disabled>Unavailable</button>`;

    bookContainer.innerHTML = `
        <div class="list-item">
            <div>
                <div style="font-size: 18px; font-weight: 600;">${subject} Textbook</div>
                <div style="font-size: 13px; color: var(--text-muted);">PDF Format</div>
            </div>
            ${actionBtn}
        </div>`;

    document.getElementById("subject-selection").classList.add("hidden");
    document.getElementById("books-container").classList.remove("hidden");

    navHistory.push('books');
    updateBreadcrumb(`${currentClass} / ${subject}`);
}

function goBack() {
    if (navHistory.length <= 1) return;

    const current = navHistory.pop();
    // After pop, we are at the previous state.
    // However, the hierarchy is linear: Home -> Subjects -> Books

    if (current === 'books') {
        // Back to subjects
        document.getElementById("books-container").classList.add("hidden");
        document.getElementById("subject-selection").classList.remove("hidden");
        updateBreadcrumb(`${currentClass} / Subjects`);
    } else if (current === 'subjects') {
        // Back to home
        document.getElementById("subject-selection").classList.add("hidden");
        document.getElementById("class-container").classList.remove("hidden");
        navHistory = ['home']; // Reset safely
        updateBreadcrumb('');
    }
}

// Add book to cart
function addToCart(subject) {
    if (!books[subject]) {
        alert("Book not found!");
        return;
    }

    if (!cart.includes(subject)) {
        cart.push(subject);
        document.getElementById("cart-count").innerText = cart.length;

        // Simple visual feedback could be added here
        const btn = event.target;
        const originalText = btn.innerText;
        btn.innerText = "Added! ✓";
        btn.style.background = "var(--success)";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
        }, 1500);
    } else {
        alert("Item is already in your cart.");
    }
}

// Open cart modal
function openCart() {
    let cartItems = document.getElementById("cart-items");

    if (cart.length === 0) {
        cartItems.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 20px;">Your cart is empty.</p>`;
    } else {
        cartItems.innerHTML = cart.map(sub => `
            <div class="cart-item">
                <span>${sub}</span>
                <button class="btn-secondary" style="padding: 4px 8px; font-size: 12px;" onclick="removeFromCart('${sub}')">Remove</button>
            </div>
        `).join("");
    }

    document.getElementById("cart-modal").classList.remove("hidden");
}

function removeFromCart(subject) {
    cart = cart.filter(item => item !== subject);
    document.getElementById("cart-count").innerText = cart.length;
    openCart(); // Re-render
}

// Download a single book
function downloadBook(subject) {
    let filePath = books[subject];
    if (!filePath) return;

    let link = document.createElement("a");
    link.href = filePath;
    link.download = filePath.split("/").pop(); // Extract file name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Download all books in cart
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    cart.forEach(downloadBook);
    // Optional: Clear cart after download?
    // cart = [];
    // document.getElementById("cart-count").innerText = "0";
    // closeCart();
}

// Close cart modal
function closeCart() {
    document.getElementById("cart-modal").classList.add("hidden");
}

/* Backwards compatibility shim just in case HTML calls old functions directly */
function backToClasses() { goBack(); }
function backToSubjects() { goBack(); }
