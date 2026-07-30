history.scrollRestoration = "auto";


document.addEventListener("DOMContentLoaded", function () {
  let btnn = document.getElementById("btnn");
  if (btnn) {
    btnn.addEventListener("click", function () {
      document.documentElement.classList.toggle("dark");
    });
  }

  let scrollToTopBtn = document.getElementById("scroll-to-top");
  if (scrollToTopBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        scrollToTopBtn.classList.add("show");
      } else {
        scrollToTopBtn.classList.remove("show");
      }
    });

    scrollToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  let settingsToggle = document.getElementById("settings-toggle");
  let settingsSidebar = document.getElementById("settings-sidebar");
  let closeSettings = document.getElementById("close-settings");
  let resetSettings = document.getElementById("reset-settings");

  function toggleSidebar(state) {
    if (state === 'open') {
      settingsSidebar.classList.add("open");
    } else {
      settingsSidebar.classList.remove("open");
    }
  }

  if (settingsToggle) {
    settingsToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      settingsSidebar.classList.toggle("open");
    });
  }

  if (closeSettings) {
    closeSettings.addEventListener("click", function () {

      toggleSidebar('close')
    });
  }

  document.addEventListener("click", function (e) {
    if (settingsSidebar.classList.contains("open")) {
      if (!settingsSidebar.contains(e.target) && !settingsToggle.contains(e.target)) {
        toggleSidebar('close');
      }
    }
  });

  settingsSidebar.addEventListener("click", function (e) {
    e.stopPropagation()
  });

  let colorsGrid = document.getElementById("theme-colors-grid");
  if (colorsGrid) {
    colorsGrid.addEventListener("click", function (e) {

      let dot = e.target.closest("button");
      if (dot) {
        let primary = dot.getAttribute("data-primary");
        let secondary = dot.getAttribute("data-secondary");
        document.documentElement.style.setProperty("--color-primary", primary);
        document.documentElement.style.setProperty("--color-secondary", secondary);
      }
    });
  }


  let fontContainer = document.querySelector('[aria-label="اختيار نوع الخط"]');
  if (fontContainer) {
    fontContainer.addEventListener("click", function (e) {
      let option = e.target.closest(".font-option");
      if (option) {
        let font = option.getAttribute("data-font");
        document.body.style.fontFamily = `var(--font-${font})`;

        let activeOption = fontContainer.querySelector(".font-option.active");
        if (activeOption) activeOption.classList.remove("active");

        option.classList.add("active");
      }
    });
  }

  if (resetSettings) {
    resetSettings.addEventListener("click", function () {
      document.documentElement.style.setProperty("--color-primary", "#6366f1");
      document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
      document.body.style.fontFamily = "var(--font-tajawal)";

      let activeOption = fontContainer.querySelector(".font-option.active");
      if (activeOption) activeOption.classList.remove("active");

      let defaultFont = fontContainer.querySelector('[data-font="tajawal"]');
      if (defaultFont) defaultFont.classList.add("active");

      toggleSidebar('close');
    });
  }

  var tabsNav = document.getElementById("portfolio-filters");
  var allTabLinks = document.querySelectorAll(".tab-link");
  var portfolioItems = document.querySelectorAll(".portfolio-item");

  if (tabsNav) {
    tabsNav.addEventListener("click", function (e) {
      var clickedBtn = e.target.closest(".tab-link");
      if (!clickedBtn) return;

      var category = clickedBtn.getAttribute("data-category");

      for (var i = 0; i < allTabLinks.length; i++) {
        var btn = allTabLinks[i];
        btn.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300");
      }
      clickedBtn.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
      clickedBtn.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300");

      for (var j = 0; j < portfolioItems.length; j++) {
        (function (index) {
          var item = portfolioItems[index];

          item.style.opacity = "0";
          item.style.transform = "scale(0.95)";

          setTimeout(function () {
            if (category === "all" || item.getAttribute("data-category") === category) {
              item.classList.remove("hidden");
              item.style.display = "block";
              setTimeout(function () {
                item.style.opacity = "1";
                item.style.transform = "scale(1)";
              }, 50);
            } else {
              item.classList.add("hidden");
              item.style.display = "none";
            }
          }, 300);
        })(j);
      }
    });
  }

  var testimonialsCarousel = document.getElementById("testimonials-carousel");
  var dots = document.querySelectorAll(".carousel-indicator");
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");
  var currentIndex = 0;

  function updateSlider() {
    for (var i = 0; i < dots.length; i++) {
      dots[i].classList.remove("bg-accent", "scale-125");
      dots[i].classList.add("bg-slate-400", "dark:bg-slate-600");
    }
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add("bg-accent", "scale-125");
      dots[currentIndex].classList.remove("bg-slate-400", "dark:bg-slate-600");
    }

    if (testimonialsCarousel) {
      testimonialsCarousel.classList.remove("slide-0", "slide-1", "slide-2", "slide-3");
      testimonialsCarousel.classList.add("slide-" + currentIndex);
    }
  }

  function nextSlide() {
    currentIndex++;
    if (currentIndex == 4) {
      currentIndex = 0;
    }
    updateSlider();
  }

  function prevSlide() {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = 3;
    }
    updateSlider();
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", nextSlide);
    prevBtn.addEventListener("click", prevSlide);
  }

  for (var k = 0; k < dots.length; k++) {
    (function (idx) {
      dots[idx].addEventListener("click", function () {
        currentIndex = idx;
        updateSlider();
      });
    })(k);
  }

  history.scrollRestoration = "manual";

  window.addEventListener("load", function () {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  });

  
  const customSelects = document.querySelectorAll(".custom-select");


  customSelects.forEach(function (select) {
    select.addEventListener("click", function () {
      const wrapper = select.closest(".custom-select-wrapper");
      const options = wrapper.querySelector(".custom-options");
      const icon = select.querySelector("i");

      options.classList.toggle("hidden");
      icon.classList.toggle("rotate-180");
    });
  });


  const customOptions = document.querySelectorAll(".custom-option");

  customOptions.forEach(function (option) {
    option.addEventListener("click", function () {
      const wrapper = option.closest(".custom-select-wrapper");
      const select = wrapper.querySelector(".custom-select");
      const selectedText = select.querySelector(".selected-text");
      const options = wrapper.querySelector(".custom-options");
      const icon = select.querySelector("i");

      selectedText.textContent = option.textContent.trim();

      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
      selectedText.classList.add("text-slate-800", "dark:text-white");

      options.classList.add("hidden");
      icon.classList.remove("rotate-180");
    });


  });
})

