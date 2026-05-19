/* =============================================
   CAMARINES SUR TOURISM — main.js
   All interactive features for the website
   ============================================= */

/* ─────────────────────────────────────────────
   1. NAVBAR — Scroll shadow + Active link highlight
   ───────────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.querySelector('.cs-navbar');

  /* Add a shadow when the user scrolls down */
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.35)';
      } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.25)';
      }
    });
  }

// Placeholder for Tourist Destinations Array [cite: 68]
const destinations = [
    {
        name: "Caramoan Islands",
        municipality: "Caramoan",
        category: "Island",
        description: "Pristine white sand beaches and limestone formations.",
        image: "images/caramoan.jpg"
    }
    // More destinations will be added here
];

// Function to initialize components on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log("CamSur Tourism Site Loaded Successfully.");
    
    // Future logic for Dynamic Cards  and Search [cite: 69] goes here
});

// Example of Form Validation Logic 
function validateInquiryForm() {
    // Logic for required name [cite: 102], valid email[cite: 103], etc.
}


  /* Highlight the nav link that matches the current page */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.cs-navbar .nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();




/* ─────────────────────────────────────────────
   2. SCROLL FADE-IN ANIMATION
   Adds a 'visible' class when elements enter the viewport
   ───────────────────────────────────────────── */
(function initScrollAnimations() {
  /* Apply base fade style to animatable elements */
  const targets = document.querySelectorAll(
    '.dest-card, .category-card, .food-card, .info-card, .festival-card, ' +
    '.relax-feature-card, .heritage-card, .reason-card, .culture-card, ' +
    '.tip-card, .food-row-card, .stat-item, .timeline-item'
  );

  targets.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  /* Use IntersectionObserver to trigger the animation */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(function (el) { observer.observe(el); });
  } else {
    /* Fallback for older browsers — show everything */
    targets.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }
})();


/* ─────────────────────────────────────────────
   3. BACK TO TOP BUTTON
   Appears after scrolling 300px; scrolls to top on click
   ───────────────────────────────────────────── */
(function initBackToTop() {
  /* Create the button */
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.innerHTML = '↑';
  btn.title = 'Back to top';
  btn.setAttribute('aria-label', 'Back to top');

  Object.assign(btn.style, {
    position:       'fixed',
    bottom:         '28px',
    right:          '24px',
    width:          '44px',
    height:         '44px',
    borderRadius:   '50%',
    background:     '#0096C7',
    color:          '#fff',
    border:         'none',
    fontSize:       '20px',
    lineHeight:     '44px',
    textAlign:      'center',
    cursor:         'pointer',
    zIndex:         '9999',
    opacity:        '0',
    transform:      'translateY(10px)',
    transition:     'opacity 0.3s ease, transform 0.3s ease',
    boxShadow:      '0 4px 16px rgba(0,150,199,0.4)',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
  });

  document.body.appendChild(btn);

  /* Show / hide on scroll */
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    } else {
      btn.style.opacity = '0';
      btn.style.transform = 'translateY(10px)';
    }
  });

  /* Scroll to top on click */
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ─────────────────────────────────────────────
   4. ABOUT PAGE — Tab switcher
   Switches between Location, History, Attractions, Culture, Reasons
   ───────────────────────────────────────────── */
function showTab(tabId, element) {
  // 1. Hide all tab panes by removing the 'active' class
  const panes = document.querySelectorAll('.about-pane');
  panes.forEach(pane => {
    pane.classList.remove('active');
  });
  
  // 2. Remove the 'active' highlight from all navigation tab buttons
  const tabs = document.querySelectorAll('.about-tab');
  tabs.forEach(tab => {
    tab.classList.remove('active');
  });
  
  // 3. Show the specific pane that matches the clicked tab ID
  const selectedPane = document.getElementById('tab-' + tabId);
  if (selectedPane) {
    selectedPane.classList.add('active');
  }
  
  // 4. Add the 'active' highlight to the clicked navigation button
  if (element) {
    element.classList.add('active');
  }
}
/* ─────────────────────────────────────────────
   5. GALLERY PAGE — Category filter
   Shows/hides gallery items by data-cat attribute
   ───────────────────────────────────────────── */
function filterGallery(cat, btn) {
  /* Update active button */
  document.querySelectorAll('.filter-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  if (btn) btn.classList.add('active');

  /* Show or hide each gallery item with a fade */
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    if (cat === 'all' || item.dataset.cat === cat) {
      item.style.display = 'block';
      item.style.opacity = '0';
      setTimeout(function () {
        item.style.transition = 'opacity 0.35s ease';
        item.style.opacity = '1';
      }, 20);
    } else {
      item.style.transition = 'opacity 0.2s ease';
      item.style.opacity = '0';
      setTimeout(function () { item.style.display = 'none'; }, 200);
    }
  });
}


/* ─────────────────────────────────────────────
   6. INQUIRY FORM — Validation + Success message
   ───────────────────────────────────────────── */
(function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  const successMsg = document.getElementById('successMsg');
  const travelDate = document.getElementById('travelDate');

  /* Set minimum selectable date to today */
  if (travelDate) {
    const today = new Date().toISOString().split('T')[0];
    travelDate.setAttribute('min', today);
  }

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Run native HTML5 validation */
    if (!form.checkValidity()) {
      form.classList.add('was-validated');

      /* Scroll to first invalid field */
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalid.focus();
      }
      return;
    }

    /* Show loading state on button */
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    /* Simulate a short delay then show success */
    setTimeout(function () {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth' });
      }
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 900);
  });

  /* Remove red borders as the user corrects each field */
  form.querySelectorAll('.form-control, .form-select').forEach(function (field) {
    field.addEventListener('input', function () {
      if (field.checkValidity()) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
      }
    });
  });
})();


/* ─────────────────────────────────────────────
   7. SMOOTH SCROLL for anchor links (e.g. #about)
   ───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


/* ─────────────────────────────────────────────
   8. COUNTER ANIMATION — Stat numbers count up
   Runs once when the stats bar enters the viewport
   ───────────────────────────────────────────── */
(function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  function animateCounter(el) {
    const rawText = el.textContent.trim();           /* e.g. "21", "12+" */
    const suffix  = rawText.replace(/[0-9]/g, '');  /* e.g. "+"         */
    const target  = parseInt(rawText, 10);           /* e.g. 21          */
    const duration = 1200; /* ms */
    const steps    = 40;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(function () {
      step++;
      current = Math.min(Math.round(increment * step), target);
      el.textContent = current + suffix;
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) { observer.observe(el); });
  }
})();


/* ─────────────────────────────────────────────
   9. MOBILE NAV — Auto-close after clicking a link
   ───────────────────────────────────────────── */
(function initMobileNav() {
  const navCollapse = document.getElementById('navMenu');
  if (!navCollapse) return;

  navCollapse.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      /* Only collapse on mobile (when toggler is visible) */
      const toggler = document.querySelector('.navbar-toggler');
      if (toggler && getComputedStyle(toggler).display !== 'none') {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
})();


/* ─────────────────────────────────────────────
   10. GALLERY LIGHTBOX (simple full-screen preview)
   Click any gallery item image to view it larger
   ───────────────────────────────────────────── */
(function initLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  /* Build overlay */
  const overlay = document.createElement('div');
  Object.assign(overlay.style, {
    position:        'fixed',
    inset:           '0',
    background:      'rgba(10,35,66,0.92)',
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
    zIndex:          '10000',
    opacity:         '0',
    transition:      'opacity 0.3s ease',
    cursor:          'zoom-out',
    flexDirection:   'column',
    gap:             '16px',
    padding:         '24px',
  });

  const img = document.createElement('img');
  Object.assign(img.style, {
    maxWidth:      '90vw',
    maxHeight:     '80vh',
    borderRadius:  '12px',
    objectFit:     'contain',
    boxShadow:     '0 8px 40px rgba(0,0,0,0.6)',
  });

  const caption = document.createElement('p');
  Object.assign(caption.style, {
    color:      '#fff',
    fontSize:   '15px',
    fontWeight: '500',
    margin:     '0',
    textAlign:  'center',
  });

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕ Close';
  Object.assign(closeBtn.style, {
    background:   'rgba(255,255,255,0.15)',
    color:        '#fff',
    border:       '1px solid rgba(255,255,255,0.3)',
    padding:      '8px 20px',
    borderRadius: '20px',
    fontSize:     '13px',
    cursor:       'pointer',
  });

  overlay.appendChild(img);
  overlay.appendChild(caption);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);

  function openLightbox(src, alt) {
    img.src = src;
    caption.textContent = alt || '';
    overlay.style.display = 'flex';
    requestAnimationFrame(function () { overlay.style.opacity = '1'; });
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.style.opacity = '0';
    setTimeout(function () {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
    }, 300);
  }

  /* Open on gallery item click — only if there's a real <img> */
  items.forEach(function (item) {
    item.addEventListener('click', function () {
      const imgEl = item.querySelector('img');
      if (imgEl) openLightbox(imgEl.src, imgEl.alt);
    });
  });

  /* Close on overlay or button click */
  overlay.addEventListener('click', closeLightbox);
  closeBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    closeLightbox();
  });

  /* Close on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
})();

/**
 * Camarines Sur Tourism - Destination Modals Configuration
 * Student Project 2026
 */

// 1. Centralized Data Store for the 9 Grid Destinations
const destinationsData = [
  {
    title: "Caramoan Islands",
    location: "📍 Caramoan, Camarines Sur",
    category: "🏝️ Island",
    imgSrc: "image/CaramoanIsland.jpg",
    fee: "₱50–100 env. fee",
    hours: "Open daily",
    bestTime: "March to May (Summer)",
    activities: ["Island Hopping", "Snorkeling", "Rock Climbing", "Lagoon Swimming", "Camping"],
    tips: "Hire a registered local boatman at the Bikal Port. Bring a dry bag for island hopping, as some lagoons require swimming through small cave arches."
  },
  {
    title: "CamSur Watersports Complex",
    location: "📍 Pili, Camarines Sur",
    category: "🎯 Adventure",
    imgSrc: "image/CWC.jpg",
    fee: "₱100 grounds entry",
    hours: "8AM – 6PM",
    bestTime: "Year-round",
    activities: ["Cable Wakeboarding", "Kneeboarding", "Winch Park", "Aqua Park", "Swimming Pools"],
    tips: "If you are a beginner, visit during the morning hours when the waters are calmer and lines are shorter. Safety gear is provided."
  },
  {
    title: "Mount Isarog Natural Park",
    location: "📍 Pili / Naga City, Camarines Sur",
    category: "⛰️ Mountain",
    imgSrc: "image/MT.ISAROG.jpg",
    fee: "₱50 entrance",
    hours: "6AM – 4PM",
    bestTime: "Dry Season (Jan - May)",
    activities: ["Mountain Trekking", "Bird Watching", "Nature Photography", "Waterfall Hiking"],
    tips: "Secure a climbing permit beforehand if you plan to summit. Wear high-quality trekking shoes; the paths can get slick and muddy."
  },
  {
    title: "Naga Metropolitan Cathedral",
    location: "📍 Naga City, Camarines Sur",
    category: "🏛️ Historical",
    imgSrc: "image/Naga Metro Cathedral 2.jpg",
    fee: "Free admission",
    hours: "5AM – 9PM",
    bestTime: "September (Peñafrancia)",
    activities: ["Heritage Tour", "Religious Pilgrimage", "Photography", "Historical Walks"],
    tips: "Please dress modestly when entering cathedral premises. Photos are allowed, but remain quiet and respectful to locals holding prayers."
  },
  {
    title: "Nabua Hot Spring Resort",
    location: "📍 Iriga City, Camarines Sur",
    category: "♨️ Hot Spring",
    imgSrc: "image/hotspring1.jpg",
    fee: "₱80–150 entry",
    hours: "7AM – 7PM",
    bestTime: "Late Afternoon / Evening",
    activities: ["Thermal Pool Bathing", "Wellness Therapy", "Family Picnics", "Relaxation"],
    tips: "The natural warm waters are highly therapeutic for sore muscles. Don't forget to pack comfortable extra swimwear and extra towels."
  },
  {
    title: "Naga City Heritage District",
    location: "📍 Naga City, Camarines Sur",
    category: "🏛️ Historical",
    imgSrc: "image/nagaC.jpg",
    fee: "Free (most sites)",
    hours: "Open daily",
    bestTime: "Cooler Months (Oct - Feb)",
    activities: ["Culinary Tour", "Souvenir Shopping", "Museum Visits", "Plaza Strolling"],
    tips: "Try exploring the district on foot or via local tricycles. Don't leave without grabbing a warm bowl of Kinalas from a local market stall."
  },
  {
    title: "Malabsay Falls",
    location: "📍 Pili, Camarines Sur",
    category: "💧 Waterfall",
    imgSrc: "image/falls.jpg",
    fee: "₱50 + guide fee",
    hours: "6AM – 4PM",
    bestTime: "Morning hours",
    activities: ["Cold Spring Swimming", "Nature Hiking", "Cliff Diving", "Eco-Trail Trekking"],
    tips: "The path down to the pool features wet stone steps. Bring reliable water shoes and be cautious near the deep plunge basin edges."
  },
  {
    title: "Tambobog Beach",
    location: "📍 Goa, Camarines Sur",
    category: "🏖️ Beach",
    imgSrc: "image/beach1.jpg",
    fee: "₱30–50 entry",
    hours: "Open daily",
    bestTime: "Early Morning Sunrise",
    activities: ["Beach Volleyball", "Coastal Swimming", "Local Picnics", "Sunrise Watching"],
    tips: "Because this volcanic black-sand beach faces East toward the open Pacific waters, show up early at dawn to catch an incredible sunrise!"
  },
  {
    title: "Shrine of Our Lady of Peñafrancia",
    location: "📍 Naga City, Camarines Sur",
    category: "🏛️ Historical",
    imgSrc: "image/photo1.jpg",
    fee: "Free admission",
    hours: "5AM – 9PM",
    bestTime: "September Festival Month",
    activities: ["Religious Devotion", "Architecture Tour", "Candle Lighting", "Cultural Study"],
    tips: "Expect massive crowds if you visit during the middle of September. Keep an eye on personal belongings during heavy procession days."
  }
];

// 2. Global Modal Opener Function called by inline HTML onClick handlers
function openDestModal(index) {
  const data = destinationsData[index];
  if (!data) return; // Escape check if data index error occurs

  // Update textual placeholders safely
  document.getElementById('modalTitle').innerText = data.title;
  document.getElementById('modalLocation').innerText = data.location;
  document.getElementById('modalCatBadge').innerText = data.category;
  
  // Update image attributes cleanly
  const modalImgElement = document.getElementById('modalImg');
  modalImgElement.src = data.imgSrc;
  modalImgElement.alt = data.title;
  
  // Set generic descriptive intro combined with specific tips
  document.getElementById('modalDesc').innerText = `Immerse yourself in the distinct wonders of ${data.title}. A premier asset to Camarines Sur tourism, this site offers visitors an exceptional view of local culture, warm community values, and scenic environments.`;
  
  // Fill core descriptive detail fields
  document.getElementById('modalFee').innerText = data.fee;
  document.getElementById('modalHours').innerText = data.hours;
  document.getElementById('modalBestTime').innerText = data.bestTime;
  document.getElementById('modalTips').innerText = data.tips;

  // Render activities as single inline item badges dynamically
  const activitiesContainer = document.getElementById('modalActivities');
  activitiesContainer.innerHTML = ''; // Wipe pre-existing values cleanly

  data.activities.forEach(activityName => {
    const badgeSpan = document.createElement('span');
    badgeSpan.className = 'badge bg-light text-dark border px-2 py-1';
    badgeSpan.style.fontSize = '12px';
    badgeSpan.innerText = activityName;
    activitiesContainer.appendChild(badgeSpan);
  });

  // Target structure manually to fire Bootstrap 5 framework dynamic launcher
  const targetModalDOM = document.getElementById('destModal');
  const bootstrapModalInstance = new bootstrap.Modal(targetModalDOM);
  bootstrapModalInstance.show();
}

function filterGallery(category, buttonElement) {
  // 1. Manage button active highlighting classes
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  buttonElement.classList.add('active');

  // 2. Filter item visibility toggling
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    const itemCategory = item.getAttribute('data-cat');
    if (category === 'all' || itemCategory === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}