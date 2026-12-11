// ========================================
// DARK / LIGHT THEME TOGGLE
// ========================================

const themeBtn = document.getElementById("toggle-theme");
const themeIcon = themeBtn.querySelector("i");

// Apply selected theme
function applyTheme(theme) {
  const isDark = theme === "dark";

  document.body.classList.toggle("dark", isDark);

  // Update theme icon
  themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";

  // Update accessibility label
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );

  // Update browser theme color
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  if (themeMeta) {
    themeMeta.setAttribute("content", isDark ? "#17102e" : "#0f172a");
  }

  // Save preference
  localStorage.setItem("theme", theme);
}

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "light";

applyTheme(savedTheme);

// Toggle theme on button click
themeBtn.addEventListener("click", () => {
  const currentTheme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(newTheme);
});
