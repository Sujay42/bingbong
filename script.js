(function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const iconMenu = document.querySelector(".icon-menu");
  const iconClose = document.querySelector(".icon-close");

  function setMenuOpen(isOpen) {
    mainNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    iconMenu.hidden = isOpen;
    iconClose.hidden = !isOpen;
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!mainNav.classList.contains("is-open"));
  });

  document.querySelectorAll(".main-nav a, .wordmark").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  let scrollFrame = null;

  function smoothScrollTo(targetY, duration) {
    if (scrollFrame !== null) {
      cancelAnimationFrame(scrollFrame);
    }
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    const startTime = performance.now();

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        scrollFrame = requestAnimationFrame(step);
      } else {
        scrollFrame = null;
      }
    }

    scrollFrame = requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      const offset = window.innerWidth <= 650 ? 68 : 85;
      const targetTop =
        hash === "#home"
          ? 0
          : target.getBoundingClientRect().top + window.pageYOffset - offset;
      smoothScrollTo(Math.max(0, targetTop), 650);
    });
  });

  const guideModal = document.getElementById("guideModal");
  const openGuideBtn = document.getElementById("openGuideBtn");
  const closeGuideBtn = document.getElementById("closeGuideBtn");

  function setGuideOpen(isOpen) {
    guideModal.hidden = !isOpen;
  }

  openGuideBtn.addEventListener("click", () => setGuideOpen(true));
  closeGuideBtn.addEventListener("click", () => setGuideOpen(false));
  guideModal.addEventListener("click", (event) => {
    if (event.target === guideModal) setGuideOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !guideModal.hidden) setGuideOpen(false);
  });

  const registerForm = document.getElementById("registerForm");
  const emailInput = document.getElementById("email");
  const registerFields = document.getElementById("registerFields");
  const registerSuccess = document.getElementById("registerSuccess");
  const registerSuccessText = document.getElementById("registerSuccessText");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      emailInput.setCustomValidity("Please enter your email address.");
      return false;
    }
    if (!emailRegex.test(value)) {
      emailInput.setCustomValidity(
        "Please enter a valid email with @ and a domain (e.g. you@example.com)."
      );
      return false;
    }
    emailInput.setCustomValidity("");
    return true;
  }

  emailInput.addEventListener("input", validateEmail);

  registerForm.addEventListener("submit", (event) => {
    if (!validateEmail()) {
      event.preventDefault();
      emailInput.reportValidity();
      return;
    }
    event.preventDefault();
    const formData = new FormData(registerForm);
    const interest = formData.get("interest") || "Live music";
    registerSuccessText.textContent =
      "Your first updates will be about " +
      interest +
      ". Keep an eye on your inbox for the good stuff.";
    registerFields.hidden = true;
    registerSuccess.hidden = false;
  });

  const venueMapEl = document.getElementById("venueMap");
  if (venueMapEl && typeof L !== "undefined") {
    const venueCoords = [12.9011, 77.5181];
    const map = L.map(venueMapEl, {
      center: venueCoords,
      zoom: 16,
      scrollWheelZoom: false
    });

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: "Tiles &copy; Esri"
      }
    ).addTo(map);

    const pinIcon = L.divIcon({
      className: "afterglow-pin",
      html: '<div class="afterglow-pin-badge"></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11],
      popupAnchor: [0, -12]
    });

    L.marker(venueCoords, { icon: pinIcon })
      .addTo(map)
      .bindPopup(
        "<strong>RNS Institute of Technology</strong>Dr. Vishnuvardhan Road, Post, Channasandra, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098"
      )
      .openPopup();
  }
})();
