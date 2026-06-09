(() => {
  const nav = document.querySelector(".site-nav");
  const menuButton = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("#mainNav");
  const backToTop = document.querySelector("[data-back-to-top]");
  const images = document.querySelectorAll(".fade-image, .image-frame img");

  const syncScrollState = () => {
    const scrolled = window.scrollY > 24;
    nav?.classList.toggle("nav-scrolled", scrolled);
    backToTop?.classList.toggle("visible", window.scrollY > 300);
  };

  const closeMenu = () => {
    if (!menu || !menuButton) return;
    menu.classList.remove("open");
    nav?.classList.remove("menu-expanded");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton?.addEventListener("click", () => {
    const isOpen = menu?.classList.toggle("open");
    nav?.classList.toggle("menu-expanded", Boolean(isOpen));
    document.body.classList.toggle("menu-open", Boolean(isOpen));
    menuButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  menu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("scroll", syncScrollState, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 992) closeMenu();
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  images.forEach((image) => {
    if (image.complete) {
      image.classList.add("is-loaded");
      return;
    }
    image.addEventListener("load", () => image.classList.add("is-loaded"), { once: true });
    image.addEventListener("error", () => image.classList.add("is-loaded"), { once: true });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const homeCarousel = document.querySelector("#homeCarousel");
  if (homeCarousel && window.bootstrap?.Carousel) {
    window.bootstrap.Carousel.getOrCreateInstance(homeCarousel, {
      interval: 3500,
      ride: "carousel",
      pause: false,
      touch: true,
      wrap: true,
    });
  }

  syncScrollState();
})();
