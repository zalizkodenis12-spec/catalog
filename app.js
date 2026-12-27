(function () {
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

  function resolveLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get("lang") || "").toLowerCase();
    if (urlLang === "en" || urlLang === "uk") {
      try {
        localStorage.setItem("dws_catalog_lang", urlLang);
      } catch (e) {}
      return urlLang;
    }
    try {
      const saved = (localStorage.getItem("dws_catalog_lang") || "").toLowerCase();
      if (saved === "en" || saved === "uk") return saved;
    } catch (e) {}
    return "uk";
  }

  const LANG = resolveLanguage();
  const IS_EN = LANG === "en";

  const UI_TEXT = IS_EN
    ? {
        pageTitle: "NFC Cards Catalog",
        back: "Back",
        tierLabel: "Select card quantity:",
        descriptionHeading: "Description",
        specsHeading: "Specifications",
        inStock: "In stock",
        outOfStock: "Out of stock",
        photoWord: "Photo",
        tierHint: (label) => `(quantity ${label})`,
        formatCardPrice: (tier) => `$${formatUsd(tier.price_usd)} / pc`,
        formatTierPrice: (tier) => `$${formatUsd(tier.price_usd)}/pc`,
        tierRange: (tier) => tier.label_en || tier.label
      }
    : {
        pageTitle: "Каталог NFC карток",
        back: "Назад",
        tierLabel: "Оберіть тираж карток:",
        descriptionHeading: "Опис",
        specsHeading: "Характеристики",
        inStock: "Є в наявності",
        outOfStock: "Немає в наявності",
        photoWord: "Фото",
        tierHint: (label) => `(тираж ${label})`,
        formatCardPrice: (tier) => `${tier.price} грн / шт`,
        formatTierPrice: (tier) => `${tier.price} грн/шт`,
        tierRange: (tier) => tier.label
      };

  function formatUsd(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return "0";
    return Number.isInteger(num) ? String(num) : num.toFixed(2);
  }

  document.documentElement.lang = IS_EN ? "en" : "uk";
  document.title = UI_TEXT.pageTitle;
  const backBtnLabel = document.getElementById("back-btn-label");
  const tierSelectorLabel = document.getElementById("tier-selector-label");
  const descHeading = document.getElementById("desc-heading");
  const specsHeading = document.getElementById("specs-heading");
  if (backBtnLabel) backBtnLabel.textContent = UI_TEXT.back;
  if (tierSelectorLabel) tierSelectorLabel.textContent = UI_TEXT.tierLabel;
  if (descHeading) descHeading.textContent = UI_TEXT.descriptionHeading;
  if (specsHeading) specsHeading.textContent = UI_TEXT.specsHeading;

  if (tg) {
    tg.ready();
    tg.expand();
    try {
      tg.setHeaderColor("#ffffff");
      tg.setBackgroundColor("#ffffff");
    } catch (e) {}
  }

  const catalogView = document.getElementById("catalog-view");
  const catalogGrid = document.getElementById("catalog-grid");
  const detailView = document.getElementById("detail-view");
  const backBtn = document.getElementById("back-btn");

  const detailGallery = document.getElementById("detail-gallery");
  const galleryCounter = document.getElementById("gallery-counter");
  const galleryDots = document.getElementById("gallery-dots");
  const prevSlideBtn = document.getElementById("prev-slide-btn");
  const nextSlideBtn = document.getElementById("next-slide-btn");

  const detailTitle = document.getElementById("detail-title");
  const detailPrice = document.getElementById("detail-price");
  const detailTierHint = document.getElementById("detail-tier-hint");
  const tierOptionsContainer = document.getElementById("tier-options");
  const detailDescription = document.getElementById("detail-description");
  const detailSpecs = document.getElementById("detail-specs");
  const detailStockBox = document.getElementById("detail-stock-box");

  // Повноекранний перегляд картинки з зумом (Lightbox)
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxTrack = document.getElementById("lightbox-track");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxZoomIn = document.getElementById("lightbox-zoom-in");
  const lightboxZoomOut = document.getElementById("lightbox-zoom-out");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let savedScrollY = 0;
  let currentImages = [];
  let currentImagesCount = 0;
  let currentSlideIndex = 0;
  let lightboxIndex = 0;

  // Стан масштабування (Pinch-to-Zoom & Pan)
  let zoomScale = 1;
  let panX = 0;
  let panY = 0;
  let pinchStartDist = 0;
  let pinchStartScale = 1;
  let dragStartX = 0;
  let dragStartY = 0;
  let startPanX = 0;
  let startPanY = 0;
  let isPanning = false;
  let lastTapTime = 0;

  function getTiersForProduct(product) {
    return PRICING_TIERS[product.pricingType] || PRICING_TIERS.square_round;
  }

  // Відображення сітки карток у каталозі
  function renderCatalog() {
    catalogGrid.innerHTML = "";

    PRODUCTS.forEach((product) => {
      const tiers = getTiersForProduct(product);
      const firstTier = tiers[0];
      const firstImage = product.images && product.images.length > 0 ? product.images[0] : "";
      const title = IS_EN && product.name_en ? product.name_en : product.name;

      const card = document.createElement("article");
      card.className = "product-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      card.innerHTML = `
        <div class="product-card-image-wrap">
          <img class="product-card-image" src="${firstImage}" alt="${title}" loading="lazy" />
        </div>
        <h3 class="product-card-title">${title}</h3>
        <div class="product-card-price">${UI_TEXT.formatCardPrice(firstTier)}</div>
      `;

      card.addEventListener("click", () => {
        openProductDetail(product);
      });

      catalogGrid.appendChild(card);
    });
  }

  // Відкриття повноекранної картки товару
  function openProductDetail(product) {
    savedScrollY = window.scrollY || document.documentElement.scrollTop;

    if (tg && tg.HapticFeedback) {
      try {
        tg.HapticFeedback.impactOccurred("light");
      } catch (e) {}
    }

    // 1. Фотогалерея
    const images = product.images && product.images.length > 0 ? product.images : [];
    currentImages = images;
    currentImagesCount = images.length;
    currentSlideIndex = 0;

    detailGallery.innerHTML = "";
    galleryDots.innerHTML = "";

    const productTitle = IS_EN && product.name_en ? product.name_en : product.name;

    images.forEach((imgSrc, idx) => {
      const slide = document.createElement("div");
      slide.className = "gallery-slide";
      slide.innerHTML = `<img src="${imgSrc}" alt="${productTitle} — ${UI_TEXT.photoWord} ${idx + 1}" />`;
      slide.addEventListener("click", () => openLightbox(idx));
      detailGallery.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `${UI_TEXT.photoWord} ${idx + 1}`);
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        scrollToSlide(idx);
      });
      galleryDots.appendChild(dot);
    });

    const showNavControls = images.length > 1;
    prevSlideBtn.style.display = showNavControls ? "flex" : "none";
    nextSlideBtn.style.display = showNavControls ? "flex" : "none";
    galleryDots.style.display = showNavControls ? "flex" : "none";
    updateGalleryIndicators(0);

    // 2. Назва
    detailTitle.textContent = productTitle;

    // 3. Ціна та вибір тиражу
    const tiers = getTiersForProduct(product);
    tierOptionsContainer.innerHTML = "";

    function selectTier(tierIndex, withHaptic) {
      const selected = tiers[tierIndex];
      detailPrice.textContent = UI_TEXT.formatCardPrice(selected);
      detailTierHint.textContent = UI_TEXT.tierHint(UI_TEXT.tierRange(selected));

      const buttons = tierOptionsContainer.querySelectorAll(".tier-btn");
      buttons.forEach((btn, idx) => {
        btn.classList.toggle("active", idx === tierIndex);
      });

      if (withHaptic && tg && tg.HapticFeedback) {
        try {
          tg.HapticFeedback.selectionChanged();
        } catch (e) {}
      }
    }

    tiers.forEach((tier, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tier-btn" + (idx === 0 ? " active" : "");
      btn.innerHTML = `
        <span class="tier-btn-range">${UI_TEXT.tierRange(tier)}</span>
        <span class="tier-btn-price">${UI_TEXT.formatTierPrice(tier)}</span>
      `;
      btn.addEventListener("click", () => selectTier(idx, true));
      tierOptionsContainer.appendChild(btn);
    });

    selectTier(0, false);

    // 4. Опис
    detailDescription.textContent = IS_EN && product.description_en ? product.description_en : product.description;

    // 5. Рівно 5 характеристик
    detailSpecs.innerHTML = "";
    const specsSource = IS_EN && Array.isArray(product.specs_en) ? product.specs_en : (product.specs || []);
    const fiveSpecs = specsSource.slice(0, 5);
    fiveSpecs.forEach((spec) => {
      const li = document.createElement("li");
      li.className = "spec-item";
      li.innerHTML = `
        <span class="spec-label">${spec.label}</span>
        <span class="spec-value">${spec.value}</span>
      `;
      detailSpecs.appendChild(li);
    });

    // 6. Статус наявності в самому низу під характеристиками
    const customStock = IS_EN ? (product.stockText_en || product.stockText) : product.stockText;
    if (customStock) {
      detailStockBox.textContent = customStock;
      detailStockBox.classList.toggle("out-of-stock", product.inStock === false);
    } else {
      const isInStock = product.inStock !== false;
      detailStockBox.textContent = isInStock ? UI_TEXT.inStock : UI_TEXT.outOfStock;
      detailStockBox.classList.toggle("out-of-stock", !isInStock);
    }

    // Перемикаємо видимість екранів
    catalogView.classList.add("hidden");
    detailView.classList.remove("hidden");
    detailView.setAttribute("aria-hidden", "false");
    window.scrollTo(0, 0);
    detailGallery.scrollLeft = 0;

    if (tg && tg.BackButton) {
      try {
        tg.BackButton.show();
      } catch (e) {}
    }

    if (window.history && window.history.pushState) {
      window.history.pushState({ view: "detail", id: product.id }, "");
    }
  }

  // Отримання поточної активної картинки в Lightbox
  function getActiveLightboxImage() {
    const slides = lightboxTrack.querySelectorAll(".lightbox-slide img");
    return slides[lightboxIndex] || null;
  }

  function applyZoomTransform() {
    const img = getActiveLightboxImage();
    if (!img) return;
    if (zoomScale <= 1.02) {
      zoomScale = 1;
      panX = 0;
      panY = 0;
      lightboxTrack.classList.remove("zoomed");
    } else {
      lightboxTrack.classList.add("zoomed");
    }
    img.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoomScale})`;
  }

  function resetZoom() {
    zoomScale = 1;
    panX = 0;
    panY = 0;
    lightboxTrack.classList.remove("zoomed");
    const imgs = lightboxTrack.querySelectorAll(".lightbox-slide img");
    imgs.forEach((img) => {
      img.style.transform = "translate3d(0px, 0px, 0) scale(1)";
    });
  }

  function setZoomLevel(newScale) {
    zoomScale = Math.max(1, Math.min(4, newScale));
    if (zoomScale === 1) {
      panX = 0;
      panY = 0;
    }
    applyZoomTransform();
  }

  // Повноекранне відкриття фото (Lightbox)
  function openLightbox(startIndex) {
    if (!currentImages.length) return;
    lightboxTrack.innerHTML = "";
    resetZoom();

    currentImages.forEach((imgSrc, idx) => {
      const slide = document.createElement("div");
      slide.className = "lightbox-slide";
      slide.innerHTML = `<img src="${imgSrc}" alt="Фото ${idx + 1}" />`;
      slide.addEventListener("click", (e) => {
        if (e.target === slide && zoomScale === 1) closeLightbox();
      });
      lightboxTrack.appendChild(slide);
    });

    const showNav = currentImages.length > 1;
    lightboxPrev.style.display = showNav ? "flex" : "none";
    lightboxNext.style.display = showNav ? "flex" : "none";

    lightboxModal.classList.remove("hidden");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      const w = lightboxTrack.clientWidth;
      lightboxTrack.scrollTo({ left: startIndex * w, behavior: "instant" });
      updateLightboxCounter(startIndex);
    });
  }

  function closeLightbox() {
    if (lightboxModal.classList.contains("hidden")) return;
    resetZoom();
    lightboxModal.classList.add("hidden");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    scrollToSlide(lightboxIndex);
  }

  function updateLightboxCounter(idx) {
    if (idx !== lightboxIndex) {
      resetZoom();
    }
    lightboxIndex = idx;
    lightboxCounter.textContent = `${idx + 1} / ${Math.max(1, currentImages.length)}`;
  }

  function scrollToLightboxSlide(idx) {
    if (!currentImages.length) return;
    resetZoom();
    const clamped = Math.max(0, Math.min(idx, currentImages.length - 1));
    const w = lightboxTrack.clientWidth;
    lightboxTrack.scrollTo({ left: clamped * w, behavior: "smooth" });
  }

  lightboxTrack.addEventListener("scroll", () => {
    if (zoomScale > 1) return;
    const w = lightboxTrack.clientWidth;
    if (!w) return;
    const idx = Math.round(lightboxTrack.scrollLeft / w);
    if (idx !== lightboxIndex && idx >= 0 && idx < currentImages.length) {
      updateLightboxCounter(idx);
    }
  });

  // Підтримка Pinch-to-Zoom двома пальцями, переміщення та подвійного тапу
  function getTouchDist(t1, t2) {
    const dx = t1.clientX - t2.clientX;
    const dy = t1.clientY - t2.clientY;
    return Math.hypot(dx, dy);
  }

  lightboxTrack.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        isPanning = false;
        pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        pinchStartScale = zoomScale;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          // Подвійний тап — наближення / віддалення
          e.preventDefault();
          setZoomLevel(zoomScale > 1 ? 1 : 2.5);
          lastTapTime = 0;
          return;
        }
        lastTapTime = now;

        if (zoomScale > 1) {
          isPanning = true;
          dragStartX = e.touches[0].clientX;
          dragStartY = e.touches[0].clientY;
          startPanX = panX;
          startPanY = panY;
        }
      }
    },
    { passive: false }
  );

  lightboxTrack.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        const ratio = dist / pinchStartDist;
        setZoomLevel(pinchStartScale * ratio);
      } else if (e.touches.length === 1 && isPanning && zoomScale > 1) {
        e.preventDefault();
        panX = startPanX + (e.touches[0].clientX - dragStartX);
        panY = startPanY + (e.touches[0].clientY - dragStartY);
        applyZoomTransform();
      }
    },
    { passive: false }
  );

  lightboxTrack.addEventListener("touchend", (e) => {
    if (e.touches.length < 2) {
      pinchStartDist = 0;
    }
    if (e.touches.length === 0) {
      isPanning = false;
    }
  });

  // Колесо мишки та кнопки + / - для зуму
  lightboxTrack.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.35 : -0.35;
      setZoomLevel(zoomScale + delta);
    },
    { passive: false }
  );

  lightboxZoomIn.addEventListener("click", () => setZoomLevel(zoomScale + 0.6));
  lightboxZoomOut.addEventListener("click", () => setZoomLevel(zoomScale - 0.6));

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => {
    const target = lightboxIndex > 0 ? lightboxIndex - 1 : currentImages.length - 1;
    scrollToLightboxSlide(target);
  });
  lightboxNext.addEventListener("click", () => {
    const target = lightboxIndex < currentImages.length - 1 ? lightboxIndex + 1 : 0;
    scrollToLightboxSlide(target);
  });

  // Повернення в каталог
  function closeProductDetail(fromPopState) {
    if (!lightboxModal.classList.contains("hidden")) {
      closeLightbox();
      return;
    }
    if (detailView.classList.contains("hidden")) return;

    detailView.classList.add("hidden");
    detailView.setAttribute("aria-hidden", "true");
    catalogView.classList.remove("hidden");

    if (tg && tg.BackButton) {
      try {
        tg.BackButton.hide();
      } catch (e) {}
    }

    window.scrollTo(0, savedScrollY);

    if (!fromPopState && window.history && window.history.state && window.history.state.view === "detail") {
      try {
        window.history.back();
      } catch (e) {}
    }
  }

  function scrollToSlide(index) {
    if (currentImagesCount <= 0) return;
    const clamped = Math.max(0, Math.min(index, currentImagesCount - 1));
    const slideWidth = detailGallery.clientWidth;
    detailGallery.scrollTo({
      left: clamped * slideWidth,
      behavior: "smooth"
    });
  }

  function updateGalleryIndicators(activeIndex) {
    currentSlideIndex = activeIndex;
    galleryCounter.textContent = `${activeIndex + 1} / ${Math.max(1, currentImagesCount)}`;

    const dots = galleryDots.querySelectorAll(".gallery-dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === activeIndex);
    });
  }

  detailGallery.addEventListener("scroll", () => {
    const slideWidth = detailGallery.clientWidth;
    if (!slideWidth) return;
    const newIndex = Math.round(detailGallery.scrollLeft / slideWidth);
    if (newIndex !== currentSlideIndex && newIndex >= 0 && newIndex < currentImagesCount) {
      updateGalleryIndicators(newIndex);
    }
  });

  prevSlideBtn.addEventListener("click", () => {
    const target = currentSlideIndex > 0 ? currentSlideIndex - 1 : currentImagesCount - 1;
    scrollToSlide(target);
  });

  nextSlideBtn.addEventListener("click", () => {
    const target = currentSlideIndex < currentImagesCount - 1 ? currentSlideIndex + 1 : 0;
    scrollToSlide(target);
  });

  backBtn.addEventListener("click", () => closeProductDetail(false));

  if (tg && tg.BackButton) {
    try {
      tg.BackButton.onClick(() => closeProductDetail(false));
    } catch (e) {}
  }

  window.addEventListener("popstate", () => {
    if (!lightboxModal.classList.contains("hidden")) {
      closeLightbox();
      return;
    }
    if (!detailView.classList.contains("hidden")) {
      closeProductDetail(true);
    }
  });

  renderCatalog();
})();
