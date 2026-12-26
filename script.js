/* ==========================================================================
   Aditya Roshan — Resume & Bio-Data Interactions
   Uses Vanilla JS + jQuery 4.1.0
   ========================================================================== */

(function () {
  var THEME_KEY = "aditya_portfolio_theme";

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (err) {
      // Ignore storage access errors in restricted environments
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      var isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      var icon = toggleBtn.querySelector(".theme-icon");
      var label = toggleBtn.querySelector(".theme-label");
      if (icon) icon.textContent = isDark ? "☀" : "☾";
      if (label) label.textContent = isDark ? "Light" : "Dark";
    }
  }

  // Apply theme immediately so navigation across pages stays consistent
  applyTheme(getPreferredTheme());

  $(function () {
    // Sync toggle button label once DOM is ready
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");

    // Light / Dark Mode Toggle (persisted in localStorage)
    $("#theme-toggle").on("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (err) {
        // Ignore storage write errors
      }
    });

    // Responsive mobile menu toggle
    $("#menu-toggle").on("click", function () {
      var $nav = $("#primary-nav-links");
      var isOpen = $nav.toggleClass("open").hasClass("open");
      $(this).attr("aria-expanded", String(isOpen));
    });

    // Active-page highlighting fallback based on current filename
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    $(".nav-links a").each(function () {
      var href = $(this).attr("href");
      if (href === currentPage) {
        $(this).addClass("active").attr("aria-current", "page");
      } else {
        $(this).removeClass("active").removeAttr("aria-current");
      }
    });

    // Smooth fade-in reveal for page sections
    $(".fade-section").each(function (idx) {
      var el = this;
      window.setTimeout(function () {
        $(el).addClass("is-visible");
      }, idx * 80);
    });

    // Dynamic footer year
    var now = new Date();
    $("#current-year").text(String(now.getFullYear()));

    // Auto-fill today's date on Bio-Data declaration block
    var $todayEl = $("#declaration-date");
    if ($todayEl.length) {
      var formattedDate = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      });
      $todayEl.text(formattedDate);
    }

    // Interactive jQuery skill-category filter on resume.html
    var $filterButtons = $(".filter-btn");
    var $skillItems = $(".skill-chip");
    var $skillCount = $("#skill-count-note");

    function updateSkillCount(category, visibleCount) {
      if (!$skillCount.length) return;
      var label = category === "all" ? "all categories" : category;
      $skillCount.text("Showing " + visibleCount + " skill(s) in " + label);
    }

    if ($filterButtons.length && $skillItems.length) {
      updateSkillCount("all", $skillItems.length);

      $filterButtons.on("click", function () {
        var $btn = $(this);
        var category = $btn.attr("data-filter");

        $filterButtons.removeClass("active").attr("aria-pressed", "false");
        $btn.addClass("active").attr("aria-pressed", "true");

        var matched = 0;
        $skillItems.each(function () {
          var $chip = $(this);
          var itemCat = $chip.attr("data-category");
          var show = category === "all" || itemCat === category;

          if (show) {
            matched += 1;
            $chip.stop(true, true).fadeIn(200);
          } else {
            $chip.stop(true, true).fadeOut(140);
          }
        });

        updateSkillCount(category === "all" ? "all" : $btn.text().trim(), matched);
      });
    }

    // Print / Save PDF button
    $(".js-print-btn").on("click", function () {
      window.print();
    });
  });
})();
