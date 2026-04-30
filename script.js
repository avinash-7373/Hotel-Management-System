/* ================================
   GrandVista Hotel - Script.js
   Premium Interactions & Animations
================================= */

// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       Navbar Scroll Effect
    ================================= */
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    /* ================================
       Hero Image Slider
    ================================= */
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            if (i === index) slide.classList.add("active");
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    setInterval(nextSlide, 5000);

    /* ================================
       Testimonials Slider
    ================================= */
    const testimonials = document.querySelectorAll(".testimonial");
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonials.forEach((t, i) => {
            t.classList.remove("active");
            if (i === index) t.classList.add("active");
        });
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
    setInterval(nextTestimonial, 6000);

    /* ================================
       Room Modal Popup
    ================================= */
    const modal = document.getElementById("roomModal");
    const modalTitle = document.getElementById("modalTitle");
    const closeModal = document.querySelector(".modal .close");
    const detailButtons = document.querySelectorAll(".details-btn");

    detailButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            modalTitle.textContent = btn.dataset.room;
            modal.style.display = "block";
        });
    });
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });










    /* ================================
       Booking Form Validation
    ================================= */
    const bookingForm = document.getElementById("bookingForm");
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const checkin = document.getElementById("checkin").value;
        const checkout = document.getElementById("checkout").value;
        const guests = document.getElementById("guests").value;

        if (!name || !email || !checkin || !checkout || !guests) {
            alert("Please fill all fields correctly.");
            return;
        }
        if (new Date(checkout) <= new Date(checkin)) {
            alert("Check-out date must be after check-in date.");
            return;
        }
        alert("Booking Confirmed! Thank you for choosing GrandVista.");
        bookingForm.reset();
    });

    /* ================================
       Smooth Scrolling
    ================================= */
    document.querySelectorAll("nav ul li a").forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    /* ================================
       Scroll Animations
    ================================= */
    const fadeElements = document.querySelectorAll(".fade-up, .fade-in");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.2
    });
    fadeElements.forEach(el => observer.observe(el));

    /* ================================
       Back to Top Button
    ================================= */
    const backToTop = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });





    /* ================================
       Gallery Lightbox
    ================================= */
    const galleryItems = document.querySelectorAll(".gallery-item");
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const lightbox = document.createElement("div");
            lightbox.id = "lightbox";
            lightbox.style.position = "fixed";
            lightbox.style.top = "0";
            lightbox.style.left = "0";
            lightbox.style.width = "100%";
            lightbox.style.height = "100%";
            lightbox.style.background = "rgba(0,0,0,0.9)";
            lightbox.style.display = "flex";
            lightbox.style.alignItems = "center";
            lightbox.style.justifyContent = "center";
            lightbox.style.zIndex = "2000";
            const img = document.createElement("img");
            img.src = item.src;
            img.style.maxWidth = "90%";
            img.style.maxHeight = "90%";
            img.style.borderRadius = "10px";
            lightbox.appendChild(img);
            document.body.appendChild(lightbox);
            lightbox.addEventListener("click", () => {
                document.body.removeChild(lightbox);
            });
        });
    });

});