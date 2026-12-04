(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "thebigblockpc-theme";

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      root.dataset.theme = savedTheme;
    }
  } catch {
    // The theme can still be changed for the current page.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    const isDark = () => (root.dataset.theme ?? (systemTheme.matches ? "dark" : "light")) === "dark";
    const updateToggle = () => toggle.setAttribute("aria-pressed", String(isDark()));

    updateToggle();
    toggle.hidden = false;
    systemTheme.addEventListener("change", updateToggle);

    toggle.addEventListener("click", () => {
      const theme = isDark() ? "light" : "dark";
      root.dataset.theme = theme;
      updateToggle();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The current selection stays active even if storage is unavailable.
      }
    });
  });
})();
