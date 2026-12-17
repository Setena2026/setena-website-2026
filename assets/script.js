
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("open");

            menuButton.textContent =
                navigation.classList.contains("open") ? "×" : "☰";
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("open");
                menuButton.textContent = "☰";
            });
        });
    }

    // HEADER BACKGROUND ON SCROLL
    const header = document.querySelector(".site-header");

    function updateHeader() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 50);
        }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();

    // INFINITE GALLERY
    document.querySelectorAll(".gallery-track").forEach(function (track) {
        if (track.dataset.duplicated !== "true") {
            track.innerHTML += track.innerHTML;
            track.dataset.duplicated = "true";
        }
    });

    // INFINITE REVIEWS
    document.querySelectorAll(".reviews-track").forEach(function (track) {
        if (track.children.length > 0 &&
            track.dataset.duplicated !== "true") {
            track.innerHTML += track.innerHTML;
            track.dataset.duplicated = "true";
        }
    });

});
