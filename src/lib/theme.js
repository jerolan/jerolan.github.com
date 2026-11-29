(() => {
  const key = "dark-mode-enabled";
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const readPreference = () => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === "true" ? "dark" : saved === "false" ? "light" : "system";
    } catch {
      return root.dataset.themePreference || "system";
    }
  };

  let toggle;
  function apply(preference) {
    const dark = preference === "dark" || (preference === "system" && media.matches);
    root.classList.toggle("dark", dark);
    root.dataset.themePreference = preference;
    themeColor.content = dark ? "#091725" : "#0875b0";

    if (toggle) {
      const label = dark ? toggle.dataset.lightLabel : toggle.dataset.darkLabel;
      const action = `${toggle.dataset.themeAction} ${label}`;
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.setAttribute("aria-label", action);
      toggle.title = action;
      toggle.querySelector(".theme-toggle-label").textContent = label;
    }
  }

  const sync = () => apply(readPreference());
  sync();

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    sync();

    toggle.addEventListener("click", () => {
      const dark = !root.classList.contains("dark");
      apply(dark ? "dark" : "light");
      try {
        window.localStorage.setItem(key, String(dark));
      } catch {
        // The theme still works for this page when storage is unavailable.
      }
    });

    media.addEventListener("change", () => {
      if (root.dataset.themePreference === "system") sync();
    });
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) sync();
    });
  });
})();
