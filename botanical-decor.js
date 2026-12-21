/* =========================================================
   AABHA BOUTIQUE — APPLE MOTION, SEARCH-TO-TOP, CUSTOM SORT,
   CHRISTMAS SNOW, EDITORIAL LAYOUT, VIP SUBSCRIBE & BOTANICAL DECOR (v10)
   ========================================================= */

(function () {
  "use strict";

  /* Set to false after Christmas to disable falling snow */
  var ENABLE_CHRISTMAS_SNOW = true;

  var STYLE_ID = "aabha-botanical-decor-styles";
  var LAYER_ID = "aabha-botanical-layer";
  var SNOW_ID = "aabha-christmas-snow-canvas";
  var PROGRESS_ID = "aabha-scroll-progress";
  var VIP_STORAGE_KEY = "aabhaVipSubscriber";

  /* ---------------------------------------------------------
     1. INJECT SCOPED STYLES
     --------------------------------------------------------- */
  function injectStyles() {
    var existing = document.getElementById(STYLE_ID);
    if (existing) existing.remove();

    var css = [
      "html, body {",
      "  overflow-x: hidden;",
      "}",
      "",
      "body {",
      "  position: relative;",
      "}",
      "",
      "/* =========================================================",
      "   APPLE-STYLE SCROLL REVEALS, DEPTH & MICRO-INTERACTIONS",
      "   ========================================================= */",
      "#" + PROGRESS_ID + " {",
      "  position: fixed;",
      "  top: 0;",
      "  left: 0;",
      "  height: 2.5px;",
      "  width: 0%;",
      "  background: linear-gradient(90deg, #59AD93 0%, #A88B5E 100%);",
      "  z-index: 100000;",
      "  pointer-events: none;",
      "  transition: width 0.08s linear;",
      "}",
      "",
      ".aabha-reveal {",
      "  opacity: 0;",
      "  transform: translate3d(0, 26px, 0) scale(0.985);",
      "  transition: opacity 0.78s cubic-bezier(0.22, 1, 0.36, 1), transform 0.86s cubic-bezier(0.22, 1, 0.36, 1);",
      "  transition-delay: var(--aabha-delay, 0ms);",
      "  will-change: opacity, transform;",
      "}",
      "",
      ".aabha-reveal.is-visible,",
      "body.aabha-searching .aabha-reveal {",
      "  opacity: 1;",
      "  transform: translate3d(0, 0, 0) scale(1);",
      "  will-change: auto;",
      "}",
      "",
      "body.aabha-searching .aabha-reveal {",
      "  transition-delay: 0ms !important;",
      "  transition-duration: 0.22s !important;",
      "}",
      "",
      "/* Smooth Apple-style hover & tap physics on cards and buttons */",
      ".products-grid .card,",
      ".products-grid .product-card,",
      "#products-container > * {",
      "  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);",
      "}",
      "",
      ".products-grid .card:hover,",
      ".products-grid .product-card:hover,",
      "#products-container > *:hover {",
      "  transform: translateY(-6px);",
      "  box-shadow: 0 18px 40px rgba(37, 37, 37, 0.09);",
      "}",
      "",
      ".products-grid .card img,",
      ".products-grid .product-card img,",
      "#products-container > * img {",
      "  transition: transform 0.72s cubic-bezier(0.22, 1, 0.36, 1);",
      "}",
      "",
      ".products-grid .card:hover img,",
      ".products-grid .product-card:hover img,",
      "#products-container > *:hover img {",
      "  transform: scale(1.045);",
      "}",
      "",
      ".category-bubble {",
      "  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1);",
      "}",
      "",
      ".category-bubble:hover {",
      "  transform: translateY(-4px);",
      "}",
      "",
      ".category-bubble:active,",
      ".aabha-btn-primary:active,",
      ".aabha-btn-ghost:active,",
      ".primary-btn:active,",
      ".view-btn:active {",
      "  transform: scale(0.965) !important;",
      "}",
      "",
      ".event-banner-window,",
      ".latest-slider-section.aabha-editorial-split {",
      "  will-change: transform;",
      "}",
      "",
      "/* =========================================================",
      "   SEARCH-TO-TOP FOCUS MODE",
      "   ========================================================= */",
      "body.aabha-searching .site-header,",
      "body.aabha-searching #eventBannerSection,",
      "body.aabha-searching .event-banner-section,",
      "body.aabha-searching .latest-slider-section,",
      "body.aabha-searching .category-bubbles-section,",
      "body.aabha-searching .aabha-tag-divider,",
      "body.aabha-searching #editorialCollections,",
      "body.aabha-searching .editorial-section,",
      "body.aabha-searching #homeReviewsSection,",
      "body.aabha-searching .reviews-home-section,",
      "body.aabha-searching #instaSection,",
      "body.aabha-searching .insta-section,",
      "body.aabha-searching #vipSection,",
      "body.aabha-searching .vip-section {",
      "  display: none !important;",
      "}",
      "",
      "body.aabha-searching #catalogSection,",
      "body.aabha-searching .container {",
      "  margin-top: 8px !important;",
      "  padding-top: 6px !important;",
      "}",
      "",
      ".aabha-search-status {",
      "  display: none;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 12px;",
      "  flex-wrap: wrap;",
      "  max-width: 1180px;",
      "  margin: 8px auto 14px;",
      "  padding: 10px 16px;",
      "  background: #FFFFFF;",
      "  border: 1px solid #E8E2D8;",
      "  border-radius: 14px;",
      "  font-size: 13.5px;",
      "  color: #252525;",
      "  box-shadow: 0 4px 14px rgba(37, 37, 37, 0.04);",
      "  position: relative;",
      "  z-index: 2;",
      "}",
      "",
      "body.aabha-searching .aabha-search-status {",
      "  display: flex;",
      "}",
      "",
      ".aabha-search-status-query {",
      "  color: #45927A;",
      "  font-weight: 600;",
      "}",
      "",
      ".aabha-search-clear-btn {",
      "  border: 1px solid #DDD6C9;",
      "  background: #F7F4ED;",
      "  color: #252525;",
      "  font-family: inherit;",
      "  font-size: 12.5px;",
      "  font-weight: 600;",
      "  padding: 6px 14px;",
      "  border-radius: 999px;",
      "  cursor: pointer;",
      "  transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;",
      "}",
      "",
      ".aabha-search-clear-btn:hover {",
      "  background: #59AD93;",
      "  border-color: #59AD93;",
      "  color: #FFFFFF;",
      "}",
      "",
      "/* Full-document ambient botanical layer behind content */",
      "#" + LAYER_ID + " {",
      "  position: absolute;",
      "  top: 0;",
      "  left: 0;",
      "  width: 100%;",
      "  min-height: 100%;",
      "  overflow: hidden;",
      "  pointer-events: none;",
      "  user-select: none;",
      "  z-index: 0;",
      "}",
      "",
      "/* Keep all interactive sections cleanly above background art */",
      ".site-header,",
      ".event-banner-section,",
      ".latest-slider-section,",
      ".category-bubbles-section,",
      ".container,",
      ".editorial-section,",
      ".reviews-home-section,",
      ".insta-section,",
      ".vip-section,",
      ".site-footer,",
      ".product-detail-container {",
      "  position: relative;",
      "  z-index: 1;",
      "}",
      "",
      "/* =========================================================",
      "   CUSTOM LUXURY SORT DROPDOWN",
      "   ========================================================= */",
      ".aabha-sort-native-hidden {",
      "  position: absolute !important;",
      "  width: 1px !important;",
      "  height: 1px !important;",
      "  opacity: 0 !important;",
      "  pointer-events: none !important;",
      "  margin: 0 !important;",
      "  padding: 0 !important;",
      "}",
      "",
      ".aabha-sort-dropdown {",
      "  position: relative;",
      "  display: inline-block;",
      "  min-width: 224px;",
      "  z-index: 40;",
      "}",
      "",
      ".aabha-sort-trigger {",
      "  width: 100%;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 12px;",
      "  padding: 10px 16px;",
      "  background: #FFFFFF;",
      "  border: 1px solid #E4DED4;",
      "  border-radius: 999px;",
      "  color: #252525;",
      "  font-family: inherit;",
      "  font-size: 13.5px;",
      "  font-weight: 500;",
      "  cursor: pointer;",
      "  outline: none;",
      "  box-shadow: 0 2px 10px rgba(37, 37, 37, 0.04);",
      "  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;",
      "}",
      "",
      ".aabha-sort-trigger:hover {",
      "  border-color: #C7BEB0;",
      "  background: #FFFEFC;",
      "}",
      "",
      ".aabha-sort-dropdown.is-open .aabha-sort-trigger,",
      ".aabha-sort-trigger:focus-visible {",
      "  border-color: #59AD93;",
      "  box-shadow: 0 4px 16px rgba(89, 173, 147, 0.16);",
      "}",
      "",
      ".aabha-sort-trigger-left {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  min-width: 0;",
      "}",
      "",
      ".aabha-sort-icon {",
      "  color: #59AD93;",
      "  font-size: 12.5px;",
      "  flex-shrink: 0;",
      "}",
      "",
      ".aabha-sort-prefix {",
      "  color: #8A857C;",
      "  font-weight: 500;",
      "}",
      "",
      ".aabha-sort-value {",
      "  color: #252525;",
      "  font-weight: 600;",
      "  white-space: nowrap;",
      "  overflow: hidden;",
      "  text-overflow: ellipsis;",
      "}",
      "",
      ".aabha-sort-chevron {",
      "  color: #77736B;",
      "  font-size: 11px;",
      "  flex-shrink: 0;",
      "  transition: transform 0.22s ease, color 0.2s ease;",
      "}",
      "",
      ".aabha-sort-dropdown.is-open .aabha-sort-chevron {",
      "  transform: rotate(180deg);",
      "  color: #59AD93;",
      "}",
      "",
      ".aabha-sort-menu {",
      "  position: absolute;",
      "  top: calc(100% + 8px);",
      "  right: 0;",
      "  min-width: 100%;",
      "  width: max-content;",
      "  max-width: 280px;",
      "  background: #FFFFFF;",
      "  border: 1px solid #E8E2D8;",
      "  border-radius: 16px;",
      "  padding: 6px;",
      "  box-shadow: 0 14px 36px rgba(37, 37, 37, 0.12), 0 2px 6px rgba(37, 37, 37, 0.04);",
      "  opacity: 0;",
      "  visibility: hidden;",
      "  transform: translateY(-6px) scale(0.98);",
      "  transform-origin: top right;",
      "  transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;",
      "  z-index: 60;",
      "}",
      "",
      ".aabha-sort-dropdown.is-open .aabha-sort-menu {",
      "  opacity: 1;",
      "  visibility: visible;",
      "  transform: translateY(0) scale(1);",
      "}",
      "",
      ".aabha-sort-option {",
      "  width: 100%;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 12px;",
      "  padding: 10px 13px;",
      "  border: none;",
      "  border-radius: 10px;",
      "  background: transparent;",
      "  color: #3A3834;",
      "  font-family: inherit;",
      "  font-size: 13.5px;",
      "  font-weight: 500;",
      "  text-align: left;",
      "  cursor: pointer;",
      "  transition: background 0.15s ease, color 0.15s ease;",
      "}",
      "",
      ".aabha-sort-option:hover {",
      "  background: #F7F4ED;",
      "  color: #252525;",
      "}",
      "",
      ".aabha-sort-option.is-selected {",
      "  background: rgba(89, 173, 147, 0.12);",
      "  color: #3D846D;",
      "  font-weight: 600;",
      "}",
      "",
      ".aabha-sort-check {",
      "  font-size: 12px;",
      "  color: #59AD93;",
      "  opacity: 0;",
      "  flex-shrink: 0;",
      "  transition: opacity 0.15s ease;",
      "}",
      "",
      ".aabha-sort-option.is-selected .aabha-sort-check {",
      "  opacity: 1;",
      "}",
      "",
      "/* =========================================================",
      "   OPTION 1: NEW ARRIVALS EDITORIAL SPLIT LAYOUT",
      "   ========================================================= */",
      ".latest-slider-section.aabha-editorial-split {",
      "  max-width: 1040px !important;",
      "  width: min(1040px, 92%) !important;",
      "  margin: 26px auto 22px !important;",
      "  padding: 36px 42px !important;",
      "  display: grid !important;",
      "  grid-template-columns: minmax(280px, 1fr) minmax(300px, 385px);",
      "  align-items: center;",
      "  gap: 44px;",
      "  background: linear-gradient(135deg, rgba(255, 255, 255, 0.74), rgba(247, 244, 237, 0.56));",
      "  border: 1px solid rgba(108, 115, 98, 0.16);",
      "  border-radius: 26px;",
      "  box-shadow: 0 12px 36px rgba(37, 37, 37, 0.045);",
      "  box-sizing: border-box;",
      "}",
      "",
      ".aabha-new-arrivals-copy {",
      "  text-align: left;",
      "  display: flex;",
      "  flex-direction: column;",
      "  align-items: flex-start;",
      "  gap: 14px;",
      "}",
      "",
      ".aabha-eyebrow {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 7px;",
      "  font-size: 11.5px;",
      "  font-weight: 700;",
      "  letter-spacing: 0.18em;",
      "  text-transform: uppercase;",
      "  color: #59AD93;",
      "  background: rgba(89, 173, 147, 0.1);",
      "  border: 1px solid rgba(89, 173, 147, 0.24);",
      "  padding: 6px 13px;",
      "  border-radius: 999px;",
      "}",
      "",
      ".aabha-eyebrow svg {",
      "  width: 11px;",
      "  height: 11px;",
      "  display: block;",
      "}",
      "",
      ".aabha-new-arrivals-title {",
      "  margin: 2px 0 0;",
      "  font-family: 'Playfair Display', Georgia, serif;",
      "  font-size: clamp(30px, 3.6vw, 44px);",
      "  font-weight: 600;",
      "  line-height: 1.12;",
      "  color: #252525;",
      "  letter-spacing: -0.01em;",
      "}",
      "",
      ".aabha-new-arrivals-desc {",
      "  margin: 0;",
      "  font-size: 15px;",
      "  line-height: 1.65;",
      "  color: #6E6A62;",
      "  max-width: 440px;",
      "}",
      "",
      ".aabha-new-arrivals-perks {",
      "  list-style: none;",
      "  margin: 4px 0 6px;",
      "  padding: 0;",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 8px;",
      "}",
      "",
      ".aabha-new-arrivals-perks li {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 9px;",
      "  font-size: 13.5px;",
      "  color: #4A4843;",
      "  font-weight: 500;",
      "}",
      "",
      ".aabha-perk-star {",
      "  width: 11px;",
      "  height: 11px;",
      "  color: #A88B5E;",
      "  flex-shrink: 0;",
      "  display: inline-flex;",
      "}",
      "",
      ".aabha-new-arrivals-actions {",
      "  display: flex;",
      "  flex-wrap: wrap;",
      "  align-items: center;",
      "  gap: 12px;",
      "  margin-top: 6px;",
      "}",
      "",
      ".aabha-btn-primary {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  background: #252525;",
      "  color: #FFFFFF;",
      "  border: none;",
      "  border-radius: 999px;",
      "  padding: 13px 26px;",
      "  font-size: 13.5px;",
      "  font-weight: 600;",
      "  letter-spacing: 0.04em;",
      "  cursor: pointer;",
      "  text-decoration: none;",
      "  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;",
      "  box-shadow: 0 6px 18px rgba(37, 37, 37, 0.14);",
      "}",
      "",
      ".aabha-btn-primary:hover {",
      "  background: #59AD93;",
      "  transform: translateY(-1px);",
      "  box-shadow: 0 8px 22px rgba(89, 173, 147, 0.28);",
      "}",
      "",
      ".aabha-btn-ghost {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 7px;",
      "  background: transparent;",
      "  color: #45927A;",
      "  border: 1px solid rgba(89, 173, 147, 0.42);",
      "  border-radius: 999px;",
      "  padding: 12px 20px;",
      "  font-size: 13.5px;",
      "  font-weight: 600;",
      "  cursor: pointer;",
      "  text-decoration: none;",
      "  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;",
      "}",
      "",
      ".aabha-btn-ghost:hover {",
      "  background: rgba(89, 173, 147, 0.1);",
      "  border-color: #59AD93;",
      "  color: #252525;",
      "}",
      "",
      ".aabha-new-arrivals-media {",
      "  width: 100%;",
      "  max-width: 385px;",
      "  margin: 0 auto;",
      "}",
      "",
      ".aabha-new-arrivals-media .latest-slider {",
      "  width: 100%;",
      "  margin: 0;",
      "}",
      "",
      "/* =========================================================",
      "   CENTERED CIRCULAR CATEGORY BUBBLES",
      "   ========================================================= */",
      ".category-bubbles-section {",
      "  width: 100%;",
      "  display: flex;",
      "  justify-content: center;",
      "  box-sizing: border-box;",
      "}",
      "",
      ".category-bubbles {",
      "  display: flex !important;",
      "  justify-content: center !important;",
      "  align-items: flex-start;",
      "  flex-wrap: wrap;",
      "  gap: 24px;",
      "  width: fit-content;",
      "  max-width: 100%;",
      "  margin: 0 auto !important;",
      "}",
      "",
      "/* =========================================================",
      "   JOIN AABHA VIP VALIDATION & SUBSCRIBER STATE",
      "   ========================================================= */",
      ".aabha-vip-input-error {",
      "  border-color: #D64545 !important;",
      "  box-shadow: 0 0 0 3px rgba(214, 69, 69, 0.14) !important;",
      "}",
      "",
      ".aabha-vip-feedback {",
      "  width: 100%;",
      "  font-size: 13px;",
      "  line-height: 1.5;",
      "  margin: 8px 0 0;",
      "  display: none;",
      "  align-items: center;",
      "  gap: 7px;",
      "}",
      "",
      ".aabha-vip-feedback.is-error {",
      "  display: flex;",
      "  color: #C43B3B;",
      "  font-weight: 500;",
      "}",
      "",
      ".aabha-vip-subscribed-card {",
      "  background: #FFFFFF;",
      "  border: 1px solid rgba(89, 173, 147, 0.38);",
      "  border-radius: 18px;",
      "  padding: 20px 22px;",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 8px;",
      "  box-shadow: 0 8px 24px rgba(89, 173, 147, 0.1);",
      "  animation: aabhaFadeSlideIn 0.32s ease;",
      "}",
      "",
      "@keyframes aabhaFadeSlideIn {",
      "  from { opacity: 0; transform: translateY(6px); }",
      "  to { opacity: 1; transform: translateY(0); }",
      "}",
      "",
      ".aabha-vip-subscribed-head {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 10px;",
      "  font-weight: 700;",
      "  font-size: 16px;",
      "  color: #252525;",
      "}",
      "",
      ".aabha-vip-check-badge {",
      "  width: 28px;",
      "  height: 28px;",
      "  border-radius: 50%;",
      "  background: #59AD93;",
      "  color: #FFFFFF;",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  font-size: 13px;",
      "  flex-shrink: 0;",
      "}",
      "",
      ".aabha-vip-subscribed-text {",
      "  margin: 0;",
      "  font-size: 13.5px;",
      "  color: #6B6760;",
      "  line-height: 1.55;",
      "}",
      "",
      ".aabha-vip-subscribed-contact {",
      "  color: #252525;",
      "  font-weight: 600;",
      "}",
      "",
      ".aabha-vip-subscribed-footer {",
      "  display: flex;",
      "  flex-wrap: wrap;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 10px;",
      "  margin-top: 4px;",
      "}",
      "",
      ".aabha-vip-change-btn {",
      "  background: none;",
      "  border: none;",
      "  padding: 0;",
      "  font-size: 12.5px;",
      "  font-weight: 600;",
      "  color: #59AD93;",
      "  cursor: pointer;",
      "  text-decoration: underline;",
      "}",
      "",
      ".aabha-vip-change-btn:hover {",
      "  color: #45927A;",
      "}",
      "",
      "/* =========================================================",
      "   BOTANICAL & SPARKLE LAYER STYLES",
      "   ========================================================= */",
      ".aabha-deco-item {",
      "  position: absolute;",
      "  pointer-events: none;",
      "  will-change: transform, opacity;",
      "}",
      "",
      ".aabha-deco-item svg {",
      "  display: block;",
      "  width: 100%;",
      "  height: auto;",
      "  overflow: visible;",
      "}",
      "",
      "@keyframes aabhaTwinkle {",
      "  0%, 100% {",
      "    opacity: var(--deco-op, 0.72);",
      "    transform: scale(1) rotate(var(--deco-rot, 0deg));",
      "  }",
      "  50% {",
      "    opacity: calc(var(--deco-op, 0.72) * 0.42);",
      "    transform: scale(0.84) rotate(calc(var(--deco-rot, 0deg) + 10deg));",
      "  }",
      "}",
      "",
      "@keyframes aabhaEdgeSway {",
      "  0%, 100% {",
      "    transform: scaleX(var(--deco-flip, 1)) rotate(var(--deco-rot, 0deg));",
      "  }",
      "  50% {",
      "    transform: scaleX(var(--deco-flip, 1)) rotate(calc(var(--deco-rot, 0deg) + 2.4deg));",
      "  }",
      "}",
      "",
      ".aabha-deco-sparkle {",
      "  opacity: var(--deco-op, 0.72);",
      "  animation: aabhaTwinkle var(--deco-dur, 4.6s) ease-in-out infinite;",
      "  animation-delay: var(--deco-delay, 0s);",
      "}",
      "",
      ".aabha-deco-botanical {",
      "  opacity: var(--deco-op, 0.44);",
      "  transform: scaleX(var(--deco-flip, 1)) rotate(var(--deco-rot, 0deg));",
      "  animation: aabhaEdgeSway var(--deco-dur, 10s) ease-in-out infinite;",
      "  animation-delay: var(--deco-delay, 0s);",
      "}",
      "",
      ".aabha-deco-botanical.edge-left {",
      "  transform-origin: 0% 92%;",
      "}",
      "",
      ".aabha-deco-botanical.edge-right {",
      "  transform-origin: 100% 92%;",
      "}",
      "",
      "/* Price-tag signature divider: ——— ✦ ——— */",
      ".aabha-tag-divider {",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 14px;",
      "  width: min(320px, 72%);",
      "  margin: 22px auto;",
      "  pointer-events: none;",
      "  user-select: none;",
      "  position: relative;",
      "  z-index: 1;",
      "}",
      "",
      ".aabha-tag-divider.compact {",
      "  width: min(220px, 56%);",
      "  margin: 12px auto 6px;",
      "}",
      "",
      ".aabha-tag-divider .divider-line {",
      "  flex: 1;",
      "  height: 1px;",
      "  background: linear-gradient(90deg, transparent, rgba(108, 115, 98, 0.62), transparent);",
      "}",
      "",
      ".aabha-tag-divider .divider-star {",
      "  width: 15px;",
      "  height: 15px;",
      "  color: #6C7362;",
      "  flex-shrink: 0;",
      "  opacity: 0.9;",
      "}",
      "",
      "/* Responsive rules for Tablet & Mobile */",
      "@media (max-width: 860px) {",
      "  .latest-slider-section.aabha-editorial-split {",
      "    grid-template-columns: 1fr;",
      "    gap: 24px;",
      "    padding: 26px 20px !important;",
      "  }",
      "  .aabha-new-arrivals-copy {",
      "    align-items: center;",
      "    text-align: center;",
      "  }",
      "  .aabha-new-arrivals-perks {",
      "    align-items: center;",
      "  }",
      "  .aabha-new-arrivals-actions {",
      "    justify-content: center;",
      "  }",
      "  .aabha-new-arrivals-media {",
      "    max-width: 360px;",
      "  }",
      "  .aabha-deco-botanical {",
      "    opacity: calc(var(--deco-op, 0.44) * 0.82);",
      "  }",
      "}",
      "",
      "@media (max-width: 640px) {",
      "  .aabha-sort-dropdown {",
      "    min-width: 190px;",
      "  }",
      "  .aabha-sort-trigger {",
      "    padding: 9px 13px;",
      "    font-size: 13px;",
      "  }",
      "  .latest-slider-section.aabha-editorial-split {",
      "    width: 94% !important;",
      "    padding: 22px 14px !important;",
      "    border-radius: 20px;",
      "  }",
      "  .aabha-new-arrivals-desc {",
      "    font-size: 14px;",
      "  }",
      "  .category-bubbles {",
      "    flex-wrap: nowrap;",
      "    justify-content: flex-start !important;",
      "    overflow-x: auto;",
      "    width: 100%;",
      "    gap: 16px;",
      "    padding: 6px 14px;",
      "  }",
      "  .aabha-deco-botanical {",
      "    opacity: calc(var(--deco-op, 0.44) * 0.68);",
      "  }",
      "  .aabha-deco-item[data-mobile-width] {",
      "    width: var(--deco-mw) !important;",
      "  }",
      "}"
    ].join("\n");

    var styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  /* ---------------------------------------------------------
     2. APPLE-STYLE SCROLL REVEALS, PROGRESS BAR & DEPTH PARALLAX
     --------------------------------------------------------- */
  function setupAppleMotion() {
    // 2a. Sleek 2.5px top scroll progress bar
    var progressBar = document.getElementById(PROGRESS_ID);
    if (!progressBar) {
      progressBar = document.createElement("div");
      progressBar.id = PROGRESS_ID;
      progressBar.setAttribute("aria-hidden", "true");
      document.body.appendChild(progressBar);
    }

    // 2b. Scroll-triggered IntersectionObserver reveals
    var revealObserver = null;
    if (typeof IntersectionObserver !== "undefined") {
      revealObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add("is-visible");
              revealObserver.unobserve(entries[i].target);
            }
          }
        },
        {
          rootMargin: "0px 0px -6% 0px",
          threshold: 0.06
        }
      );
    }

    function markReveal(el, delayMs) {
      if (!el || el.getAttribute("data-aabha-motion") === "1") return;
      el.setAttribute("data-aabha-motion", "1");
      el.classList.add("aabha-reveal");
      if (delayMs) {
        el.style.setProperty("--aabha-delay", delayMs + "ms");
      }

      if (document.body.classList.contains("aabha-searching") || !revealObserver) {
        el.classList.add("is-visible");
        return;
      }

      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        requestAnimationFrame(function () {
          el.classList.add("is-visible");
        });
      } else {
        revealObserver.observe(el);
      }
    }

    function scanMotionTargets() {
      var sectionSelectors = [
        ".site-header",
        ".event-banner-section",
        ".latest-slider-section",
        ".editorial-section",
        ".reviews-home-section",
        ".insta-section",
        ".vip-section",
        ".site-footer",
        ".pd-footer",
        ".order-card",
        ".cart-item-card",
        ".summary-card",
        ".auth-card"
      ];

      sectionSelectors.forEach(function (sel) {
        var nodes = document.querySelectorAll(sel);
        for (var i = 0; i < nodes.length; i++) {
          markReveal(nodes[i], 0);
        }
      });

      // Stagger category bubbles
      var bubbles = document.querySelectorAll(".category-bubble");
      for (var b = 0; b < bubbles.length; b++) {
        markReveal(bubbles[b], Math.min(b * 55, 320));
      }

      // Stagger product cards cleanly (including Firebase-loaded cards)
      var productCards = document.querySelectorAll("#products-container > *");
      for (var p = 0; p < productCards.length; p++) {
        markReveal(productCards[p], (p % 4) * 65);
      }
    }

    // 2c. Subtle 60fps Apple scroll-linked depth on hero banner & progress bar
    var scrollTicking = false;
    function onScrollFrame() {
      scrollTicking = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      var pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      progressBar.style.width = pct.toFixed(2) + "%";

      if (document.body.classList.contains("aabha-searching")) return;

      var bannerWin = document.querySelector(".event-banner-window");
      if (bannerWin) {
        var rect = bannerWin.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          var progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
          var scale = 1 - progress * 0.032;
          var shiftY = progress * 14;
          bannerWin.style.transform =
            "translate3d(0, " + shiftY.toFixed(1) + "px, 0) scale(" + scale.toFixed(4) + ")";
        } else if (scrollTop <= 5) {
          bannerWin.style.transform = "translate3d(0, 0, 0) scale(1)";
        }
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(onScrollFrame);
        }
      },
      { passive: true }
    );

    scanMotionTargets();
    onScrollFrame();

    return scanMotionTargets;
  }

  /* ---------------------------------------------------------
     3. SEARCH-TO-TOP FOCUS MODE
     Brings matching products straight to the top when searching
     --------------------------------------------------------- */
  function setupSearchFocusMode(onLayoutChange) {
    var searchInput = document.getElementById("searchInput");
    if (!searchInput || searchInput.getAttribute("data-aabha-search-focus") === "1") return;
    searchInput.setAttribute("data-aabha-search-focus", "1");

    var catalogEl =
      document.getElementById("catalogSection") ||
      (document.getElementById("products-container") &&
        (document.getElementById("products-container").closest(".container") ||
          document.getElementById("products-container").parentNode));

    var statusBar = document.getElementById("aabha-search-status");
    if (!statusBar && catalogEl && catalogEl.parentNode) {
      statusBar = document.createElement("div");
      statusBar.id = "aabha-search-status";
      statusBar.className = "aabha-search-status";
      statusBar.innerHTML =
        '<span id="aabha-search-status-text"></span>' +
        '<button type="button" class="aabha-search-clear-btn" id="aabha-search-clear-btn">Clear search</button>';
      catalogEl.insertBefore(statusBar, catalogEl.firstChild);

      var clearBtn = document.getElementById("aabha-search-clear-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          searchInput.value = "";
          if (typeof window.searchProducts === "function") {
            window.searchProducts();
          } else {
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          }
          syncSearchMode();
          searchInput.focus();
        });
      }
    }

    var wasSearching = false;

    function syncSearchMode() {
      var query = String(searchInput.value || "").trim();
      var isSearching = query.length > 0;
      document.body.classList.toggle("aabha-searching", isSearching);

      var textEl = document.getElementById("aabha-search-status-text");
      if (textEl && isSearching) {
        textEl.innerHTML =
          'Showing results for <span class="aabha-search-status-query">' +
          escapeText(query) +
          "</span>";
      }

      if (isSearching && !wasSearching && window.scrollY > 60) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (isSearching !== wasSearching && typeof onLayoutChange === "function") {
        onLayoutChange();
      }
      wasSearching = isSearching;
    }

    searchInput.addEventListener("input", syncSearchMode);
    searchInput.addEventListener("search", syncSearchMode);
    syncSearchMode();
  }

  /* ---------------------------------------------------------
     4. UPGRADE #sortSelect INTO CUSTOM LUXURY DROPDOWN
     Keeps native #sortSelect synced so existing JS works 100%
     --------------------------------------------------------- */
  function setupCustomSortDropdown() {
    var select = document.getElementById("sortSelect");
    if (!select || select.getAttribute("data-aabha-custom-sort") === "1") return;

    select.setAttribute("data-aabha-custom-sort", "1");
    select.classList.add("aabha-sort-native-hidden");
    select.setAttribute("tabindex", "-1");
    select.setAttribute("aria-hidden", "true");

    var wrapper = document.createElement("div");
    wrapper.className = "aabha-sort-dropdown";

    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "aabha-sort-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    var menu = document.createElement("div");
    menu.className = "aabha-sort-menu";
    menu.setAttribute("role", "listbox");

    function cleanLabel(text) {
      return String(text || "").replace(/^Sort:\s*/i, "").trim();
    }

    function renderState() {
      var selectedOpt = select.options[select.selectedIndex] || select.options[0];
      var displayText = selectedOpt ? cleanLabel(selectedOpt.textContent) : "Newest First";

      trigger.innerHTML =
        '<span class="aabha-sort-trigger-left">' +
          '<i class="fa-solid fa-arrow-up-wide-short aabha-sort-icon"></i>' +
          '<span class="aabha-sort-prefix">Sort:</span>' +
          '<span class="aabha-sort-value">' + escapeText(displayText) + "</span>" +
        "</span>" +
        '<i class="fa-solid fa-chevron-down aabha-sort-chevron"></i>';

      menu.innerHTML = "";
      for (var i = 0; i < select.options.length; i++) {
        (function (opt) {
          var isSelected = opt.value === select.value;
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "aabha-sort-option" + (isSelected ? " is-selected" : "");
          btn.setAttribute("role", "option");
          btn.setAttribute("aria-selected", isSelected ? "true" : "false");
          btn.innerHTML =
            "<span>" + escapeText(cleanLabel(opt.textContent)) + "</span>" +
            '<i class="fa-solid fa-check aabha-sort-check"></i>';

          btn.addEventListener("click", function () {
            if (select.value !== opt.value) {
              select.value = opt.value;
              select.dispatchEvent(new Event("change", { bubbles: true }));
            }
            renderState();
            closeMenu();
          });

          menu.appendChild(btn);
        })(select.options[i]);
      }
    }

    function openMenu() {
      wrapper.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      wrapper.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      if (wrapper.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    select.addEventListener("change", renderState);

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);
    select.parentNode.insertBefore(wrapper, select.nextSibling);

    renderState();
  }

  /* ---------------------------------------------------------
     5. CHRISTMAS SNOWFALL ANIMATION (LIGHT, SMALL & MEDIUM FLAKES)
     --------------------------------------------------------- */
  function startChristmasSnow() {
    if (!ENABLE_CHRISTMAS_SNOW) return;

    var oldCanvas = document.getElementById(SNOW_ID);
    if (oldCanvas) oldCanvas.remove();

    var canvas = document.createElement("canvas");
    canvas.id = SNOW_ID;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.userSelect = "none";
    canvas.style.zIndex = "99999";
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var flakes = [];
    var animId = null;
    var lastTime = 0;

    function createFlake(randomY) {
      var isCrystal = Math.random() < 0.42;
      var size = isCrystal
        ? 4.2 + Math.random() * 4.0
        : 1.6 + Math.random() * 1.8;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -18 - Math.random() * 60,
        size: size,
        speedY: (isCrystal ? 20 : 16) + Math.random() * 20,
        driftAmp: 10 + Math.random() * 18,
        driftSpeed: 0.4 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.7,
        opacity: isCrystal ? 0.68 + Math.random() * 0.22 : 0.55 + Math.random() * 0.28,
        isCrystal: isCrystal
      };
    }

    function resizeCanvas() {
      width = window.innerWidth || document.documentElement.clientWidth || 1000;
      height = window.innerHeight || document.documentElement.clientHeight || 800;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var targetCount = width <= 640 ? 20 : 34;
      while (flakes.length < targetCount) {
        flakes.push(createFlake(true));
      }
      if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function drawCrystal(x, y, r, rot, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.lineCap = "round";

      ctx.strokeStyle = "rgba(116, 154, 168, " + (alpha * 0.52).toFixed(2) + ")";
      ctx.lineWidth = Math.max(1.6, r * 0.24);
      for (var j = 0; j < 6; j++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.3, -r * 0.8);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.3, -r * 0.8);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(255, 255, 255, " + alpha.toFixed(2) + ")";
      ctx.lineWidth = Math.max(0.95, r * 0.13);
      for (var i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.3, -r * 0.8);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.3, -r * 0.8);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawDot(x, y, r, alpha) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, " + alpha.toFixed(2) + ")";
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "rgba(116, 154, 168, " + (alpha * 0.45).toFixed(2) + ")";
      ctx.stroke();
      ctx.restore();
    }

    function tick(ts) {
      if (!lastTime) lastTime = ts;
      var dt = Math.min((ts - lastTime) / 1000, 0.05);
      lastTime = ts;

      ctx.clearRect(0, 0, width, height);

      var sec = ts * 0.001;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.speedY * dt;
        f.rot += f.rotSpeed * dt;
        var drawX = f.x + Math.sin(sec * f.driftSpeed + f.phase) * f.driftAmp;

        if (f.y > height + 20) {
          flakes[i] = createFlake(false);
          continue;
        }

        if (f.isCrystal) {
          drawCrystal(drawX, f.y, f.size, f.rot, f.opacity);
        } else {
          drawDot(drawX, f.y, f.size, f.opacity);
        }
      }

      animId = window.requestAnimationFrame(tick);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (animId) {
          window.cancelAnimationFrame(animId);
          animId = null;
        }
      } else if (!animId) {
        lastTime = 0;
        animId = window.requestAnimationFrame(tick);
      }
    });

    animId = window.requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------
     6. EDGE-ANCHORED BOTANICAL & SPARKLE SVGS
     --------------------------------------------------------- */
  var SVGS = {
    sparkle4: function (color) {
      return (
        '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M12 0.8C12.5 8 16 11.5 23.2 12C16 12.5 12.5 16 12 23.2C11.5 16 8 12.5 0.8 12C8 11.5 11.5 8 12 0.8Z" fill="' + color + '"/>' +
        "</svg>"
      );
    },

    sparkleCluster: function (color) {
      return (
        '<svg viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M18 2C18.45 9.8 22.2 13.55 30 14C22.2 14.45 18.45 18.2 18 26C17.55 18.2 13.8 14.45 6 14C13.8 13.55 17.55 9.8 18 2Z" fill="' + color + '"/>' +
          '<path d="M36 22C36.3 26.6 38.4 28.7 43 29C38.4 29.3 36.3 31.4 36 36C35.7 31.4 33.6 29.3 29 29C33.6 28.7 35.7 26.6 36 22Z" fill="' + color + '" opacity="0.78"/>' +
          '<path d="M11 32C11.2 34.8 12.2 35.8 15 36C12.2 36.2 11.2 37.2 11 40C10.8 37.2 9.8 36.2 7 36C9.8 35.8 10.8 34.8 11 32Z" fill="' + color + '" opacity="0.58"/>' +
        "</svg>"
      );
    },

    leafBranch: function (color) {
      return (
        '<svg viewBox="0 0 210 240" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="' + color + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-4 224 C34 190 70 156 106 116 C136 82 162 52 192 22" />' +
          '<path d="M34 190 C24 158 32 128 52 104 C58 136 52 166 34 190 Z" />' +
          '<path d="M36 186 C42 158 46 136 50 112" stroke-width="0.95" opacity="0.75" />' +
          '<path d="M52 172 C82 178 112 174 136 158 C108 150 78 154 52 172 Z" />' +
          '<path d="M56 171 C84 166 108 164 128 159" stroke-width="0.95" opacity="0.75" />' +
          '<path d="M84 140 C74 108 82 78 104 54 C110 86 104 116 84 140 Z" />' +
          '<path d="M86 136 C92 108 98 84 102 62" stroke-width="0.95" opacity="0.75" />' +
          '<path d="M102 120 C134 126 164 120 186 102 C158 96 128 102 102 120 Z" />' +
          '<path d="M106 119 C134 114 158 110 178 104" stroke-width="0.95" opacity="0.75" />' +
          '<path d="M134 86 C126 60 132 38 148 18 C154 44 150 66 134 86 Z" />' +
          '<path d="M136 82 C142 60 145 42 147 24" stroke-width="0.9" opacity="0.75" />' +
          '<path d="M150 66 C172 68 190 62 204 48 C184 44 166 50 150 66 Z" />' +
          '<path d="M174 40 C176 22 184 10 198 6 C194 22 186 34 174 40 Z" />' +
        "</svg>"
      );
    },

    goldenSprig: function (color) {
      return (
        '<svg viewBox="0 0 210 240" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="' + color + '" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-4 214 C38 184 78 152 118 112 C148 82 172 56 196 26" />' +
          '<path d="M36 184 C26 150 28 118 42 90 C54 120 52 154 36 184 Z" />' +
          '<path d="M37 178 C38 148 40 122 42 98" stroke-width="0.9" opacity="0.7" />' +
          '<path d="M56 168 C90 166 124 168 154 182 C122 190 88 186 56 168 Z" />' +
          '<path d="M62 170 C94 174 122 176 146 181" stroke-width="0.9" opacity="0.7" />' +
          '<path d="M88 140 C74 108 76 74 90 46 C104 76 102 110 88 140 Z" />' +
          '<path d="M88 134 C88 104 88 78 90 54" stroke-width="0.9" opacity="0.7" />' +
          '<path d="M108 122 C142 114 174 114 202 124 C172 138 140 138 108 122 Z" />' +
          '<path d="M114 123 C144 122 170 122 194 124" stroke-width="0.9" opacity="0.7" />' +
          '<path d="M138 90 C130 62 134 36 148 16 C158 42 154 68 138 90 Z" />' +
          '<path d="M158 70 C178 62 194 58 208 60 C194 74 178 78 158 70 Z" />' +
          '<path d="M178 46 C182 28 190 16 202 10 C198 26 190 38 178 46 Z" />' +
        "</svg>"
      );
    },

    fineFlower: function (color) {
      return (
        '<svg viewBox="0 0 230 250" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="' + color + '" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-4 232 C38 196 80 160 124 112" />' +
          '<path d="M-4 242 C48 220 100 198 162 164" />' +
          '<path d="M46 188 C52 150 62 118 76 88" stroke-width="1.25" />' +
          '<g transform="translate(132, 98) rotate(14)">' +
            '<path d="M0 0 C-18 -20 -24 -46 -6 -58 C10 -66 28 -52 22 -26 C18 -13 10 -6 0 0 Z" />' +
            '<path d="M0 0 C15 -24 38 -34 52 -20 C64 -8 54 14 30 16 C16 17 8 8 0 0 Z" />' +
            '<path d="M0 0 C22 5 42 18 36 36 C30 50 8 48 -4 28 C-10 17 -6 8 0 0 Z" />' +
            '<path d="M0 0 C-12 22 -34 30 -46 16 C-58 4 -46 -18 -22 -16 C-12 -15 -4 -6 0 0 Z" />' +
            '<path d="M0 0 C-26 -8 -42 -28 -30 -44 C-20 -56 0 -44 2 -22 C3 -12 2 -6 0 0 Z" />' +
            '<path d="M0 0 C-5 -18 -3 -36 5 -48" stroke-width="0.85" opacity="0.65" />' +
            '<path d="M0 0 C18 -10 34 -12 44 -8" stroke-width="0.85" opacity="0.65" />' +
            '<path d="M0 0 C14 15 21 25 23 33" stroke-width="0.85" opacity="0.65" />' +
            '<path d="M0 0 C-18 7 -31 9 -38 7" stroke-width="0.85" opacity="0.65" />' +
            '<path d="M0 0 C-14 -14 -22 -24 -24 -34" stroke-width="0.85" opacity="0.65" />' +
            '<circle cx="4" cy="-10" r="1.7" fill="' + color + '" stroke="none" />' +
            '<circle cx="11" cy="-5" r="1.5" fill="' + color + '" stroke="none" />' +
            '<circle cx="-7" cy="-9" r="1.6" fill="' + color + '" stroke="none" />' +
            '<circle cx="8" cy="6" r="1.4" fill="' + color + '" stroke="none" />' +
            '<circle cx="-5" cy="7" r="1.5" fill="' + color + '" stroke="none" />' +
            '<circle cx="0" cy="-15" r="1.3" fill="' + color + '" stroke="none" />' +
          "</g>" +
          '<g transform="translate(174, 158) scale(0.56) rotate(32)">' +
            '<path d="M0 0 C-16 -18 -22 -42 -4 -52 C10 -60 26 -46 20 -24 C16 -12 8 -5 0 0 Z" />' +
            '<path d="M0 0 C14 -22 34 -30 46 -18 C56 -6 46 14 26 15 C14 16 6 8 0 0 Z" />' +
            '<path d="M0 0 C20 4 36 16 32 32 C26 44 6 42 -4 24 C-8 14 -5 6 0 0 Z" />' +
            '<path d="M0 0 C-10 20 -30 26 -40 14 C-50 4 -40 -16 -20 -14 C-10 -13 -4 -5 0 0 Z" />' +
            '<path d="M0 0 C-22 -6 -36 -24 -26 -38 C-16 -48 0 -38 2 -20 C3 -10 2 -5 0 0 Z" />' +
            '<circle cx="4" cy="-8" r="2.1" fill="' + color + '" stroke="none" />' +
            '<circle cx="-6" cy="-6" r="1.9" fill="' + color + '" stroke="none" />' +
            '<circle cx="6" cy="5" r="1.8" fill="' + color + '" stroke="none" />' +
          "</g>" +
          '<path d="M76 88 C68 68 70 50 82 36 C90 54 88 72 76 88 Z" />' +
          '<path d="M76 84 C79 68 80 56 81 44" stroke-width="0.85" opacity="0.65" />' +
          '<path d="M58 144 C42 132 30 116 26 98 C44 108 56 124 58 144 Z" />' +
          '<path d="M96 196 C116 202 136 200 152 190 C134 184 114 186 96 196 Z" />' +
        "</svg>"
      );
    }
  };

  /* ---------------------------------------------------------
     7. UPGRADE NEW ARRIVALS TO OPTION 1 EDITORIAL SPLIT
     --------------------------------------------------------- */
  function setupEditorialNewArrivals() {
    var section = document.querySelector(".latest-slider-section");
    if (!section || section.classList.contains("aabha-editorial-split")) return;

    var slider = section.querySelector(".latest-slider");
    var dots = section.querySelector(".slider-dots");
    if (!slider) return;

    section.classList.add("aabha-editorial-split");

    var copyCol = document.createElement("div");
    copyCol.className = "aabha-new-arrivals-copy";
    var starHtml = SVGS.sparkle4("currentColor");

    copyCol.innerHTML =
      '<span class="aabha-eyebrow">' + starHtml + " Just Landed</span>" +
      '<h2 class="aabha-new-arrivals-title">New Arrivals</h2>' +
      '<p class="aabha-new-arrivals-desc">' +
        "Fresh handpicked styles in breathable fabrics, festive salwar sets, and effortless co-ords — curated weekly for your wardrobe." +
      "</p>" +
      '<ul class="aabha-new-arrivals-perks">' +
        '<li><span class="aabha-perk-star">' + starHtml + "</span>Handpicked boutique fabrics & cuts</li>" +
        '<li><span class="aabha-perk-star">' + starHtml + "</span>Pan-India shipping & 7-day easy returns</li>" +
        '<li><span class="aabha-perk-star">' + starHtml + "</span>Direct WhatsApp styling & quick orders</li>" +
      "</ul>" +
      '<div class="aabha-new-arrivals-actions">' +
        '<a href="#catalogSection" class="aabha-btn-primary" id="aabhaShopAllBtn">' +
          'Shop All Styles <i class="fa-solid fa-arrow-right"></i>' +
        "</a>" +
        '<a href="https://wa.me/916238507436" target="_blank" rel="noopener noreferrer" class="aabha-btn-ghost" id="aabhaHeroWaBtn">' +
          '<i class="fa-brands fa-whatsapp"></i> Enquire' +
        "</a>" +
      "</div>";

    var mediaCol = document.createElement("div");
    mediaCol.className = "aabha-new-arrivals-media";
    mediaCol.appendChild(slider);
    if (dots) mediaCol.appendChild(dots);

    section.appendChild(copyCol);
    section.appendChild(mediaCol);

    var shopBtn = copyCol.querySelector("#aabhaShopAllBtn");
    if (shopBtn) {
      shopBtn.addEventListener("click", function (e) {
        var catalog = document.getElementById("catalogSection") || document.getElementById("categoryBubblesSection");
        if (catalog) {
          e.preventDefault();
          catalog.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    var waBtn = copyCol.querySelector("#aabhaHeroWaBtn");
    if (waBtn) {
      waBtn.addEventListener("click", function (e) {
        if (typeof window.openWhatsApp === "function") {
          e.preventDefault();
          window.openWhatsApp("Hi Aabha! I would like to know more about your New Arrivals.");
        }
      });
    }
  }

  /* ---------------------------------------------------------
     8. UPGRADE "JOIN AABHA" VIP VALIDATION & SUBSCRIBER STATE
     --------------------------------------------------------- */
  function escapeText(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function validateVipContact(rawValue) {
    var trimmed = String(rawValue || "").trim();
    if (!trimmed) {
      return {
        valid: false,
        error: "Please enter your email address or 10-digit WhatsApp number."
      };
    }

    if (trimmed.indexOf("@") !== -1) {
      var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (emailRegex.test(trimmed)) {
        return { valid: true, type: "email", normalized: trimmed.toLowerCase() };
      }
      return {
        valid: false,
        error: "Please enter a valid email address (for example: name@gmail.com)."
      };
    }

    if (/[a-zA-Z]/.test(trimmed)) {
      return {
        valid: false,
        error: "Please enter a valid email address or 10-digit WhatsApp number."
      };
    }

    var digits = trimmed.replace(/[\s\-().+]/g, "");
    var isAllSameDigit = /^(\d)\1+$/.test(digits);
    var isSequential = digits === "1234567890" || digits === "0123456789" || digits === "9876543210";

    if (isAllSameDigit || isSequential) {
      return {
        valid: false,
        error: "Please enter a valid WhatsApp or mobile number."
      };
    }

    if (/^[6-9]\d{9}$/.test(digits)) {
      return { valid: true, type: "phone", normalized: "+91 " + digits };
    }

    if (/^91[6-9]\d{9}$/.test(digits)) {
      return { valid: true, type: "phone", normalized: "+91 " + digits.slice(2) };
    }

    if (/^0[6-9]\d{9}$/.test(digits)) {
      return { valid: true, type: "phone", normalized: "+91 " + digits.slice(1) };
    }

    if (trimmed.charAt(0) === "+" && /^\d{10,15}$/.test(digits)) {
      return { valid: true, type: "phone", normalized: "+" + digits };
    }

    return {
      valid: false,
      error: "Please enter a valid 10-digit WhatsApp number (starting with 6–9) or a valid email."
    };
  }

  function setupVipSubscribe() {
    var vipSection = document.getElementById("vipSection") || document.querySelector(".vip-section");
    if (!vipSection || vipSection.getAttribute("data-aabha-vip-ready") === "1") return;

    var form = vipSection.querySelector("form");
    var input = vipSection.querySelector("input");
    var submitBtn = vipSection.querySelector('button[type="submit"]') || vipSection.querySelector("button");
    if (!form || !input || !submitBtn) return;

    vipSection.setAttribute("data-aabha-vip-ready", "1");
    form.removeAttribute("onsubmit");

    var feedback = document.createElement("div");
    feedback.className = "aabha-vip-feedback";
    feedback.setAttribute("role", "alert");
    form.parentNode.insertBefore(feedback, form.nextSibling);

    var subscribedCard = document.createElement("div");
    subscribedCard.className = "aabha-vip-subscribed-card";
    subscribedCard.style.display = "none";
    form.parentNode.insertBefore(subscribedCard, form);

    function showError(msg) {
      input.classList.add("aabha-vip-input-error");
      feedback.className = "aabha-vip-feedback is-error";
      feedback.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i><span>' + escapeText(msg) + "</span>";
    }

    function clearError() {
      input.classList.remove("aabha-vip-input-error");
      feedback.className = "aabha-vip-feedback";
      feedback.innerHTML = "";
    }

    function renderSubscribedState(record, usedFallback) {
      clearError();
      form.style.display = "none";
      subscribedCard.style.display = "flex";

      var fallbackNote = usedFallback
        ? ' Want instant updates on WhatsApp too? <a href="https://wa.me/916238507436?text=' +
          encodeURIComponent("Hi Aabha! Please add me (" + record.contact + ") to Aabha VIP updates.") +
          '" target="_blank" rel="noopener noreferrer" style="color:#59AD93;font-weight:600;">Confirm on WhatsApp</a>.'
        : "";

      subscribedCard.innerHTML =
        '<div class="aabha-vip-subscribed-head">' +
          '<span class="aabha-vip-check-badge"><i class="fa-solid fa-check"></i></span>' +
          "<span>You are now a subscriber of Aabha!</span>" +
        "</div>" +
        '<p class="aabha-vip-subscribed-text">' +
          "Thank you for joining! You'll receive early access to new arrivals, festive edits, and exclusive boutique offers at " +
          '<span class="aabha-vip-subscribed-contact">' + escapeText(record.contact) + "</span>." +
          fallbackNote +
        "</p>" +
        '<div class="aabha-vip-subscribed-footer">' +
          '<button type="button" class="aabha-vip-change-btn" id="aabhaVipChangeBtn">Use a different email or number</button>' +
        "</div>";

      var changeBtn = subscribedCard.querySelector("#aabhaVipChangeBtn");
      if (changeBtn) {
        changeBtn.addEventListener("click", function () {
          localStorage.removeItem(VIP_STORAGE_KEY);
          subscribedCard.style.display = "none";
          form.style.display = "";
          input.value = "";
          input.focus();
        });
      }
    }

    try {
      var saved = JSON.parse(localStorage.getItem(VIP_STORAGE_KEY) || "null");
      if (saved && saved.contact) {
        renderSubscribedState(saved, false);
      }
    } catch (err) {
      /* Ignore malformed storage */
    }

    input.addEventListener("input", clearError);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      var check = validateVipContact(input.value);
      if (!check.valid) {
        showError(check.error);
        input.focus();
        return;
      }

      clearError();
      var originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> SUBSCRIBING...';

      var record = {
        contact: check.normalized,
        type: check.type,
        subscribedAt: new Date().toISOString()
      };

      var firestoreDb = null;
      try {
        firestoreDb = window.db || (window.firebase && firebase.firestore ? firebase.firestore() : null);
      } catch (err) {
        firestoreDb = null;
      }

      function finish(usedFallback) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        try {
          localStorage.setItem(VIP_STORAGE_KEY, JSON.stringify(record));
        } catch (err) {
          /* Ignore storage quota errors */
        }
        renderSubscribedState(record, usedFallback);
      }

      if (firestoreDb) {
        firestoreDb
          .collection("subscribers")
          .add({
            contact: check.normalized,
            type: check.type,
            source: "website-vip",
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          })
          .then(function () {
            finish(false);
          })
          .catch(function (err) {
            console.warn("VIP Firestore write fallback:", err);
            finish(true);
          });
      } else {
        finish(true);
      }
    }, true);
  }

  /* ---------------------------------------------------------
     9. BUILD FULL-PAGE ORGANIC EDGE BOTANICALS & SPARKLES
     --------------------------------------------------------- */
  function createDecoNode(cfg) {
    var el = document.createElement("div");
    el.className = "aabha-deco-item " + (cfg.isSparkle ? "aabha-deco-sparkle" : "aabha-deco-botanical");

    if (!cfg.isSparkle) {
      el.classList.add(cfg.side === "right" ? "edge-right" : "edge-left");
    }

    if (cfg.top !== undefined) el.style.top = cfg.top + "px";
    if (cfg.bottom !== undefined) el.style.bottom = cfg.bottom + "px";

    if (cfg.side === "left") {
      el.style.left = cfg.offset;
    } else {
      el.style.right = cfg.offset;
    }

    el.style.width = cfg.width + "px";
    if (cfg.mobileWidth) {
      el.setAttribute("data-mobile-width", "1");
      el.style.setProperty("--deco-mw", cfg.mobileWidth + "px");
    }

    el.style.setProperty("--deco-rot", (cfg.rot || 0) + "deg");
    el.style.setProperty("--deco-flip", String(cfg.flip || 1));
    el.style.setProperty("--deco-op", String(cfg.op || 0.44));
    el.style.setProperty("--deco-dur", (cfg.dur || 10) + "s");
    el.style.setProperty("--deco-delay", (cfg.delay || 0) + "s");

    el.innerHTML = SVGS[cfg.kind](cfg.color);
    return el;
  }

  function getRealDocumentHeight() {
    return Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      window.innerHeight,
      900
    );
  }

  function buildAmbientLayer() {
    var existing = document.getElementById(LAYER_ID);
    if (existing) existing.remove();

    var docHeight = getRealDocumentHeight();
    var isMobile = window.innerWidth <= 640;

    var layer = document.createElement("div");
    layer.id = LAYER_ID;
    layer.setAttribute("aria-hidden", "true");
    layer.style.height = docHeight + "px";

    var OLIVE = "#6C7362";
    var GOLD = "#A88B5E";
    var SAGE = "#59AD93";

    var fixedItems = [
      {
        kind: "leafBranch",
        color: OLIVE,
        side: "left",
        offset: "-14px",
        top: 66,
        width: 175,
        mobileWidth: 108,
        rot: 8,
        flip: 1,
        op: 0.46,
        dur: 10,
        delay: 0
      },
      {
        kind: "fineFlower",
        color: GOLD,
        side: "right",
        offset: "-14px",
        top: 82,
        width: 195,
        mobileWidth: 116,
        rot: 6,
        flip: -1,
        op: 0.44,
        dur: 11,
        delay: 1.1
      },
      {
        kind: "sparkleCluster",
        color: GOLD,
        side: "left",
        offset: "11%",
        top: 138,
        width: 30,
        mobileWidth: 22,
        rot: 6,
        op: 0.72,
        dur: 4.4,
        delay: 0.4,
        isSparkle: true
      },
      {
        kind: "sparkle4",
        color: OLIVE,
        side: "right",
        offset: "13%",
        top: 162,
        width: 16,
        mobileWidth: 13,
        rot: 0,
        op: 0.68,
        dur: 5.2,
        delay: 1.6,
        isSparkle: true
      }
    ];

    fixedItems.forEach(function (cfg) {
      layer.appendChild(createDecoNode(cfg));
    });

    var pattern = [
      { kind: "goldenSprig", color: GOLD, width: 175, mobileWidth: 104, rot: -6, op: 0.42 },
      { kind: "fineFlower",  color: OLIVE, width: 195, mobileWidth: 114, rot: 9, op: 0.40 },
      { kind: "leafBranch",  color: OLIVE, width: 178, mobileWidth: 106, rot: -4, op: 0.44 },
      { kind: "fineFlower",  color: GOLD, width: 190, mobileWidth: 112, rot: 7, op: 0.43 },
      { kind: "goldenSprig", color: OLIVE, width: 172, mobileWidth: 102, rot: 5, op: 0.40 },
      { kind: "leafBranch",  color: GOLD, width: 180, mobileWidth: 108, rot: -7, op: 0.42 }
    ];

    var sparkleOffsets = ["4%", "7%", "5.5%", "9%", "4.5%", "8%"];
    var yJitter = [0, 34, -22, 28, -16, 20];

    var step = isMobile ? 460 : 410;
    var startY = 440;
    var endY = docHeight - 280;
    var idx = 0;

    for (var y = startY; y < endY; y += step) {
      var spec = pattern[idx % pattern.length];
      var isRight = idx % 2 === 0;
      var jitter = yJitter[idx % yJitter.length];
      var placedY = Math.max(360, y + jitter);

      layer.appendChild(
        createDecoNode({
          kind: spec.kind,
          color: spec.color,
          side: isRight ? "right" : "left",
          offset: "-14px",
          top: placedY,
          width: spec.width,
          mobileWidth: spec.mobileWidth,
          rot: spec.rot,
          flip: isRight ? -1 : 1,
          op: spec.op,
          dur: 9.5 + (idx % 4) * 1.2,
          delay: (idx * 0.7) % 3
        })
      );

      var starKind = idx % 2 === 0 ? "sparkle4" : "sparkleCluster";
      var starColor = idx % 3 === 0 ? GOLD : idx % 3 === 1 ? OLIVE : SAGE;
      layer.appendChild(
        createDecoNode({
          kind: starKind,
          color: starColor,
          side: isRight ? "left" : "right",
          offset: sparkleOffsets[idx % sparkleOffsets.length],
          top: placedY + 75,
          width: starKind === "sparkleCluster" ? 26 : 16,
          mobileWidth: starKind === "sparkleCluster" ? 20 : 12,
          rot: idx % 2 === 0 ? 8 : -10,
          op: 0.65,
          dur: 4.4 + (idx % 3) * 0.7,
          delay: (idx * 0.6) % 2.8,
          isSparkle: true
        })
      );

      idx += 1;
    }

    layer.appendChild(
      createDecoNode({
        kind: "leafBranch",
        color: OLIVE,
        side: "right",
        offset: "-14px",
        bottom: 10,
        width: 185,
        mobileWidth: 112,
        rot: 10,
        flip: -1,
        op: 0.44,
        dur: 10.5,
        delay: 1.4
      })
    );

    layer.appendChild(
      createDecoNode({
        kind: "sparkleCluster",
        color: GOLD,
        side: "left",
        offset: "8%",
        bottom: 120,
        width: 28,
        mobileWidth: 20,
        rot: -6,
        op: 0.64,
        dur: 4.8,
        delay: 0.5,
        isSparkle: true
      })
    );

    document.body.insertBefore(layer, document.body.firstChild);
    return docHeight;
  }

  /* ---------------------------------------------------------
     10. ADD PRICE-TAG SPARKLE DIVIDERS (——— ✦ ———)
     --------------------------------------------------------- */
  function createDivider(isCompact) {
    var wrap = document.createElement("div");
    wrap.className = "aabha-tag-divider" + (isCompact ? " compact" : "");
    wrap.setAttribute("aria-hidden", "true");
    wrap.setAttribute("data-aabha-divider", "1");
    wrap.innerHTML =
      '<span class="divider-line"></span>' +
      '<span class="divider-star">' + SVGS.sparkle4("currentColor") + "</span>" +
      '<span class="divider-line"></span>';
    return wrap;
  }

  function insertPriceTagDividers() {
    if (document.querySelector('[data-aabha-divider="1"]')) return;

    var tagline = document.querySelector(".site-header .tagline");
    if (tagline && tagline.parentNode) {
      tagline.parentNode.insertBefore(createDivider(true), tagline.nextSibling);
    }

    var targets = [
      "#editorialCollections",
      "#homeReviewsSection",
      "#instaSection",
      ".site-footer"
    ];

    targets.forEach(function (selector) {
      var section = document.querySelector(selector);
      if (section && section.parentNode) {
        section.parentNode.insertBefore(createDivider(false), section);
      }
    });
  }

  /* ---------------------------------------------------------
     11. INITIALIZE & AUTO-EXPAND AS FIREBASE LOADS CONTENT
     --------------------------------------------------------- */
  function init() {
    injectStyles();
    setupEditorialNewArrivals();
    setupCustomSortDropdown();
    setupVipSubscribe();
    insertPriceTagDividers();
    startChristmasSnow();

    var scanMotionTargets = setupAppleMotion();

    var lastHeight = buildAmbientLayer();
    var lastWidth = window.innerWidth;
    var rebuildTimer = null;

    function scheduleRebuild(force) {
      clearTimeout(rebuildTimer);
      rebuildTimer = setTimeout(function () {
        if (typeof scanMotionTargets === "function") {
          scanMotionTargets();
        }
        var newHeight = getRealDocumentHeight();
        var newWidth = window.innerWidth;
        if (force || Math.abs(newHeight - lastHeight) > 120 || Math.abs(newWidth - lastWidth) > 40) {
          lastHeight = buildAmbientLayer();
          lastWidth = newWidth;
        }
      }, 280);
    }

    setupSearchFocusMode(function () {
      scheduleRebuild(true);
    });

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        scheduleRebuild(false);
      });
      ro.observe(document.body);
    }

    if (typeof MutationObserver !== "undefined") {
      var mo = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          var targetId = mutations[i].target && mutations[i].target.id;
          if (targetId === LAYER_ID || targetId === SNOW_ID || targetId === PROGRESS_ID) return;
        }
        if (typeof scanMotionTargets === "function") {
          scanMotionTargets();
        }
        scheduleRebuild(false);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener("load", function () {
      scheduleRebuild(true);
    });
    window.addEventListener("resize", function () {
      scheduleRebuild(false);
    });

    setTimeout(function () { scheduleRebuild(false); }, 900);
    setTimeout(function () { scheduleRebuild(false); }, 2200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
