
/* =====================================
   NOVATECH INDUSTRIES
   COMPLETE JAVASCRIPT
===================================== */


document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navigationItems = document.querySelectorAll(".nav-links a");


    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation");

    }


    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // CLOSE MENU AFTER CLICKING A LINK

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            closeMenu();

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navLinks.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            closeMenu();

        }

    });


    // CLOSE MENU WITH ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    // AUTOMATIC COPYRIGHT YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // CONTACT FORM VALIDATION

    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");


    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        if (!name || !email || !message) {

            formMessage.textContent =
                "Please complete all required fields.";

            formMessage.className = "form-message error";

            return;

        }


        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.className = "form-message error";

            return;

        }


        formMessage.textContent =
            "Demo submission successful! This form is not connected to a real email service yet.";

        formMessage.className = "form-message success";

        contactForm.reset();

    });


    // ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll("main section[id]");


    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });


        navigationItems.forEach(function (link) {

            const target = link.getAttribute("href");

            link.classList.toggle(
                "active",
                target === "#" + currentSection
            );

        });

    }


    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    // CLOSE MOBILE MENU WHEN RESIZING TO DESKTOP

    window.addEventListener("resize", function () {

        if (window.innerWidth > 760) {

            closeMenu();

        }

    });


});
