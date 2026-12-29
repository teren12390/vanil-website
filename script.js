const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    burger.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("active")
    );
});
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        burger.setAttribute("aria-expanded", "false");
    });
});
const revealElements = document.querySelectorAll(
    ".about-text, .about-image, .card, .menu-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        menuCards.forEach((card) => {
            const category = card.dataset.category;

            if (filter === "all" || filter === category) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });

    });
});
const modal = document.querySelector("#drink-modal");
const modalClose = document.querySelector(".modal-close");

const modalImage = document.querySelector("#modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalPrice = document.querySelector("#modal-price");

document.querySelectorAll(".menu-card").forEach((card) => {

    function openDrinkModal() {
        const image = card.querySelector("img");

        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modalTitle.textContent = card.querySelector("h3").textContent;
        modalPrice.textContent = card.querySelector("p").textContent;
        modalDescription.textContent = card.dataset.description;

        modal.showModal();
    }

    card.tabIndex = 0;
    card.setAttribute("role", "button");

    card.addEventListener("click", openDrinkModal);

    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openDrinkModal();
        }
    });

});

modalClose.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        const rect = modal.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            modal.close();
        }
    }
});
const pageSections = document.querySelectorAll(
    "#home, #about, #menu, #contacts"
);
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

function updateNavigation() {
    let currentSection = "home";

    pageSections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 150) {
            currentSection = section.id;
        }
    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contacts";
    }

    navigationLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateNavigation);

updateNavigation();


// Форма обратной связи

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const message = document.querySelector("#message").value.trim();

    const cleanPhone = phone.replace(/[\s()-]/g, "");
    const phonePattern = /^\+380\d{9}$/;

    if (name.length < 2) {
        formStatus.textContent = "Введіть коректне ім'я.";
        formStatus.style.color = "red";
        return;
    }

    if (!phonePattern.test(cleanPhone)) {
        formStatus.textContent = "Введіть номер у форматі +380XXXXXXXXX.";
        formStatus.style.color = "red";
        return;
    }

    if (message.length < 5) {
        formStatus.textContent = "Повідомлення занадто коротке.";
        formStatus.style.color = "red";
        return;
    }

    formStatus.textContent = "Дані успішно перевірено!";
    formStatus.style.color = "green";

    contactForm.reset();

});
