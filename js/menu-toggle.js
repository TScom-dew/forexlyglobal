document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("toggle-menu");
  const nav = document.querySelector(".main-nav");
  const menuIcon = menuBtn?.querySelector("i");

  if (!menuBtn || !nav || !menuIcon) return;

  // Open / close menu
  function toggleMenu() {
    const isOpen = nav.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", String(isOpen));

    // Change icon
    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);
  }

  // Close menu
  function closeMenu() {
    nav.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");

    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }

  // Menu button click
  menuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  // Close menu after clicking a navigation link
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
      closeMenu();
    }
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuBtn.focus();
    }
  });

  // Close menu when switching to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
});
