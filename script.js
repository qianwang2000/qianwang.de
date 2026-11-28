// Let the footer link scroll to the header and return keyboard focus to the navigation.
const backToTop = document.querySelector("#back-to-top");
const homeLink = document.querySelector(".wordmark");

backToTop.addEventListener("click", () => {
  // Wait for the browser to follow the link before setting focus.
  requestAnimationFrame(() => homeLink.focus({ preventScroll: true }));
});
