/*
 * Aabha Live Site Sync (live-site-sync.js)
 * Connects the static website directly to Firestore settings/website
 * so Aabha Admin toggles (snow/flowers, botanical decor, announcement bar)
 * and custom falling PNG images take effect automatically.
 *
 * Add this one line before </body> in your HTML pages:
 *   <script src="live-site-sync.js" defer></script>
 */
(function () {
  var FIRESTORE_SETTINGS_URL =
    "https://firestore.googleapis.com/v1/projects/aabha-e46fa/databases/(default)/documents/settings/website";

  var STYLE_ID = "aabha-live-sync-style";
  var CANVAS_ID = "aabha-live-particles-canvas";
  var state = {
    snowEnabled: true,
    botanicalDecorEnabled: true,
    announcementBarEnabled: true,
    announcementBarText: "",
    whatsappGreeting: "",
    particleUrls: [],
    particleDensity: 28,
    rafId: null,
    imagesKey: "",
    loadedImages: [],
    particles: []
  };

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      "body.aabha-hide-announcement .announcement-bar,",
      "body.aabha-hide-announcement .top-announcement,",
      "body.aabha-hide-announcement .promo-bar,",
      "body.aabha-hide-announcement .topbar,",
      "body.aabha-hide-announcement #announcementBar {",
      "  display: none !important;",
      "}",
      "body.aabha-hide-botanical .aabha-botanical,",
      "body.aabha-hide-botanical .botanical-decor,",
      "body.aabha-hide-botanical .aabha-tag-divider,",
      "body.aabha-hide-botanical .aabha-sparkle,",
      "body.aabha-hide-botanical [class*='botanical'] {",
      "  display: none !important;",
      "}",
      "body.aabha-hide-default-snow canvas#aabha-snow-canvas,",
      "body.aabha-hide-default-snow .aabha-snow-canvas,",
      "body.aabha-hide-default-snow canvas[id*='snow'],",
      "body.aabha-hide-default-snow canvas[class*='snow'] {",
      "  display: none !important;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function decodeFirestoreValue(val) {
    if (!val || typeof val !== "object") return undefined;
    if ("booleanValue" in val) return Boolean(val.booleanValue);
    if ("stringValue" in val) return String(val.stringValue);
    if ("integerValue" in val) return Number(val.integerValue);
    if ("doubleValue" in val) return Number(val.doubleValue);
    if ("arrayValue" in val) {
      var list = val.arrayValue.values || [];
      return list.map(decodeFirestoreValue).filter(function (v) {
        return v !== undefined && v !== null && String(v).trim() !== "";
      });
    }
    return undefined;
  }

  function parseSettingsDoc(doc) {
    var fields = (doc && doc.fields) || {};
    var out = {};
    Object.keys(fields).forEach(function (k) {
      out[k] = decodeFirestoreValue(fields[k]);
    });
    return out;
  }

  function applyAnnouncementBar() {
    document.body.classList.toggle(
      "aabha-hide-announcement",
      state.announcementBarEnabled === false
    );

    if (!state.announcementBarText) return;

    var selectors = [
      "#announcementBar",
      ".announcement-bar",
      ".top-announcement",
      ".promo-bar",
      ".topbar"
    ];
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (el) {
        el.textContent = state.announcementBarText;
        break;
      }
    }
  }

  function applyBotanicalToggle() {
    document.body.classList.toggle(
      "aabha-hide-botanical",
      state.botanicalDecorEnabled === false
    );
  }

  function stopParticles() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    var canvas = document.getElementById(CANVAS_ID);
    if (canvas) {
      canvas.remove();
    }
  }

  function createParticle(width, height, startAnywhere) {
    var sizeBase = window.innerWidth < 640 ? 14 : 20;
    var size = sizeBase * (0.55 + Math.random() * 0.95);
    var imgIndex =
      state.loadedImages.length > 0
        ? Math.floor(Math.random() * state.loadedImages.length)
        : 0;
    return {
      x: Math.random() * width,
      y: startAnywhere ? Math.random() * height : -size - Math.random() * 60,
      size: size,
      speedY: 0.45 + Math.random() * 0.85,
      driftX: (Math.random() - 0.5) * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.02,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.018,
      alpha: 0.45 + Math.random() * 0.45,
      imgIndex: imgIndex
    };
  }

  function startCustomParticles(urls) {
    var canvas = document.getElementById(CANVAS_ID);
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = CANVAS_ID;
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText =
        "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99998;";
      document.body.appendChild(canvas);
    }

    var ctx = canvas.getContext("2d");
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    if (!canvas.dataset.resizeBound) {
      window.addEventListener("resize", resize);
      canvas.dataset.resizeBound = "1";
    }

    var key = urls.join("|") + "::" + state.particleDensity;
    if (key !== state.imagesKey) {
      state.imagesKey = key;
      state.loadedImages = [];
      urls.forEach(function (src) {
        var img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = function () {
          state.loadedImages.push(img);
        };
        img.src = src;
      });
    }

    var targetCount = Math.max(
      10,
      Math.min(
        window.innerWidth < 640
          ? Math.round(state.particleDensity * 0.65)
          : Math.round(state.particleDensity),
        70
      )
    );

    if (state.particles.length !== targetCount) {
      state.particles = [];
      for (var i = 0; i < targetCount; i++) {
        state.particles.push(
          createParticle(window.innerWidth, window.innerHeight, true)
        );
      }
    }

    if (state.rafId) return;

    function tick() {
      if (document.hidden) {
        state.rafId = requestAnimationFrame(tick);
        return;
      }

      var w = window.innerWidth;
      var h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      var imgs = state.loadedImages;
      for (var i = 0; i < state.particles.length; i++) {
        var p = state.particles[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.driftX + Math.sin(p.swayPhase) * 0.35;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.y > h + p.size) {
          state.particles[i] = createParticle(w, h, false);
          p = state.particles[i];
        } else if (p.x < -p.size) {
          p.x = w + p.size;
        } else if (p.x > w + p.size) {
          p.x = -p.size;
        }

        if (imgs.length > 0) {
          var img = imgs[p.imgIndex % imgs.length];
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }

      state.rafId = requestAnimationFrame(tick);
    }

    state.rafId = requestAnimationFrame(tick);
  }

  function applySnowAndParticles() {
    var hasCustom =
      Array.isArray(state.particleUrls) && state.particleUrls.length > 0;

    if (state.snowEnabled === false) {
      document.body.classList.add("aabha-hide-default-snow");
      stopParticles();
      return;
    }

    if (hasCustom) {
      // Hide built-in snowflakes so only custom PNGs fall
      document.body.classList.add("aabha-hide-default-snow");
      startCustomParticles(state.particleUrls);
    } else {
      // Show built-in frosted snowflakes from botanical-decor.js
      document.body.classList.remove("aabha-hide-default-snow");
      stopParticles();
    }
  }

  function applyAll(data) {
    if (typeof data.snowEnabled === "boolean") {
      state.snowEnabled = data.snowEnabled;
    }
    if (typeof data.botanicalDecorEnabled === "boolean") {
      state.botanicalDecorEnabled = data.botanicalDecorEnabled;
    }
    if (typeof data.announcementBarEnabled === "boolean") {
      state.announcementBarEnabled = data.announcementBarEnabled;
    }
    if (typeof data.announcementBarText === "string") {
      state.announcementBarText = data.announcementBarText.trim();
    }
    if (typeof data.whatsappGreeting === "string") {
      state.whatsappGreeting = data.whatsappGreeting.trim();
    }
    if (Array.isArray(data.snowParticleImages)) {
      state.particleUrls = data.snowParticleImages.filter(function (u) {
        return typeof u === "string" && u.trim() !== "";
      });
    }
    if (typeof data.snowParticleDensity === "number" && !isNaN(data.snowParticleDensity)) {
      state.particleDensity = data.snowParticleDensity;
    }

    applyAnnouncementBar();
    applyBotanicalToggle();
    applySnowAndParticles();
  }

  function fetchSettings() {
    fetch(FIRESTORE_SETTINGS_URL, { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (doc) {
        if (!doc) return;
        applyAll(parseSettingsDoc(doc));
      })
      .catch(function () {
        // Silent fallback so website keeps working even if offline.
      });
  }

  function init() {
    ensureStyles();
    fetchSettings();
    // Refresh every 20 seconds so admin toggles reflect quickly without page reload
    setInterval(fetchSettings, 20000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
