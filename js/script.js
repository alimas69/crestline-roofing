/* =========================================================
   Crestline Roofing & Exteriors — Interactive Pitch Scripts
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) header.classList.add("scrolled");
        else header.classList.remove("scrolled");
    });

    // Mobile Navigation
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            const isOpen = navLinks.style.display === "flex";
            navLinks.style.display = isOpen ? "none" : "flex";
            if (!isOpen) {
                navLinks.style.flexDirection = "column";
                navLinks.style.position = "absolute";
                navLinks.style.top = "100%";
                navLinks.style.left = "0";
                navLinks.style.right = "0";
                navLinks.style.background = "#ffffff";
                navLinks.style.padding = "20px";
                navLinks.style.borderBottom = "1px solid #e2e8f0";
                navLinks.style.boxShadow = "0 12px 24px rgba(0,0,0,0.08)";
            }
        });
    }

    // Quote Modal
    const quoteModal = document.getElementById("quoteModal");
    const calcModal = document.getElementById("calcModal");

    document.querySelectorAll(".open-quote-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (calcModal) calcModal.classList.remove("open");
            if (quoteModal) quoteModal.classList.add("open");
        });
    });

    document.querySelectorAll(".open-calculator-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (quoteModal) quoteModal.classList.remove("open");
            if (calcModal) calcModal.classList.add("open");
        });
    });

    const closeQuote = document.getElementById("closeQuoteModal");
    const closeCalc = document.getElementById("closeCalcModal");
    if (closeQuote) closeQuote.addEventListener("click", () => quoteModal.classList.remove("open"));
    if (closeCalc) closeCalc.addEventListener("click", () => calcModal.classList.remove("open"));

    [quoteModal, calcModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.classList.remove("open");
        });
    });

    // Quote Form Submission
    const form = document.getElementById("crestlineQuoteForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = form.querySelector("button[type='submit']");
            const orig = btn.textContent;
            btn.textContent = "Inspection Scheduled ✓";
            btn.style.background = "#16a34a";
            setTimeout(() => {
                form.reset();
                btn.textContent = orig;
                btn.style.background = "";
                quoteModal.classList.remove("open");
                alert("Success! A Crestline Project Manager will call you within 15 minutes to confirm your free 21-point inspection.");
            }, 1000);
        });
    }

    // Cost Estimator Logic
    const sqftSlider = document.getElementById("sqftSlider");
    const sqftVal = document.getElementById("sqftVal");
    const estTotal = document.getElementById("estTotal");
    const estMonthly = document.getElementById("estMonthly");
    const matPills = document.querySelectorAll(".mat-pill");
    let currentRate = 5.2;

    function updateEstimate() {
        if (!sqftSlider) return;
        const sqft = parseInt(sqftSlider.value, 10);
        sqftVal.textContent = `${sqft.toLocaleString()} sq ft`;
        const low = Math.round(sqft * currentRate);
        const high = Math.round(low * 1.13);
        const monthly = Math.round(low / 78);
        estTotal.textContent = `$${low.toLocaleString()} – $${high.toLocaleString()}`;
        estMonthly.textContent = `$${monthly} / mo`;
    }

    if (sqftSlider) {
        sqftSlider.addEventListener("input", updateEstimate);
        matPills.forEach(pill => {
            pill.addEventListener("click", () => {
                matPills.forEach(p => p.classList.remove("active"));
                pill.classList.add("active");
                currentRate = parseFloat(pill.dataset.rate);
                updateEstimate();
            });
        });
        updateEstimate();
    }

    // Scroll Reveal & Staggered Cascade
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll(".reveal").forEach((el, idx) => {
        const parent = el.parentElement;
        if (parent) {
            const siblings = Array.from(parent.children).filter(c => c.classList.contains("reveal"));
            const pos = siblings.indexOf(el);
            if (pos > 0) el.style.transitionDelay = `${pos * 85}ms`;
        }
        observer.observe(el);
    });

    // Animated Counters
    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || "";
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    el.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    el.textContent = current + suffix;
                }
            }, 26);
            obs.unobserve(el);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll(".counter").forEach(c => counterObserver.observe(c));
});
