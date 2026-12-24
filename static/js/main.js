const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileMenuBtn && mobileMenu) {

    mobileMenuBtn.addEventListener("click", () => {

        const isHidden = mobileMenu.classList.toggle("hidden");

        mobileMenuBtn.setAttribute(
            "aria-expanded",
            String(!isHidden)
        );

        mobileMenuBtn.textContent = isHidden ? "☰" : "✕";

    });

    // Close menu after clicking a navigation link
    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
            mobileMenuBtn.textContent = "☰";
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        });

    });

}
