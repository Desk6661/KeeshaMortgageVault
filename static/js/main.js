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


// =====================================
// KMV MORTGAGE EMI CALCULATOR
// =====================================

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

    // Format numbers as Indian Rupees
    function formatCurrency(amount) {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);

    }

    // Calculate EMI
    function calculateEMI(event) {

        event.preventDefault();

        const principal = Number(loanAmount.value);
        const annualRate = Number(interestRate.value);
        const years = Number(loanTenure.value);

        // Validate input
        if (
            !mortgageForm.reportValidity() ||
            !Number.isFinite(principal) ||
            !Number.isFinite(annualRate) ||
            !Number.isFinite(years) ||
            principal <= 0 ||
            annualRate < 0 ||
            annualRate > 100 ||
            years <= 0 ||
            years > 50 ||
            principal > 1000000000
        ) {
            return;
        }

        // Convert annual interest rate to monthly
        const monthlyRate = annualRate / 12 / 100;

        // Total number of monthly payments
        const months = years * 12;

        let emi;

        // Handle zero-interest loans separately
        if (monthlyRate === 0) {

            emi = principal / months;

        } else {

            const factor = Math.pow(1 + monthlyRate, months);

            emi = (
                principal * monthlyRate * factor
            ) / (factor - 1);

        }

        const totalPayment = emi * months;
        const totalInterest = totalPayment - principal;

        // Display results
        emiResult.textContent = formatCurrency(emi);

        principalResult.textContent =
            formatCurrency(principal);

        interestResult.textContent =
            formatCurrency(totalInterest);

        totalResult.textContent =
            formatCurrency(totalPayment);

        tenureResult.textContent =
            `${years} years (${months} months)`;

    }

    mortgageForm.addEventListener("submit", calculateEMI);

    // Calculate initial example when the page loads
    mortgageForm.requestSubmit();

}
