
document.addEventListener("DOMContentLoaded", () => {
    const navigationLinks = document.querySelectorAll(".nav-link");

    navigationLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigationLinks.forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });

    const exploreButton = document.querySelector(".hero-button");

    if (exploreButton) {
        exploreButton.addEventListener("click", () => {
            const library = document.querySelector("#library");

            if (library) {
                library.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    }

    console.log("EffectFinder is ready!");
});
