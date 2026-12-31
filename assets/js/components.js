/**
 * Azad Band Lucknow - Centralized Components System
 * Manages Header, Mobile Drawer, Footer, Floating WhatsApp & Mobile Action Bar
 * Single Source of Truth for the entire website.
 */

(function () {
  // Determine root path depth (e.g. if inside /services/ or /blog/ or root /)
  const isSubFolder = window.location.pathname.includes('/services/') || window.location.pathname.includes('/blog/');
  const rootPath = isSubFolder ? '../' : './';

  // Contact Information (Centralized NAP & Contacts)
  const CONTACT_INFO = {
    brandName: "Azad Band",
    fullName: "Azad Band Lucknow (Charbagh Wale)",
    tagline: "Lucknow's Heritage Wedding Band Since 1962",
    established: "1962",
    primaryPhone: "+91 94150 28525",
    primaryPhoneClean: "+919415028525",
    whatsapp: "+919415028525",
    whatsappMsg: encodeURIComponent("Hello Azad Band, I would like to enquire about booking for my upcoming wedding/event in Lucknow."),
    email: "azadbandlko@gmail.com",
    hours: "9:00 AM - 10:00 PM (All 7 Days)",
    contacts: [
      { name: "Ram Kumar Azad", phone: "+91 94150 28525", phoneClean: "+919415028525" },
      { name: "Himanshu Kant Azad", phone: "+91 95599 00004", phoneClean: "+919559900004" },
      { name: "Deepanshu Kant Azad", phone: "+91 95598 55557", phoneClean: "+919559855557" },
      { name: "Sudhanshu Kant Azad", phone: "+91 78973 67028", phoneClean: "+917897367028" }
    ],
    offices: [
      {
        title: "Main Office",
        address: "92/211 Near Mohan Hotel, Gautam Buddha Marg, Charbagh, Lucknow 226004",
        isMain: true
      },
      {
        title: "Indira Nagar Office",
        address: "7 Kailash Kunj, Ayodhya Road, Indira Nagar (Near Nilgiri Chauraha), Lucknow"
      },
      {
        title: "Basmandi Office",
        address: "Guru Govind Singh Marg, In Front of Rojgar Bhawan, Near Basmandi Chauraha, Lucknow"
      }
    ],
    social: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      youtube: "https://youtube.com"
    }
  };

  // Navigation Items
  const NAV_ITEMS = [
    { label: "Home", url: `${rootPath}index.html`, id: "home" },
    { label: "About Us", url: `${rootPath}about.html`, id: "about" },
    { label: "Services", url: `${rootPath}services.html`, id: "services" },
    { label: "Gallery", url: `${rootPath}gallery.html`, id: "gallery" },
    { label: "Videos", url: `${rootPath}videos.html`, id: "videos" },
    { label: "Reviews", url: `${rootPath}reviews.html`, id: "reviews" },
    { label: "Blog", url: `${rootPath}blog.html`, id: "blog" },
    { label: "Contact", url: `${rootPath}contact.html`, id: "contact" }
  ];

  // Helper to determine active page
  function getCurrentPageId() {
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";

    if (page === "" || page === "index.html") return "home";
    if (page.includes("about")) return "about";
    if (page.includes("services")) return "services";
    if (page.includes("gallery")) return "gallery";
    if (page.includes("videos")) return "videos";
    if (page.includes("reviews")) return "reviews";
    if (page.includes("blog")) return "blog";
    if (page.includes("contact")) return "contact";
    if (page.includes("privacy-policy")) return "privacy";
    if (page.includes("terms-and-conditions")) return "terms";
    return "";
  }

  // Render Header Component
  function renderHeader() {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    const currentId = getCurrentPageId();

    const navLinksHtml = NAV_ITEMS.map(item => `
      <a href="${item.url}" class="nav-link ${currentId === item.id ? 'active' : ''}">${item.label}</a>
    `).join("");

    const drawerLinksHtml = NAV_ITEMS.map(item => `
      <a href="${item.url}" class="drawer-link ${currentId === item.id ? 'active' : ''}">${item.label}</a>
    `).join("");

    headerEl.innerHTML = `
      <!-- Top Bar -->
      <div class="header-topbar">
        <div class="container topbar-content">
          <div class="topbar-left">
            <span class="topbar-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              <span>Heritage Wedding Band Since ${CONTACT_INFO.established}</span>
            </span>
            <span class="topbar-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Charbagh • Indira Nagar • Basmandi (Lucknow)</span>
            </span>
          </div>
          <div class="topbar-right">
            <a href="tel:${CONTACT_INFO.primaryPhoneClean}" class="topbar-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>${CONTACT_INFO.primaryPhone} (Ram Kumar Azad)</span>
            </a>
            <a href="https://wa.me/${CONTACT_INFO.whatsapp}?text=${CONTACT_INFO.whatsappMsg}" target="_blank" rel="noopener" class="topbar-item" style="color: #4ade80;">
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Main Navigation -->
      <div class="header-main">
        <div class="container header-container">
          <a href="${rootPath}index.html" class="brand-logo-link" aria-label="Azad Band Lucknow Home">
            <img src="${rootPath}assets/images/logo.png" alt="Azad Band Lucknow Logo" class="brand-logo-img">
          </a>

          <nav class="nav-menu" aria-label="Main Navigation">
            ${navLinksHtml}
          </nav>

          <div class="header-cta-group">
            <a href="${rootPath}contact.html" class="btn btn-primary">
              <span>Book Azad Band</span>
            </a>
            <button class="mobile-toggle-btn" id="mobile-menu-toggle" aria-label="Toggle Navigation Menu">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Drawer Navigation -->
      <div class="drawer-overlay" id="drawer-overlay"></div>
      <div class="mobile-drawer" id="mobile-drawer">
        <div class="drawer-header">
          <img src="${rootPath}assets/images/logo.png" alt="Azad Band Logo" style="height: 42px;">
          <button class="drawer-close" id="drawer-close" aria-label="Close Menu">&times;</button>
        </div>
        <div class="drawer-links">
          ${drawerLinksHtml}
        </div>
        <div style="margin-top: auto; display: flex; flex-direction: column; gap: 10px;">
          <div style="font-size: 0.85rem; color: var(--azad-gold); text-align: center;">
            📞 9415028525 | 9559900004 | 9559855557 | 7897367028
          </div>
          <a href="${rootPath}contact.html" class="btn btn-primary" style="width: 100%;">Book Band Now</a>
          <a href="https://wa.me/${CONTACT_INFO.whatsapp}?text=${CONTACT_INFO.whatsappMsg}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width: 100%;">WhatsApp Us</a>
        </div>
      </div>
    `;

    // Bind drawer events
    setupDrawer();
  }

  function setupDrawer() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const closeBtn = document.getElementById("drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    const overlay = document.getElementById("drawer-overlay");

    if (!toggleBtn || !drawer || !overlay) return;

    function openDrawer() {
      drawer.classList.add("open");
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      overlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    toggleBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    overlay.addEventListener("click", closeDrawer);
  }

  // Render Footer Component
  function renderFooter() {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.innerHTML = `
      <div class="footer-top">
        <div class="container footer-grid">
          
          <!-- Col 1: Brand & Heritage -->
          <div class="footer-brand">
            <img src="${rootPath}assets/images/logo.png" alt="Azad Band Lucknow" class="footer-logo">
            <p>
              ${CONTACT_INFO.tagline}. Making weddings, baraats and royal celebrations grand, musical and unforgettable with over six decades of excellence and trust.
            </p>
            <div class="heritage-tag dark">
              <span>ESTD. ${CONTACT_INFO.established} • CHARBAGH, LUCKNOW</span>
            </div>
            <div class="footer-socials">
              <a href="${CONTACT_INFO.social.facebook}" target="_blank" rel="noopener" class="social-icon-btn" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="${CONTACT_INFO.social.instagram}" target="_blank" rel="noopener" class="social-icon-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="${CONTACT_INFO.social.youtube}" target="_blank" rel="noopener" class="social-icon-btn" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#4A0710"/></svg>
              </a>
            </div>
          </div>

          <!-- Col 2: Quick Links -->
          <div class="footer-col">
            <h4 class="footer-title">Quick Links</h4>
            <div class="footer-links">
              <a href="${rootPath}index.html">Home</a>
              <a href="${rootPath}about.html">About Legacy</a>
              <a href="${rootPath}services.html">All Services</a>
              <a href="${rootPath}gallery.html">Photo Gallery</a>
              <a href="${rootPath}videos.html">Video Portfolio</a>
              <a href="${rootPath}reviews.html">Client Reviews</a>
              <a href="${rootPath}blog.html">Wedding Blog</a>
              <a href="${rootPath}contact.html">Contact & Booking</a>
            </div>
          </div>

          <!-- Col 3: All Services in Lucknow -->
          <div class="footer-col">
            <h4 class="footer-title">Services in Lucknow</h4>
            <div class="footer-links">
              <a href="${rootPath}services/wedding-band-in-lucknow.html">Wedding Band in Lucknow</a>
              <a href="${rootPath}services/brass-band.html">Brass Band in Lucknow</a>
              <a href="${rootPath}services/dj-trolley.html">DJ Trolley in Lucknow</a>
              <a href="${rootPath}services/dhol-bhangra.html">Dhol Bhangra in Lucknow</a>
              <a href="${rootPath}services/ghodi-baggi.html">Ghodi & Baggi in Lucknow</a>
              <a href="${rootPath}services/vintage-car.html">Vintage Car in Lucknow</a>
              <a href="${rootPath}services/shehnai.html">Shehnai Players in Lucknow</a>
              <a href="${rootPath}services/aatishbaji.html">Aatishbaji in Lucknow</a>
              <a href="${rootPath}services/floor-dj.html">Floor DJ in Lucknow</a>
            </div>
          </div>

          <!-- Col 4: Contact & Offices -->
          <div class="footer-col">
            <h4 class="footer-title">Contact & Offices</h4>
            <div class="footer-contact-info">
              <div class="footer-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span><strong>Main Office:</strong> 92/211 Near Mohan Hotel, Gautam Buddha Marg, Charbagh, Lucknow 226004</span>
              </div>
              <div class="footer-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span><strong>Indira Nagar:</strong> 7 Kailash Kunj, Ayodhya Road (Near Nilgiri Chauraha)</span>
              </div>
              <div class="footer-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span><strong>Basmandi:</strong> Guru Govind Singh Marg, Opp. Rojgar Bhawan, Near Basmandi Chauraha</span>
              </div>
              <div class="footer-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <div style="display: flex; flex-direction: column; gap: 4px;">
                  <a href="tel:+919415028525">+91 94150 28525 (Ram Kumar Azad)</a>
                  <a href="tel:+919559900004">+91 95599 00004 (Himanshu Kant Azad)</a>
                  <a href="tel:+919559855557">+91 95598 55557 (Deepanshu Kant Azad)</a>
                  <a href="tel:+917897367028">+91 78973 67028 (Sudhanshu Kant Azad)</a>
                </div>
              </div>
              <div class="footer-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <a href="mailto:${CONTACT_INFO.email}">${CONTACT_INFO.email}</a>
              </div>
              <div class="footer-contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${CONTACT_INFO.hours}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Footer Bottom Bar -->
      <div class="footer-bottom">
        <div class="container footer-bottom-flex">
          <p>© ${new Date().getFullYear()} ${CONTACT_INFO.fullName}. All Rights Reserved.</p>
          <div style="display: flex; gap: 16px; align-items: center; font-size: 0.8125rem; flex-wrap: wrap;">
            <span>Website Managed &amp; Created By <a href="https://www.linkedin.com/in/shubhamsinghrathour/" target="_blank" rel="noopener noreferrer" style="color: var(--azad-gold); font-weight: 600; text-decoration: underline;">Shubham Singh</a></span>
            <span style="color: rgba(200,155,60,0.4);">•</span>
            <a href="${rootPath}privacy-policy.html" style="color: rgba(255,248,234,0.75);">Privacy Policy</a>
            <span style="color: rgba(200,155,60,0.4);">•</span>
            <a href="${rootPath}terms-and-conditions.html" style="color: rgba(255,248,234,0.75);">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    `;
  }

  // Render Mobile Floating Action Bar & WhatsApp Widget
  function renderActionWidgets() {
    // 1. Floating WhatsApp Button
    if (!document.getElementById("floating-whatsapp-btn")) {
      const waBtn = document.createElement("a");
      waBtn.id = "floating-whatsapp-btn";
      waBtn.className = "floating-whatsapp";
      waBtn.href = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${CONTACT_INFO.whatsappMsg}`;
      waBtn.target = "_blank";
      waBtn.rel = "noopener";
      waBtn.setAttribute("aria-label", "Chat on WhatsApp with Azad Band");
      waBtn.innerHTML = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.477-.15-.678.15-.2.3-.777.98-1.028 1.28-.25.3-.502.34-.803.19-.301-.15-1.272-.469-2.423-1.496-.896-.799-1.5-1.786-1.676-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.35.452-.525.15-.175.2-.3.301-.501.101-.201.051-.376-.025-.526-.076-.15-.678-1.636-.93-2.242-.244-.59-.492-.51-.678-.52l-.578-.01c-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.513c0 1.483 1.08 2.915 1.23 3.116.15.2 2.125 3.245 5.15 4.552.719.311 1.281.497 1.719.636.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.03-1.43.25-.703.25-1.306.175-1.43-.075-.125-.276-.2-.577-.35z"/>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/>
        </svg>
      `;
      document.body.appendChild(waBtn);
    }

    // 2. Mobile Sticky Bottom Bar (Call | WhatsApp | Book)
    if (!document.getElementById("mobile-sticky-action-bar")) {
      const stickyBar = document.createElement("div");
      stickyBar.id = "mobile-sticky-action-bar";
      stickyBar.className = "mobile-sticky-bar";
      stickyBar.innerHTML = `
        <div class="mobile-sticky-grid">
          <a href="tel:${CONTACT_INFO.primaryPhoneClean}" class="mobile-sticky-btn call">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>Call</span>
          </a>
          <a href="https://wa.me/${CONTACT_INFO.whatsapp}?text=${CONTACT_INFO.whatsappMsg}" target="_blank" rel="noopener" class="mobile-sticky-btn whatsapp">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>
            <span>WhatsApp</span>
          </a>
          <a href="${rootPath}contact.html" class="mobile-sticky-btn book">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>Book Now</span>
          </a>
        </div>
      `;
      document.body.appendChild(stickyBar);
    }
  }

  // 3. Automated Background Photo Carousel for Hero & Page Banners
  function renderHeroCarousel() {
    const banners = document.querySelectorAll(".page-banner, .hero-section");
    if (!banners.length) return;

    // Curated high-resolution photo set for background carousel
    const carouselImages = [
      `${rootPath}assets/images/gallery/royal-azad-band-banner.jpg`,
      `${rootPath}assets/images/gallery/brass-band-procession-1.jpg`,
      `${rootPath}assets/images/gallery/vintage-car-1.jpg`,
      `${rootPath}assets/images/gallery/dj-trolley-lighting-1.jpg`,
      `${rootPath}assets/images/gallery/chhatri-lighting-setup-1.jpg`,
      `${rootPath}assets/images/gallery/wedding-band-uniformed-crew.jpg`,
      `${rootPath}assets/images/gallery/baraat-celebration-2.jpg`,
      `${rootPath}assets/images/gallery/dhol-tasha-troupe-1.jpg`
    ];

    banners.forEach(banner => {
      if (banner.querySelector(".banner-carousel-bg")) return;

      const carouselWrap = document.createElement("div");
      carouselWrap.className = "banner-carousel-bg";
      carouselWrap.setAttribute("aria-hidden", "true");

      const slidesHtml = carouselImages.map((img, idx) => `
        <div class="carousel-slide ${idx === 0 ? 'active' : ''}" style="background-image: url('${img}');"></div>
      `).join("");

      carouselWrap.innerHTML = `
        ${slidesHtml}
        <div class="carousel-overlay"></div>
      `;

      banner.insertBefore(carouselWrap, banner.firstChild);

      // Auto cycle slides every 4.5 seconds
      const slides = carouselWrap.querySelectorAll(".carousel-slide");
      let activeIndex = 0;

      setInterval(() => {
        slides[activeIndex].classList.remove("active");
        activeIndex = (activeIndex + 1) % slides.length;
        slides[activeIndex].classList.add("active");
      }, 4500);
    });
  }

  // Initialize on DOMContentLoaded
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    renderActionWidgets();
    renderHeroCarousel();
  });
})();
