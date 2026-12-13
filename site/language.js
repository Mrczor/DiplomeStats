// Keep the reader at the same section when switching language:
// both pages use the same section ids, so the #anchor can be carried over.
for (const link of document.querySelectorAll(".lang-switch a")) {
  link.addEventListener("click", () => {
    const page = link.getAttribute("href").split("#")[0];
    link.href = page + location.hash;
  });
}

// The smooth scroll to the #anchor can stop halfway while the page is still loading,
// so jump to the section again once everything has loaded.
window.addEventListener("load", () => {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });
});
