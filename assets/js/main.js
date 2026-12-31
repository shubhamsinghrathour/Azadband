/**
 * Azad Band Lucknow - Main Interactive JavaScript
 * Screen & Touch Optimized Interaction Logic + Google Analytics Event Tracking
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Scroll Effect on Header
  const header = document.getElementById("site-header");
  let lastScrollY = window.scrollY;

  function handleScroll() {
    const currentScrollY = window.scrollY;
    if (header) {
      if (currentScrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
    lastScrollY = currentScrollY;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // Initial check

  // 2. Touch-Friendly FAQ Accordion Handler
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", function (e) {
        e.preventDefault();
        const isActive = item.classList.contains("active");
        
        // Close siblings smoothly
        faqItems.forEach(i => {
          i.classList.remove("active");
          const icon = i.querySelector(".faq-question span:last-child");
          if (icon) icon.textContent = "▼";
        });
        
        // Toggle current item
        if (!isActive) {
          item.classList.add("active");
          const currentIcon = item.querySelector(".faq-question span:last-child");
          if (currentIcon) currentIcon.textContent = "▲";
        }
      });
    }
  });

  // 3. Contact & Booking Form Handler (Direct WhatsApp Submission + GA4 Lead Conversion Event)
  const bookingForm = document.getElementById("booking-enquiry-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      
      const name = document.getElementById("form-name")?.value.trim() || "";
      const phone = document.getElementById("form-phone")?.value.trim() || "";
      const eventType = document.getElementById("form-event-type")?.value || "Wedding / Baraat";
      const eventDate = document.getElementById("form-event-date")?.value || "Not Fixed Yet";
      const location = document.getElementById("form-location")?.value.trim() || "Lucknow";
      const message = document.getElementById("form-message")?.value.trim() || "No extra notes";

      if (!name || !phone) {
        alert("Please enter your Name and Contact Phone Number.");
        return;
      }

      // Track Google Analytics Conversion Event
      if (typeof gtag === "function") {
        gtag("event", "generate_lead", {
          event_category: "Booking",
          event_label: eventType,
          value: 1
        });
      }

      const whatsappText = `*New Booking Enquiry - Azad Band Lucknow*%0A%0A` +
        `👤 *Name:* ${encodeURIComponent(name)}%0A` +
        `📞 *Phone:* ${encodeURIComponent(phone)}%0A` +
        `🎉 *Service Required:* ${encodeURIComponent(eventType)}%0A` +
        `📅 *Date:* ${encodeURIComponent(eventDate)}%0A` +
        `📍 *Location:* ${encodeURIComponent(location)}%0A` +
        `💬 *Message:* ${encodeURIComponent(message)}`;

      // Redirect directly to WhatsApp (Primary: 9415028525)
      window.open(`https://wa.me/919415028525?text=${whatsappText}`, "_blank");
    });
  }

  // 4. Global Click Event Tracking for WhatsApp & Phone calls
  document.addEventListener("click", function (e) {
    const target = e.target.closest("a");
    if (!target) return;

    const href = target.getAttribute("href") || "";

    if (href.includes("wa.me") || href.includes("whatsapp")) {
      if (typeof gtag === "function") {
        gtag("event", "click_whatsapp", {
          event_category: "Engagement",
          event_label: "WhatsApp Chat CTA"
        });
      }
    } else if (href.startsWith("tel:")) {
      if (typeof gtag === "function") {
        gtag("event", "click_phone_call", {
          event_category: "Engagement",
          event_label: href
        });
      }
    }
  });

  // 5. Interactive Gallery Filter & Lightbox Controller
  const filterBtns = document.querySelectorAll(".gallery-filter-btn");
  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let visibleCards = Array.from(galleryCards);
  let currentIndex = 0;

  // Filter Buttons
  if (filterBtns.length > 0 && galleryCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", function () {
        filterBtns.forEach(b => b.classList.remove("active"));
        this.classList.add("active");

        const filterValue = this.getAttribute("data-filter");

        galleryCards.forEach(card => {
          const category = card.getAttribute("data-category");
          if (filterValue === "all" || category === filterValue) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });

        // Update list of currently visible cards for lightbox navigation
        visibleCards = Array.from(galleryCards).filter(c => c.style.display !== "none");
      });
    });
  }

  // Lightbox Open & Navigation
  function openLightbox(index) {
    if (!lightbox || visibleCards.length === 0) return;
    currentIndex = (index + visibleCards.length) % visibleCards.length;
    const currentCard = visibleCards[currentIndex];

    const imgSrc = currentCard.getAttribute("data-img") || currentCard.querySelector("img")?.src;
    const title = currentCard.getAttribute("data-title") || "";
    const desc = currentCard.getAttribute("data-desc") || "";

    if (lightboxImg) lightboxImg.src = imgSrc;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (galleryCards.length > 0) {
    galleryCards.forEach(card => {
      card.addEventListener("click", function () {
        const index = visibleCards.indexOf(this);
        if (index !== -1) {
          openLightbox(index);
        }
      });
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      openLightbox(currentIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", function (e) {
      e.stopPropagation();
      openLightbox(currentIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("active")) return;
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      openLightbox(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      openLightbox(currentIndex + 1);
    }
  });
});
