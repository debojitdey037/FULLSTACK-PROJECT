// Auto-submit search form on genre/sort change
document.querySelectorAll(".search-bar select").forEach((sel) => {
  sel.addEventListener("change", () => sel.closest("form").submit());
});
