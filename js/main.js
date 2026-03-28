/* ==========================================================================
   Ozark Electric Co. — Site JavaScript
   Navigation, carousel, calculator, form, animations
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollAnimations();
  initTrustBarCounters();
  initReviewsCarousel();
  initBeforeAfterSliders();
  initFinancingCalculator();
  initFaqAccordion();
  initContactForm();
  initBackToTop();
});

/* ---------- Navigation ---------- */
function initNavigation() {
  const header = document.querySelector(".header");
  const mobileToggle = document.querySelector(".header__mobile-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const mobileOverlay = document.querySelector(".mobile-overlay");
  const mobileClose = document.querySelector(".mobile-nav__close");
  const mobileLinks = document.querySelectorAll(".mobile-nav__link");
  const navLinks = document.querySelectorAll(".header__nav-link");

  // Scroll behavior — shrink header
  let lastScroll = 0;
  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      header.classList.toggle("header--scrolled", scrollY > 50);
      lastScroll = scrollY;
    },
    { passive: true },
  );

  // Mobile menu
  function openMobile() {
    mobileNav.classList.add("mobile-nav--open");
    mobileOverlay.classList.add("mobile-overlay--visible");
    document.body.style.overflow = "hidden";
  }

  function closeMobile() {
    mobileNav.classList.remove("mobile-nav--open");
    mobileOverlay.classList.remove("mobile-overlay--visible");
    document.body.style.overflow = "";
  }

  mobileToggle?.addEventListener("click", openMobile);
  mobileClose?.addEventListener("click", closeMobile);
  mobileOverlay?.addEventListener("click", closeMobile);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobile));

  // Active section highlighting
  const sections = document.querySelectorAll("section[id]");
  const observerOptions = { rootMargin: "-20% 0px -75% 0px" };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "header__nav-link--active",
            link.getAttribute("href") === `#${id}`,
          );
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));
}

/* ---------- Scroll Animations ---------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".animate-on-scroll");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-on-scroll--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- Trust Bar Counters ---------- */
function initTrustBarCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      if (animated) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animated = true;
          counters.forEach((counter) => animateCounter(counter));
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 },
  );

  counters.forEach((c) => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  const prefix = el.dataset.prefix || "";
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quart
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = Math.round(eased * target);

    el.textContent = prefix + current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

/* ---------- Reviews Carousel ---------- */
function initReviewsCarousel() {
  const track = document.querySelector(".reviews__track");
  const slides = document.querySelectorAll(".reviews__slide");
  const prevBtn = document.querySelector(".reviews__btn--prev");
  const nextBtn = document.querySelector(".reviews__btn--next");
  const dots = document.querySelectorAll(".reviews__dot");

  if (!track || !slides.length) return;

  let current = 0;
  let interval;
  const total = slides.length;

  function goTo(index) {
    current = ((index % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("reviews__dot--active", i === current);
    });
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    interval = setInterval(next, 6000);
  }

  function stopAutoplay() {
    clearInterval(interval);
  }

  prevBtn?.addEventListener("click", () => {
    prev();
    startAutoplay();
  });
  nextBtn?.addEventListener("click", () => {
    next();
    startAutoplay();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
      startAutoplay();
    });
  });

  // Pause on hover
  const carousel = document.querySelector(".reviews__carousel");
  carousel?.addEventListener("mouseenter", stopAutoplay);
  carousel?.addEventListener("mouseleave", startAutoplay);

  startAutoplay();
}

/* ---------- Before/After Sliders ---------- */
function initBeforeAfterSliders() {
  const sliders = document.querySelectorAll(".ba-slider");

  sliders.forEach((slider) => {
    const handle = slider.querySelector(".ba-slider__handle");
    const before = slider.querySelector(".ba-slider__before");
    if (!handle || !before) return;

    let isDragging = false;

    function updatePosition(clientX) {
      const rect = slider.getBoundingClientRect();
      let x = clientX - rect.left;
      x = Math.max(0, Math.min(x, rect.width));
      const percent = (x / rect.width) * 100;

      handle.style.left = `${percent}%`;
      before.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
    }

    function onPointerDown(e) {
      isDragging = true;
      slider.setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      e.preventDefault();
      updatePosition(e.clientX);
    }

    function onPointerUp() {
      isDragging = false;
    }

    slider.addEventListener("pointerdown", onPointerDown);
    slider.addEventListener("pointermove", onPointerMove);
    slider.addEventListener("pointerup", onPointerUp);
    slider.addEventListener("pointercancel", onPointerUp);
  });
}

/* ---------- Financing Calculator ---------- */
function initFinancingCalculator() {
  const amountInput = document.getElementById("calc-amount");
  const termSelect = document.getElementById("calc-term");
  const resultAmount = document.getElementById("calc-result-amount");
  const resultTotal = document.getElementById("calc-result-total");
  const resultInterest = document.getElementById("calc-result-interest");

  if (!amountInput || !termSelect) return;

  const APR = 0.0699;

  function calculate() {
    const principal = parseFloat(amountInput.value) || 0;
    const months = parseInt(termSelect.value, 10) || 12;
    const monthlyRate = APR / 12;

    if (principal <= 0) {
      resultAmount.textContent = "$0";
      resultTotal.textContent = "$0";
      resultInterest.textContent = "$0";
      return;
    }

    const payment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalCost = payment * months;
    const totalInterest = totalCost - principal;

    resultAmount.textContent = "$" + Math.round(payment).toLocaleString();
    resultTotal.textContent = "$" + Math.round(totalCost).toLocaleString();
    resultInterest.textContent =
      "$" + Math.round(totalInterest).toLocaleString();
  }

  amountInput.addEventListener("input", calculate);
  termSelect.addEventListener("change", calculate);
  calculate();
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq__item");

  items.forEach((item) => {
    const question = item.querySelector(".faq__question");
    const answer = item.querySelector(".faq__answer");

    question?.addEventListener("click", () => {
      const isOpen = item.classList.contains("faq__item--open");

      // Close all others
      items.forEach((other) => {
        if (other !== item) {
          other.classList.remove("faq__item--open");
          const otherAnswer = other.querySelector(".faq__answer");
          if (otherAnswer) otherAnswer.style.maxHeight = "0";
        }
      });

      // Toggle current
      item.classList.toggle("faq__item--open", !isOpen);
      if (!isOpen) {
        answer.style.maxHeight = answer.scrollHeight + "px";
      } else {
        answer.style.maxHeight = "0";
      }
    });
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset errors
    form.querySelectorAll(".form-group--error").forEach((g) => {
      g.classList.remove("form-group--error");
    });

    // Validate required fields
    const name = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    const email = form.querySelector('[name="email"]');
    const service = form.querySelector('[name="service"]');

    if (!name.value.trim()) {
      showFieldError(name);
      isValid = false;
    }

    if (!phone.value.trim()) {
      showFieldError(phone);
      isValid = false;
    }

    if (!email.value.trim() || !isValidEmail(email.value)) {
      showFieldError(email);
      isValid = false;
    }

    if (!service.value) {
      showFieldError(service);
      isValid = false;
    }

    if (isValid) {
      // Show success state
      form.style.display = "none";
      document
        .querySelector(".contact__form-success")
        ?.classList.add("visible");
    }
  });
}

function showFieldError(field) {
  field.closest(".form-group")?.classList.add("form-group--error");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ---------- Back to Top ---------- */
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("back-to-top--visible", window.scrollY > 600);
    },
    { passive: true },
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
