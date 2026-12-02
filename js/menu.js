const menuToggle = document.querySelector("#menu-toggle");
const menuLinks = document.querySelectorAll(".mobile-menu a");

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.checked = false;
    });
});
