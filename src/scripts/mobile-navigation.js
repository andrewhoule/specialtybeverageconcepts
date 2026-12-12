const mobileNavigation = document.querySelector(".site-header__select");

if (mobileNavigation) {
  mobileNavigation.addEventListener("change", () => {
    if (mobileNavigation.value) {
      window.location.assign(mobileNavigation.value);
    }
  });
  mobileNavigation.closest("nav").setAttribute("data-select-ready", "");
}
