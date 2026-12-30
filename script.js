
// Proje filtreleme sistemi

const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        projectCards.forEach(card => {

            card.hidden = !(
                category === "all" ||
                card.dataset.category === category
            );

        });

    });

});

// Koku Laboratuvari

const scentProfiles = {

    floral: {
        name: "Floral Elegance",
        top: "Bergamot",
        middle: "Gül ve Yasemin",
        base: "Beyaz Misk"
    },

    woody: {
        name: "Woody Signature",
        top: "Kakule",
        middle: "Sedir Ağacı",
        base: "Sandal Ağacı"
    },

    sweet: {
        name: "Sweet Addiction",
        top: "Armut",
        middle: "Karamel",
        base: "Vanilya ve Tonka"
    },

    fresh: {
        name: "Pure Freshness",
        top: "Limon ve Bergamot",
        middle: "Lavanta",
        base: "Beyaz Misk"
    },

    amber: {
        name: "Amber Mystery",
        top: "Safran",
        middle: "Tarçın",
        base: "Amber ve Vanilya"
    }

};

const scentForm = document.getElementById("scentForm");

scentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const family = document.getElementById("family").value;
    const season = document.getElementById("season").value;
    const occasion = document.getElementById("occasion").value;
    const intensity = document.getElementById("intensity").value;

    const profile = scentProfiles[family];

    let advice = "";

    if (season === "Yaz" && intensity === "Yoğun") {
        advice = " Sıcak havalarda daha az uygulama tercih edebilirsin.";
    }

    if (occasion === "Ofis" && intensity === "Yoğun") {
        advice += " Kapalı ortamlarda yoğunluğu dengeli tutabilirsin.";
    }

    document.getElementById("resultTitle").textContent =
        profile.name;

    document.getElementById("resultDescription").textContent =
        season + " mevsimi ve " + occasion.toLowerCase() +
        " kullanımı için " + intensity.toLowerCase() +
        " yoğunlukta bir koku profili seçtin." + advice;

    document.getElementById("topNote").textContent =
        profile.top;

    document.getElementById("middleNote").textContent =
        profile.middle;

    document.getElementById("baseNote").textContent =
        profile.base;

});

// Mobil menu

const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector("header nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menüyü kapat" : "Menüyü aç"
        );

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menüyü aç");

        });

    });

}


// Yukari cikma butonu

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// Kaydirma animasyonlari

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    document.querySelectorAll(
        "main section:not(.hero)"
    ).forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

}
