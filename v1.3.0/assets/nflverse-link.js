// Adds a link to the nflverse website to the header, next to the GitHub link.
// Documenter has no option for more links there.
document.addEventListener("DOMContentLoaded", () => {
  const right = document.querySelector("header.docs-navbar .docs-right");
  if (!right) return;

  const link = document.createElement("a");
  link.className = "docs-navbar-link";
  link.href = "https://nflverse.com";
  link.title = "Visit the nflverse website";
  link.setAttribute("aria-label", "nflverse");
  link.innerHTML =
    '<span class="docs-icon fa-solid fa-globe" aria-hidden="true"></span>' +
    '<span class="docs-label is-hidden-touch">nflverse</span>';
  right.prepend(link);
});
