// The search button shows only the magnifying glass; the keyboard shortcut (ctrl k, or ⌘ k on a Mac)
// still works and is named in the button's tooltip.
document.addEventListener("readystatechange", () => {
  if (document.readyState === "interactive") {
    let isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    let button = document.getElementById("search-toggle");
    if (button) {
      button.title = isMac ? "Search (⌘ k)" : "Search (ctrl k)";
    }
  }
});
