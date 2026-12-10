/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        coral: "#D74220",
        "coral-bright": "#FA5B37",
        "pink-accent": "#E11D48",
        sand: "#EAE4D7",
        "on-sand": "#191C1E",
        "sand-muted": "#47464B",
        "teal-soft": "#E6F4F1",
        "on-teal-soft": "#004D45",
        "light-primary": "#18181B",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#2D3133",
        "light-on-primary-container": "#F8F9FC",
        "light-secondary": "#006A61",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#86F2E4",
        "light-on-secondary-container": "#003732",
        "light-tertiary": "#B42907",
        "light-on-tertiary": "#FFFFFF",
        "light-tertiary-container": "#FFDAD2",
        "light-on-tertiary-container": "#3D0600",
        "light-error": "#BA1A1A",
        "light-on-error": "#FFFFFF",
        "light-background": "#FFFFFF",
        "light-on-background": "#191C1E",
        "light-surface": "#FFFFFF",
        "light-surface-dim": "#D8DADD",
        "light-surface-bright": "#FFFFFF",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#F8F9FA",
        "light-surface-container": "#E8EAED",
        "light-surface-container-high": "#E0E3E6",
        "light-surface-container-highest": "#D5D8DC",
        "light-on-surface": "#191C1E",
        "light-on-surface-variant": "#47464B",
        "light-outline": "#77767B",
        "light-outline-variant": "#C8C5CB",
        "dark-primary": "#F3F0F4",
        "dark-on-primary": "#18181B",
        "dark-primary-container": "#2D3133",
        "dark-on-primary-container": "#E4E1E6",
        "dark-secondary": "#6BD8CB",
        "dark-on-secondary": "#003732",
        "dark-secondary-container": "#005049",
        "dark-on-secondary-container": "#B3FFF3",
        "dark-tertiary": "#FFB4A3",
        "dark-on-tertiary": "#630F00",
        "dark-tertiary-container": "#8B1A00",
        "dark-on-tertiary-container": "#FFDAD2",
        "dark-error": "#FFB4AB",
        "dark-on-error": "#690005",
        "dark-background": "#101416",
        "dark-on-background": "#E0E3E6",
        "dark-surface": "#101416",
        "dark-surface-dim": "#101416",
        "dark-surface-bright": "#272A2D",
        "dark-surface-container-lowest": "#0B0F11",
        "dark-surface-container-low": "#191C1E",
        "dark-surface-container": "#1D2022",
        "dark-surface-container-high": "#272A2D",
        "dark-surface-container-highest": "#323538",
        "dark-on-surface": "#E0E3E6",
        "dark-on-surface-variant": "#C8C5CB",
        "dark-outline": "#919095",
        "dark-outline-variant": "#47464B",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "80px",
        "page-margin": "32px",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        headline: ['"Plus Jakarta Sans"', "sans-serif"],
        title: ['"Instrument Sans"', "sans-serif"],
        body: ['"Instrument Sans"', "sans-serif"],
        label: ['"Instrument Sans"', "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "56px",
          { lineHeight: "64px", letterSpacing: "-1.5px", fontWeight: "800" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.75px", fontWeight: "800" },
        ],
        "display-md": [
          "44px",
          { lineHeight: "52px", letterSpacing: "-1px", fontWeight: "800" },
        ],
        "display-md-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.5px", fontWeight: "800" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "44px", letterSpacing: "-0.75px", fontWeight: "800" },
        ],
        "headline-lg-mobile": [
          "24px",
          { lineHeight: "30px", letterSpacing: "-0.5px", fontWeight: "800" },
        ],
        "headline-md": [
          "28px",
          { lineHeight: "36px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "headline-sm": [
          "22px",
          { lineHeight: "28px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "title-lg": [
          "20px",
          { lineHeight: "28px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "body-lg": [
          "18px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "label-md": [
          "13px",
          { lineHeight: "18px", letterSpacing: "0.25px", fontWeight: "500" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "600" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "250ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
};

if (typeof module !== "undefined") {
  module.exports = globalThis.tailwind.config;
}


// MODAL Currículo
function toggleMobileMenu() {
  var menu = document.getElementById("mobile-menu");
  var btn = document.querySelector(
    '[aria-controls="mobile-menu"], [aria-label="Abrir menu de navegação"]',
  );
  if (menu) {
    var isHidden = menu.classList.contains("hidden");
    menu.classList.toggle("hidden");
    if (btn) btn.setAttribute("aria-expanded", isHidden ? "true" : "false");
  }
}
function openCvModal() {
  var modal = document.getElementById("cv-modal");
  if (modal) modal.classList.remove("hidden");
}
function closeCvModal() {
  var modal = document.getElementById("cv-modal");
  if (modal) modal.classList.add("hidden");
}
function copyEmail(btn) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText("horhannaa@gmail.com");
  }
  var icon = btn.querySelector(".material-symbols-outlined");
  if (icon) {
    icon.textContent = "check";
    setTimeout(function () {
      icon.textContent = "content_copy";
    }, 1800);
  }
}
