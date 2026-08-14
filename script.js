const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

//book now

const phoneNumber = "8277712313"; // Your WhatsApp number

function openWhatsApp(message) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappURL, "_blank");
}

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const bookRoom = document.getElementById("book-room");
  const bookCottage = document.getElementById("book-cottage");
  const bookTent = document.getElementById("book-tent");

  if (bookRoom)
    bookRoom.addEventListener("click", () => {
      openWhatsApp("Hello, I want to book Private Rooms now.");
    });

  if (bookCottage)
    bookCottage.addEventListener("click", () => {
      openWhatsApp("Hello, I want to book Private Cottages now.");
    });

  if (bookTent)
    bookTent.addEventListener("click", () => {
      openWhatsApp("Hello, I want to book Tent Stay now.");
    });
});

// Close mobile menu when clicking outside of it
document.addEventListener('click', (event) => {
  const isClickInsideMenu = navLinks.contains(event.target);
  const isClickOnMenuToggle = menuToggle.contains(event.target);

  if (!isClickInsideMenu && !isClickOnMenuToggle) {
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  }
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Slideshow for home page background
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlides() {
  slides.forEach((slide, index) => {
    slide.classList.remove('active');
    if (index === slideIndex) {
      slide.classList.add('active');
    }
  });
  slideIndex = (slideIndex + 1) % slides.length;
  setTimeout(showSlides, 5000); // Change slide every 5 seconds
}

if (slides.length > 0) {
  showSlides();
}

// Fade-in scroll effect for activity cards
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom >= 0
  );
}

function handleScroll() {
  const activityCards = document.querySelectorAll('.activity-card');
  activityCards.forEach(card => {
    if (isInViewport(card)) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', handleScroll);
window.addEventListener('load', handleScroll);

// Placeholder for testimonials slider initialization
// Will be implemented when testimonials section is added

//javascript for contact us

(function () {
    emailjs.init("Ht-teedkuFJH33Jt0"); // Your EmailJS public key
  })();

  document.getElementById("booking-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const form = this;
    const submitButton = form.querySelector('button[type="submit"]');

    // Format date to DD-MM-YYYY
    const rawDate = form.querySelector("#date").value;
    if (rawDate) {
      const parts = rawDate.split("-");
      const formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
      form.querySelector("#formattedDate").value = formattedDate;
    }

    // Show success alert immediately
    alert("✅ Message sent successfully!");
    
    // Disable submit button and change text
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    // Send form
    emailjs.sendForm("service_1vpdz7r", "template_79q638j", form)
      .then(() => {
        form.reset(); // ✅ reset after sending
      })
      .catch((err) => {
        alert("❌ Failed to send message!\n" + JSON.stringify(err));
      })
      .finally(() => {
        submitButton.disabled = false;
        submitButton.textContent = "Send Inquiry";
      });
  });