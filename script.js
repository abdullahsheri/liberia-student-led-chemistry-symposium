// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu when a navigation link is selected

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        });

    });

    // Close menu when clicking outside it

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        }

    });

}


// 2. AUTOMATIC FOOTER YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 3. FIRST CHEMISTRY SYMPOSIUM PHOTO GALLERY

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImageIndex = 0;
let previousFocusedElement = null;


// Open the selected photograph

function openLightbox(index) {

    if (!galleryImages.length || !lightbox) {
        return;
    }

    currentImageIndex = index;
    previousFocusedElement = document.activeElement;

    updateLightbox();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    lightboxClose.focus();

}


// Update the enlarged photograph and caption

function updateLightbox() {

    const selectedImage = galleryImages[currentImageIndex];

    if (!selectedImage) {
        return;
    }

    const galleryItem = selectedImage.closest(".gallery-item");

    const heading = galleryItem
        ? galleryItem.querySelector("figcaption h3")
        : null;

    const caption = heading
        ? heading.textContent
        : selectedImage.alt;

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    lightboxCaption.textContent = caption;

    lightboxCounter.textContent =
        `Photograph ${currentImageIndex + 1} of ${galleryImages.length}`;

}


// Close the lightbox

function closeLightbox() {

    if (!lightbox) {
        return;
    }

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    lightboxImage.src = "";
    lightboxImage.alt = "";

    if (previousFocusedElement) {
        previousFocusedElement.focus();
    }

}


// Display the next photograph

function showNextImage() {

    if (!galleryImages.length) {
        return;
    }

    currentImageIndex =
        (currentImageIndex + 1) % galleryImages.length;

    updateLightbox();

}


// Display the previous photograph

function showPreviousImage() {

    if (!galleryImages.length) {
        return;
    }

    currentImageIndex =
        (currentImageIndex - 1 + galleryImages.length)
        % galleryImages.length;

    updateLightbox();

}


// Attach click events to gallery photographs

galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {

        openLightbox(index);

    });

});


// Lightbox buttons

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", showNextImage);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", showPreviousImage);
}


// Close lightbox when clicking the dark background

if (lightbox) {

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


// Keyboard controls for the gallery

document.addEventListener("keydown", (event) => {

    if (!lightbox || !lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {

        closeLightbox();

    } else if (event.key === "ArrowRight") {

        showNextImage();

    } else if (event.key === "ArrowLeft") {

        showPreviousImage();

    }

});


// 4. CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        // Check that all fields contain information

        if (!name || !email || !subject || !message) {

            alert("Please complete all the required fields.");

            return;

        }

        // Prepare the email

        const recipient = "adamchemistryteacher@gmail.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        // Open the visitor's default email application

        window.location.href = mailtoLink;

    });

}
