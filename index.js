
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // 1. Active Navbar On Scroll
    // ==============================

    var navLinks = document.querySelectorAll(".nav-links a");
    var sections = [];

    navLinks.forEach(function (link) {
        var section = document.querySelector(link.getAttribute("href"));

        if (section) {
            sections.push({
                link: link,
                section: section
            });
        }
    });

    function updateActiveLink() {
        var currentSection = "";

        sections.forEach(function (item) {
            var sectionTop = item.section.offsetTop;
            var sectionHeight = item.section.offsetHeight;

            if (window.scrollY >= sectionTop - 150 &&
                window.scrollY < sectionTop + sectionHeight - 150) {
                currentSection = item.section.id;
            }
        });

        if (window.scrollY < 100) {
            currentSection = "hero-section";
        }

        navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();


    // ==============================
    // 2. Dark / Light Mode
    // ==============================

    var themeButton = document.getElementById("theme-toggle-button");
    var html = document.documentElement;

    var savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        html.classList.add("dark");
    } else if (savedTheme === "light") {
        html.classList.remove("dark");
    }

    function updateThemeButton() {
        var isDark = html.classList.contains("dark");

        themeButton.setAttribute("aria-pressed", isDark);
        themeButton.setAttribute(
            "aria-label",
            isDark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"
        );
    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {

        html.classList.toggle("dark");

        if (html.classList.contains("dark")) {
            localStorage.setItem("portfolio-theme", "dark");
        } else {
            localStorage.setItem("portfolio-theme", "light");
        }

        updateThemeButton();
    });


    // ==============================
    // 3. Portfolio Tabs
    // ==============================

    var filterButtons = document.querySelectorAll(".portfolio-filter");
    var portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            var filterValue = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            portfolioItems.forEach(function (item) {

                var category = item.getAttribute("data-category");

                if (filterValue === "all" || category === filterValue) {
                    item.classList.remove("filter-hidden");
                } else {
                    item.classList.add("filter-hidden");
                }

            });

        });

    });


    // ==============================
    // 4. Testimonials Carousel
    // ==============================

    var carousel = document.getElementById("testimonials-carousel");
    var testimonialCards = document.querySelectorAll(".testimonial-card");

    var nextButton = document.getElementById("next-testimonial");
    var prevButton = document.getElementById("prev-testimonial");

    var indicatorContainer = document.querySelector(
        '[aria-label="مؤشرات التوصيات"]'
    );

    var currentIndex = 0;
    var visibleCards = 3;
    var maxIndex = 0;
    var autoSlide;

    function getVisibleCards() {
        if (window.innerWidth < 640) {
            return 1;
        } else if (window.innerWidth < 1024) {
            return 2;
        } else {
            return 3;
        }
    }

    function createIndicators() {

        indicatorContainer.innerHTML = "";

        for (var i = 0; i <= maxIndex; i++) {

            var indicator = document.createElement("button");

            indicator.className = "carousel-indicator w-3 h-3 rounded-full bg-slate-400 transition-all duration-300 cursor-pointer";

            indicator.setAttribute("data-index", i);
            indicator.setAttribute("aria-label", "التوصية " + (i + 1));
            indicator.setAttribute("aria-selected", "false");
            indicator.setAttribute("type", "button");
            indicator.setAttribute("role", "tab");

            indicatorContainer.appendChild(indicator);

            indicator.addEventListener("click", function () {
                currentIndex = Number(this.getAttribute("data-index"));
                updateCarousel();
                restartAutoSlide();
            });
        }
    }

    function updateCarousel() {

        visibleCards = getVisibleCards();

        maxIndex = Math.max(0, testimonialCards.length - visibleCards);

        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }

        var cardWidth = testimonialCards[0].getBoundingClientRect().width;

        // الاتجاه RTL
        carousel.style.transform =
            "translateX(" + (currentIndex * cardWidth) + "px)";

        var indicators = document.querySelectorAll(".carousel-indicator");

        indicators.forEach(function (indicator, index) {

            indicator.classList.remove("active");

            if (index === currentIndex) {
                indicator.classList.add("active");
                indicator.setAttribute("aria-selected", "true");
            } else {
                indicator.setAttribute("aria-selected", "false");
            }

        });
    }

    function nextSlide() {

        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }

        updateCarousel();
    }

    function prevSlide() {

        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex;
        }

        updateCarousel();
    }

    function startAutoSlide() {
        clearInterval(autoSlide);

        autoSlide = setInterval(function () {
            nextSlide();
        }, 5000);
    }

    function restartAutoSlide() {
        startAutoSlide();
    }

    nextButton.addEventListener("click", function () {
        nextSlide();
        restartAutoSlide();
    });

    prevButton.addEventListener("click", function () {
        prevSlide();
        restartAutoSlide();
    });

    carousel.addEventListener("mouseenter", function () {
        clearInterval(autoSlide);
    });

    carousel.addEventListener("mouseleave", function () {
        startAutoSlide();
    });

    window.addEventListener("resize", function () {
        updateCarousel();
        createIndicators();
        updateCarousel();
    });

    createIndicators();
    updateCarousel();
    startAutoSlide();


    // ==============================
    // 5. Settings Sidebar
    // ==============================

    var settingsToggle = document.getElementById("settings-toggle");
    var settingsSidebar = document.getElementById("settings-sidebar");
    var closeSettings = document.getElementById("close-settings");

    function openSettings() {
        settingsSidebar.classList.add("settings-open");
        settingsToggle.setAttribute("aria-expanded", "true");
        settingsSidebar.setAttribute("aria-hidden", "false");
    }

    function closeSettingsPanel() {
        settingsSidebar.classList.remove("settings-open");
        settingsToggle.setAttribute("aria-expanded", "false");
        settingsSidebar.setAttribute("aria-hidden", "true");
    }

    settingsToggle.addEventListener("click", function () {

        if (settingsSidebar.classList.contains("settings-open")) {
            closeSettingsPanel();
        } else {
            openSettings();
        }

    });

    closeSettings.addEventListener("click", closeSettingsPanel);

    // قفل القايمة عند الضغط خارجها
    document.addEventListener("click", function (event) {
        if (!settingsSidebar.contains(event.target) &&
            !settingsToggle.contains(event.target)) {
            closeSettingsPanel();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeSettingsPanel();
        }
    });


    // ==============================
    // 5.1 Change Fonts
    // ==============================

    var fontOptions = document.querySelectorAll(".font-option");

    var fonts = {
        alexandria: '"Alexandria", sans-serif',
        tajawal: '"Tajawal", sans-serif',
        cairo: '"Cairo", sans-serif'
    };

    fontOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            var selectedFont = option.getAttribute("data-font");

            document.body.style.fontFamily = fonts[selectedFont];

            fontOptions.forEach(function (font) {
                font.classList.remove("active");
                font.setAttribute("aria-checked", "false");
            });

            option.classList.add("active");
            option.setAttribute("aria-checked", "true");

            localStorage.setItem("portfolio-font", selectedFont);

        });

    });

    var savedFont = localStorage.getItem("portfolio-font");

    if (savedFont && fonts[savedFont]) {

        document.body.style.fontFamily = fonts[savedFont];

        fontOptions.forEach(function (option) {

            var isSelected = option.getAttribute("data-font") === savedFont;

            option.classList.toggle("active", isSelected);
            option.setAttribute("aria-checked", isSelected);

        });

    }


    // ==============================
    // 5.2 Change Theme Colors
    // ==============================

    var colorsGrid = document.getElementById("theme-colors-grid");

    var colorThemes = [
        {
            name: "Sky",
            primary: "#2563eb",
            secondary: "#0ea5e9",
            accent: "#38bdf8"
        },
        {
            name: "Blue",
            primary: "#2563eb",
            secondary: "#0ea5e9",
            accent: "#06b6d4"
        },
        {
            name: "Green",
            primary: "#059669",
            secondary: "#10b981",
            accent: "#84cc16"
        },
        {
            name: "Red",
            primary: "#e11d48",
            secondary: "#f43f5e",
            accent: "#fb923c"
        },
        {
            name: "Orange",
            primary: "#ea580c",
            secondary: "#f97316",
            accent: "#facc15"
        },
        {
            name: "Pink",
            primary: "#db2777",
            secondary: "#ec4899",
            accent: "#a855f7"
        },
        {
            name: "Teal",
            primary: "#0d9488",
            secondary: "#14b8a6",
            accent: "#22d3ee"
        },
        {
            name: "Dark Blue",
            primary: "#4338ca",
            secondary: "#6366f1",
            accent: "#38bdf8"
        }
    ];

    function applyColors(theme) {

        document.documentElement.style.setProperty(
            "--color-primary",
            theme.primary
        );

        document.documentElement.style.setProperty(
            "--color-secondary",
            theme.secondary
        );

        document.documentElement.style.setProperty(
            "--color-accent",
            theme.accent
        );

        localStorage.setItem("portfolio-colors-v2", JSON.stringify(theme));

        document.querySelectorAll(".theme-color-option").forEach(function (btn) {
            btn.classList.toggle(
                "active",
                btn.getAttribute("data-theme") === theme.name
            );
        });

    }

    colorThemes.forEach(function (theme) {

        var colorButton = document.createElement("button");

        colorButton.className = "theme-color-option";
        colorButton.style.background = theme.primary;
        colorButton.setAttribute("type", "button");
        colorButton.setAttribute("title", theme.name);
        colorButton.setAttribute("aria-label", theme.name);
        colorButton.setAttribute("data-theme", theme.name);

        colorButton.addEventListener("click", function () {
            applyColors(theme);
        });

        colorsGrid.appendChild(colorButton);

    });

    var savedColors = localStorage.getItem("portfolio-colors-v2");

    if (savedColors) {
        try {
            applyColors(JSON.parse(savedColors));
        } catch (error) {
            console.log("Color settings error:", error);
        }
    }


    // ==============================
    // 5.3 Reset Settings
    // ==============================

    var resetButton = document.getElementById("reset-settings");

    resetButton.addEventListener("click", function () {

        // Reset font
        document.body.style.fontFamily = fonts.tajawal;

        fontOptions.forEach(function (option) {

            var isSelected =
                option.getAttribute("data-font") === "tajawal";

            option.classList.toggle("active", isSelected);
            option.setAttribute("aria-checked", isSelected);

        });

        // Reset colors
        applyColors(colorThemes[0]);

        // Reset theme
        html.classList.add("dark");
        localStorage.setItem("portfolio-theme", "dark");
        updateThemeButton();

        // Clear saved font
        localStorage.removeItem("portfolio-font");

    });


    // ==============================
    // 6. Scroll To Top
    // ==============================

    var scrollTopButton = document.getElementById("scroll-to-top");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            scrollTopButton.classList.add("show");
        } else {
            scrollTopButton.classList.remove("show");
        }

    });

    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ==============================
    // 7. Contact Form
    // ==============================

    var wrappers = document.querySelectorAll(".custom-select-wrapper");

    function closeSelects(except) {
        wrappers.forEach(function (w) {
            if (w !== except) {
                w.querySelector(".custom-options").classList.add("hidden");
                w.querySelector(".custom-select").setAttribute("aria-expanded", "false");
            }
        });
    }

    wrappers.forEach(function (wrapper) {
        var select = wrapper.querySelector(".custom-select");
        var list = wrapper.querySelector(".custom-options");
        var options = wrapper.querySelectorAll(".custom-option");

        function toggle() {
            closeSelects(wrapper);
            var isHidden = list.classList.toggle("hidden");
            select.setAttribute("aria-expanded", String(!isHidden));
        }

        function choose(option) {
            var text = wrapper.querySelector(".selected-text");
            text.textContent = option.textContent.trim();
            select.setAttribute("data-value", text.textContent);
            closeSelects();
            select.focus();
        }

        select.addEventListener("click", toggle);
        select.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
            }
        });

        options.forEach(function (option) {
            option.setAttribute("tabindex", "0");
            option.addEventListener("click", function () { choose(option); });
            option.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    choose(option);
                }
            });
        });
    });

    document.addEventListener("click", function (e) {
        closeSelects(e.target.closest(".custom-select-wrapper"));
    });

    var form = document.querySelector("#contact form");
    var emailLink = document.querySelector('#contact a[href^="mailto:"]');

    if (form && emailLink) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            var data = new FormData(form);
            var lines = [
                "الاسم: " + data.get("full-name"),
                "البريد: " + data.get("email"),
                "الهاتف: " + data.get("phone")
            ];

            wrappers.forEach(function (w) {
                var s = w.querySelector(".custom-select");
                lines.push(
                    (s.getAttribute("data-name") === "budget" ? "الميزانية: " : "نوع المشروع: ") +
                    (s.getAttribute("data-value") || "-")
                );
            });

            lines.push("التفاصيل: " + data.get("project-details"));

            window.location.href = emailLink.getAttribute("href") +
                "?subject=" + encodeURIComponent("مشروع جديد") +
                "&body=" + encodeURIComponent(lines.join("\n"));
        });
    }

});
