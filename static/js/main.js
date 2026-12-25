
// ========================================
// KMV GLOBAL INTERACTIONS
// ========================================

// Mobile navigation
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileMenuBtn && mobileMenu) {
    function closeMobileMenu() {
        mobileMenu.classList.add("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.textContent = "☰";
    }

    mobileMenuBtn.addEventListener("click", () => {
        const isOpening = mobileMenu.classList.contains("hidden");

        mobileMenu.classList.toggle("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpening));
        mobileMenuBtn.textContent = isOpening ? "✕" : "☰";
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMobileMenu();
    });
}


// ========================================
// NOTIFICATION SYSTEM
// ========================================

document.querySelectorAll(".kmv-toast").forEach(toast => {
    const closeButton = toast.querySelector(".toast-close");

    function dismissToast() {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(20px)";

        setTimeout(() => toast.remove(), 300);
    }

    closeButton?.addEventListener("click", dismissToast);

    setTimeout(dismissToast, 5000);
});


// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("revealed");
    });
}


// ========================================
// KMV MORTGAGE EMI CALCULATOR
// ========================================

const mortgageForm = document.getElementById("mortgageForm");

if (mortgageForm) {
    const loanAmount = document.getElementById("loanAmount");
    const interestRate = document.getElementById("interestRate");
    const loanTenure = document.getElementById("loanTenure");

    const emiResult = document.getElementById("emiResult");
    const principalResult = document.getElementById("principalResult");
    const interestResult = document.getElementById("interestResult");
    const totalResult = document.getElementById("totalResult");
    const tenureResult = document.getElementById("tenureResult");

    function formatCurrency(amount) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);
    }

    function calculateEMI(event) {
        event.preventDefault();

        const principal = Number(loanAmount.value);
        const annualRate = Number(interestRate.value);
        const years = Number(loanTenure.value);

        if (
            !mortgageForm.reportValidity() ||
            !Number.isFinite(principal) ||
            !Number.isFinite(annualRate) ||
            !Number.isFinite(years) ||
            principal <= 0 ||
            principal > 1000000000 ||
            annualRate < 0 ||
            annualRate > 100 ||
            years <= 0 ||
            years > 50
        ) {
            return;
        }

        const monthlyRate = annualRate / 12 / 100;
        const months = years * 12;

        let emi;

        if (monthlyRate === 0) {
            emi = principal / months;
        } else {
            const factor = Math.pow(1 + monthlyRate, months);
            emi = (principal * monthlyRate * factor) / (factor - 1);
        }

        const totalPayment = emi * months;
        const totalInterest = totalPayment - principal;

        emiResult.textContent = formatCurrency(emi);
        principalResult.textContent = formatCurrency(principal);
        interestResult.textContent = formatCurrency(totalInterest);
        totalResult.textContent = formatCurrency(totalPayment);
        tenureResult.textContent = `${years} years (${months} months)`;
    }

    mortgageForm.addEventListener("submit", calculateEMI);
    mortgageForm.requestSubmit();
}


// ========================================
// DYNAMIC MORTGAGE PRODUCTS
// ========================================

const mortgageContainer = document.getElementById("mortgageProducts");

if (mortgageContainer) {
    const loadingMessage = mortgageContainer.querySelector("p");

    fetch("/api/mortgages/")
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not load mortgage products.");
            }

            return response.json();
        })
        .then(products => {
            if (!Array.isArray(products)) {
                throw new Error("Invalid mortgage API response.");
            }

            mortgageContainer.innerHTML = "";

            if (products.length === 0) {
                mortgageContainer.textContent = "No mortgage products available.";
                return;
            }

            products.forEach((product, index) => {
                const card = document.createElement("article");

                card.className =
                    "group rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D6B46A] hover:shadow-xl";

                card.style.animation = `kmvCardIn .5s ease ${index * 100}ms both`;

                const type = document.createElement("span");
                type.className = "text-xs font-bold uppercase tracking-widest text-[#B38B45]";
                type.textContent = String(product.loan_type).replaceAll("_", " ");

                const title = document.createElement("h2");
                title.className = "mt-4 text-2xl font-bold text-[#101F35]";
                title.textContent = product.name;

                const description = document.createElement("p");
                description.className = "mt-3 min-h-12 text-sm leading-7 text-slate-500";
                description.textContent = product.description;

                const divider = document.createElement("div");
                divider.className = "my-6 border-t border-slate-100";

                const rate = document.createElement("p");
                rate.className = "text-sm text-slate-600";
                rate.textContent = `Interest Rate: ${product.interest_rate}%`;

                const amount = document.createElement("p");
                amount.className = "mt-3 text-sm text-slate-600";
                amount.textContent =
                    `Loan Range: ₹${Number(product.min_loan_amount).toLocaleString("en-IN")} – ₹${Number(product.max_loan_amount).toLocaleString("en-IN")}`;

                const tenure = document.createElement("p");
                tenure.className = "mt-3 text-sm text-slate-600";
                tenure.textContent =
                    `Tenure: ${product.min_tenure}–${product.max_tenure} years`;

                const button = document.createElement("a");
                button.href = "/consultations/book/";
                button.className =
                    "mt-7 block rounded-lg bg-[#101F35] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#203E5E]";
                button.textContent = "Book a Consultation →";

                card.append(
                    type,
                    title,
                    description,
                    divider,
                    rate,
                    amount,
                    tenure,
                    button
                );

                mortgageContainer.appendChild(card);
            });
        })
        .catch(error => {
            console.error("Mortgage API error:", error);
            mortgageContainer.textContent =
                "Unable to load mortgage products. Please try again later.";
        });
}


// ========================================
// CARD ANIMATION
// ========================================

const animationStyle = document.createElement("style");

animationStyle.textContent = `
    @keyframes kmvCardIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(animationStyle);
