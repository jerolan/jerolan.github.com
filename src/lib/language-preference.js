(() => {
  const { es, en } = document.currentScript.dataset;
  const routes = { es, en };
  const current = document.documentElement.lang;
  const key = "preferred-language";
  const marker = /[?&]__aero_language=(es|en)$/;
  const pending = location.search.match(marker);

  function navigate(language, oneTime = false) {
    const search = location.search;
    const choice = oneTime ? `${search ? "&" : "?"}__aero_language=${language}` : "";
    // These IDs belong to the shared layout. Article headings can differ by language.
    const hash = ["#top", "#contenido"].includes(location.hash) ? location.hash : "";
    location.replace(routes[language] + search + choice + hash);
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-language-choice]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const language = link.hreflang;
    event.preventDefault();
    let saved = false;
    try {
      localStorage.setItem(key, language);
      saved = localStorage.getItem(key) === language;
    } catch {
      // Carry the choice to this landing page when storage is blocked.
    }
    if (language !== current) navigate(language, !saved);
  });

  if (pending?.[1] === current) {
    try {
      history.replaceState(history.state, "", location.pathname + location.search.slice(0, pending.index) + location.hash);
    } catch {
      // The explicit choice still wins for this navigation.
    }
    return;
  }

  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Fall through to the browser's language preferences.
  }
  const desired = saved === "es" || saved === "en" ? saved :
    [...(navigator.languages ?? []), navigator.language]
      .map((tag) => tag?.toLowerCase().split("-")[0])
      .find((language) => language === "es" || language === "en");
  if (desired && desired !== current) navigate(desired);
})();
