/**
 * ELENA VANCE - High-Fashion Editorial Model Portfolio
 * Interactive Script: Lookbook, Lightbox, Comp Card, Video Reel, Booking Form
 */

// Portfolio Items Database
const portfolioItems = [
  {
    id: 1,
    title: "Vogue Italia - Obsidian Nocturne",
    category: "editorial",
    client: "Vogue Italia",
    photographer: "Sebastián De la Tour",
    year: "2025",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
    aspect: "tall",
    description: "Autumn haute couture editorial featuring structural silhouettes and avant-garde lighting."
  },
  {
    id: 2,
    title: "Saint Laurent Runway SS26",
    category: "runway",
    client: "Yves Saint Laurent",
    photographer: "Fashion Week Live",
    year: "2026",
    location: "Paris Fashion Week",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    aspect: "normal",
    description: "Opening walk for Saint Laurent Summer 2026 collection at the Eiffel Tower."
  },
  {
    id: 3,
    title: "Chanel Luminescence Beauty",
    category: "beauty",
    client: "Chanel Beauty",
    photographer: "Hélène Moreau",
    year: "2025",
    location: "Milan, Italy",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
    aspect: "square",
    description: "Global beauty campaign for Les Beiges highlighting natural luminescence."
  },
  {
    id: 4,
    title: "Balenciaga Winter Campaign",
    category: "campaign",
    client: "Balenciaga",
    photographer: "Marcus Vance",
    year: "2025",
    location: "Reykjavik, Iceland",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    aspect: "tall",
    description: "High-contrast glacial fashion campaign exploring sculptural outerwear."
  },
  {
    id: 5,
    title: "Harper's Bazaar Cover Story",
    category: "editorial",
    client: "Harper's Bazaar UK",
    photographer: "Alessio Rossi",
    year: "2025",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
    aspect: "normal",
    description: "Main cover feature exploring silk tailoring and modern aristocratic aesthetics."
  },
  {
    id: 6,
    title: "Dior Haute Couture Runway",
    category: "runway",
    client: "Christian Dior",
    photographer: "Runway Media",
    year: "2026",
    location: "Musée Rodin, Paris",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
    aspect: "tall",
    description: "Catwalk appearance for Dior Spring/Summer Haute Couture collection."
  },
  {
    id: 7,
    title: "Tiffany & Co. High Jewelry",
    category: "commercial",
    client: "Tiffany & Co.",
    photographer: "David K. Lindqvist",
    year: "2025",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
    aspect: "normal",
    description: "Global print and digital campaign for the Blue Book high jewelry line."
  },
  {
    id: 8,
    title: "L'Officiel Minimalist Solitude",
    category: "editorial",
    client: "L'Officiel Paris",
    photographer: "Clara Dubois",
    year: "2025",
    location: "Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&auto=format&fit=crop",
    aspect: "tall",
    description: "Minimalist monochromatic editorial shot in traditional architectural spaces."
  },
  {
    id: 9,
    title: "Prada Milan SS26 Showcase",
    category: "runway",
    client: "Prada",
    photographer: "Milan Fashion Archive",
    year: "2026",
    location: "Fondazione Prada, Milan",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1200&auto=format&fit=crop",
    aspect: "square",
    description: "Exclusive runway walk for Prada Women's Spring/Summer showcase."
  }
];

// Video Showcase Playlist
const runwayShows = [
  {
    id: "show1",
    title: "Paris Fashion Week SS26 — Saint Laurent Finale",
    brand: "Yves Saint Laurent",
    location: "Trocadéro, Paris",
    duration: "02:14",
    poster: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-walking-on-a-runway-41221-large.mp4"
  },
  {
    id: "show2",
    title: "Milan Fashion Week — Versace Haute Couture",
    brand: "Versace",
    location: "Palazzo Reale, Milan",
    duration: "01:48",
    poster: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-glamour-model-doing-a-catwalk-on-a-fashion-show-41223-large.mp4"
  },
  {
    id: "show3",
    title: "New York Fashion Week — Tom Ford Nocturne",
    brand: "Tom Ford",
    location: "Manhattan, New York",
    duration: "03:02",
    poster: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-model-posing-for-a-fashion-photoshoot-41222-large.mp4"
  }
];

// Comp Card Measurement Data
const measurementData = {
  imperial: {
    height: "5'11\"",
    bust: "34\"",
    waist: "24\"",
    hips: "35\"",
    dress: "2-4 US",
    shoes: "8.5 US",
    eyes: "Emerald Green",
    hair: "Chestnut Brunette"
  },
  metric: {
    height: "180 cm",
    bust: "86 cm",
    waist: "61 cm",
    hips: "89 cm",
    dress: "34-36 EU",
    shoes: "39 EU",
    eyes: "Emerald Green",
    hair: "Chestnut Brunette"
  }
};

let currentFilter = "all";
let currentLightboxIndex = 0;
let currentUnit = "imperial";
let activeVideoIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  renderGallery(portfolioItems);
  setupFilterListeners();
  setupCompCardToggle();
  setupVideoReelPlayer();
  setupBookingForm();
  setupMobileNav();
  setupScrollSpy();
  setupCompCardModal();
});

/* ============================================================
   1. LOOKBOOK GALLERY & FILTERING
   ============================================================ */
function renderGallery(items) {
  const galleryGrid = document.getElementById("gallery-grid");
  if (!galleryGrid) return;

  galleryGrid.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "group relative overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/80 cursor-pointer editorial-card transform transition duration-500 hover:border-amber-400/40";
    card.setAttribute("data-category", item.category);

    card.innerHTML = `
      <div class="relative overflow-hidden aspect-[3/4] w-full bg-zinc-950">
        <img 
          src="${item.image}" 
          alt="${item.title}" 
          loading="lazy"
          class="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-hover:filter group-hover:brightness-110"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <span class="text-xs uppercase tracking-widest text-amber-300/90 font-semibold mb-1">${item.category} • ${item.year}</span>
          <h3 class="text-xl font-editorial font-medium text-white tracking-wide mb-1">${item.title}</h3>
          <p class="text-xs text-zinc-300 flex items-center justify-between">
            <span>Client: ${item.client}</span>
            <span class="text-amber-400 text-[10px] uppercase font-mono tracking-wider">Expand ↗</span>
          </p>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      openLightbox(index, items);
    });

    galleryGrid.appendChild(card);
  });
}

function setupFilterListeners() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("bg-amber-400", "text-black", "font-semibold");
        b.classList.add("bg-zinc-900", "text-zinc-300", "hover:border-zinc-600");
      });

      btn.classList.add("bg-amber-400", "text-black", "font-semibold");
      btn.classList.remove("bg-zinc-900", "text-zinc-300");

      const filter = btn.getAttribute("data-filter");
      currentFilter = filter;

      const filtered = filter === "all" 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === filter);

      renderGallery(filtered);
    });
  });
}

/* ============================================================
   2. LIGHTBOX MODAL & KEYBOARD CONTROLS
   ============================================================ */
let activeLightboxList = portfolioItems;

function openLightbox(index, list = portfolioItems) {
  activeLightboxList = list;
  currentLightboxIndex = index;
  updateLightboxContent();

  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "auto";
  }
}

function updateLightboxContent() {
  const item = activeLightboxList[currentLightboxIndex];
  if (!item) return;

  const imgEl = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const clientEl = document.getElementById("lightbox-client");
  const photogEl = document.getElementById("lightbox-photog");
  const locEl = document.getElementById("lightbox-location");
  const descEl = document.getElementById("lightbox-desc");
  const counterEl = document.getElementById("lightbox-counter");
  const tagEl = document.getElementById("lightbox-tag");

  if (imgEl) imgEl.src = item.image;
  if (titleEl) titleEl.textContent = item.title;
  if (clientEl) clientEl.textContent = item.client;
  if (photogEl) photogEl.textContent = item.photographer;
  if (locEl) locEl.textContent = `${item.location} (${item.year})`;
  if (descEl) descEl.textContent = item.description;
  if (tagEl) tagEl.textContent = item.category.toUpperCase();
  if (counterEl) {
    counterEl.textContent = `${currentLightboxIndex + 1} / ${activeLightboxList.length}`;
  }
}

function nextLightboxItem() {
  currentLightboxIndex = (currentLightboxIndex + 1) % activeLightboxList.length;
  updateLightboxContent();
}

function prevLightboxItem() {
  currentLightboxIndex = (currentLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
  updateLightboxContent();
}

// Lightbox event bindings
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("lightbox-modal");
  if (!modal || modal.classList.contains("hidden")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextLightboxItem();
  if (e.key === "ArrowLeft") prevLightboxItem();
});

const closeLightboxBtn = document.getElementById("close-lightbox-btn");
if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);

const nextLightboxBtn = document.getElementById("next-lightbox-btn");
if (nextLightboxBtn) nextLightboxBtn.addEventListener("click", nextLightboxItem);

const prevLightboxBtn = document.getElementById("prev-lightbox-btn");
if (prevLightboxBtn) prevLightboxBtn.addEventListener("click", prevLightboxItem);

/* ============================================================
   3. COMP CARD UNIT TOGGLE & PRINT TRIGGER
   ============================================================ */
function setupCompCardToggle() {
  const imperialBtn = document.getElementById("unit-imperial");
  const metricBtn = document.getElementById("unit-metric");

  if (!imperialBtn || !metricBtn) return;

  function updateUnits(unit) {
    currentUnit = unit;
    const data = measurementData[unit];

    if (unit === "imperial") {
      imperialBtn.classList.add("bg-amber-400", "text-black", "font-semibold");
      imperialBtn.classList.remove("text-zinc-400");
      metricBtn.classList.remove("bg-amber-400", "text-black", "font-semibold");
      metricBtn.classList.add("text-zinc-400");
    } else {
      metricBtn.classList.add("bg-amber-400", "text-black", "font-semibold");
      metricBtn.classList.remove("text-zinc-400");
      imperialBtn.classList.remove("bg-amber-400", "text-black", "font-semibold");
      imperialBtn.classList.add("text-zinc-400");
    }

    // Update displayed values
    document.querySelectorAll("[data-stat]").forEach(el => {
      const statName = el.getAttribute("data-stat");
      if (data[statName]) {
        el.textContent = data[statName];
        el.classList.add("animate-pulse");
        setTimeout(() => el.classList.remove("animate-pulse"), 400);
      }
    });
  }

  imperialBtn.addEventListener("click", () => updateUnits("imperial"));
  metricBtn.addEventListener("click", () => updateUnits("metric"));
}

function setupCompCardModal() {
  const previewBtn = document.getElementById("preview-comp-card-btn");
  const printBtn = document.getElementById("print-comp-card-btn");

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  if (previewBtn) {
    previewBtn.addEventListener("click", () => {
      showToast("Comp Card ready for Agency Casting Director export!");
    });
  }
}

/* ============================================================
   4. CATWALK & VIDEO REEL SHOWCASE
   ============================================================ */
function setupVideoReelPlayer() {
  const videoPlayer = document.getElementById("main-video-player");
  const playBtn = document.getElementById("video-play-btn");
  const playIcon = document.getElementById("video-play-icon");
  const pauseIcon = document.getElementById("video-pause-icon");
  const showList = document.querySelectorAll(".runway-show-item");
  const currentTitle = document.getElementById("current-video-title");
  const currentLocation = document.getElementById("current-video-location");

  if (!videoPlayer) return;

  function loadVideo(index) {
    activeVideoIndex = index;
    const show = runwayShows[index];
    if (!show) return;

    videoPlayer.src = show.videoUrl;
    videoPlayer.poster = show.poster;
    if (currentTitle) currentTitle.textContent = show.title;
    if (currentLocation) currentLocation.textContent = `${show.brand} • ${show.location}`;

    showList.forEach((item, i) => {
      if (i === index) {
        item.classList.add("border-amber-400/80", "bg-zinc-800/80");
        item.classList.remove("border-zinc-800", "bg-zinc-900/60");
      } else {
        item.classList.remove("border-amber-400/80", "bg-zinc-800/80");
        item.classList.add("border-zinc-800", "bg-zinc-900/60");
      }
    });

    videoPlayer.play().then(() => {
      if (playIcon) playIcon.classList.add("hidden");
      if (pauseIcon) pauseIcon.classList.remove("hidden");
    }).catch(() => {
      // Autoplay prevented by browser, keep paused state
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (videoPlayer.paused) {
        videoPlayer.play();
        if (playIcon) playIcon.classList.add("hidden");
        if (pauseIcon) pauseIcon.classList.remove("hidden");
      } else {
        videoPlayer.pause();
        if (playIcon) playIcon.classList.remove("hidden");
        if (pauseIcon) pauseIcon.classList.add("hidden");
      }
    });
  }

  showList.forEach((item, index) => {
    item.addEventListener("click", () => {
      loadVideo(index);
    });
  });
}

/* ============================================================
   5. BOOKING FORM & TOAST NOTIFICATIONS
   ============================================================ */
function setupBookingForm() {
  const bookingForm = document.getElementById("casting-booking-form");
  const projectTypeChips = document.querySelectorAll(".project-type-chip");
  const projectTypeInput = document.getElementById("project-type-input");

  if (projectTypeChips && projectTypeInput) {
    projectTypeChips.forEach(chip => {
      chip.addEventListener("click", () => {
        projectTypeChips.forEach(c => {
          c.classList.remove("bg-amber-400", "text-black", "border-amber-400", "font-semibold");
          c.classList.add("bg-zinc-900", "text-zinc-300", "border-zinc-800");
        });
        chip.classList.add("bg-amber-400", "text-black", "border-amber-400", "font-semibold");
        chip.classList.remove("bg-zinc-900", "text-zinc-300", "border-zinc-800");
        projectTypeInput.value = chip.getAttribute("data-value");
      });
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("book-name")?.value;
      const agency = document.getElementById("book-agency")?.value;
      const email = document.getElementById("book-email")?.value;
      const date = document.getElementById("book-date")?.value;

      if (!name || !email) {
        showToast("Please provide your name and email address.", "error");
        return;
      }

      showToast(`Thank you, ${name}! Booking request received for ${agency || "your agency"}. Elena's management will reply within 24 hours.`, "success");
      bookingForm.reset();
    });
  }
}

function showToast(message, type = "success") {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = `px-5 py-4 rounded-xl backdrop-blur-md border shadow-2xl flex items-center gap-3 text-sm transition-all duration-300 transform translate-y-3 opacity-0 ${
    type === "error" 
      ? "bg-red-950/90 text-red-100 border-red-500/50" 
      : "bg-zinc-900/95 text-zinc-100 border-amber-400/50"
  }`;

  const iconSvg = type === "error" 
    ? `<svg class="w-5 h-5 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
    : `<svg class="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;

  toast.innerHTML = `
    ${iconSvg}
    <span class="flex-1 font-medium">${message}</span>
    <button class="text-zinc-400 hover:text-white">&times;</button>
  `;

  toast.querySelector("button").addEventListener("click", () => {
    toast.remove();
  });

  toastContainer.appendChild(toast);

  // Animation in
  setTimeout(() => {
    toast.classList.remove("translate-y-3", "opacity-0");
  }, 50);

  // Auto remove after 5s
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-3");
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

/* ============================================================
   6. MOBILE NAV & SCROLL SPY
   ============================================================ */
function setupMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu-drawer");
  const closeBtn = document.getElementById("close-mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", () => {
      mobileMenu.classList.remove("translate-x-full");
    });
  }

  if (closeBtn && mobileMenu) {
    closeBtn.addEventListener("click", () => {
      mobileMenu.classList.add("translate-x-full");
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (mobileMenu) mobileMenu.classList.add("translate-x-full");
    });
  });
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav-link");

  window.addEventListener("scroll", () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("text-amber-300");
            link.classList.remove("text-zinc-300");
          } else {
            link.classList.remove("text-amber-300");
            link.classList.add("text-zinc-300");
          }
        });
      }
    });
  });
}
