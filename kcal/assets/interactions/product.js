(() => {
  const main = document.querySelector("#MainContent");
  if (!main) return;

  const gallery = main.querySelector(".swiper-product");
  if (gallery) {
    const thumbnailStrip = main.querySelector('[id^="x-product-thumbnail-"]');
    const thumbnails = [...thumbnailStrip.querySelectorAll(".x-thumbnail")];

    // The U.S. page uses six looping slides and a separately scrollable thumbnail strip.
    const slider = new Splide(gallery, {
      type: "loop",
      perPage: 1,
      perMove: 1,
      gap: 20,
      pagination: false,
      keyboard: "focused",
      label: "Product images",
    });

    const selectThumbnail = () => {
      thumbnails.forEach((item, index) => {
        const selected = index === slider.index;
        item.classList.toggle("opacity-30", !selected);
        item.querySelector("button").setAttribute("aria-current", String(selected));
      });
      const current = thumbnails[slider.index];
      if (current) thumbnailStrip.scrollLeft = (slider.index - 2) * current.offsetWidth;
    };

    thumbnails.forEach((item, index) => {
      const caption = item.querySelector("img").alt;
      item.querySelector("button").setAttribute("aria-label", `Show image ${index + 1}: ${caption}`);
      item.addEventListener("click", () => slider.go(index));
    });

    // The original image area accepts drag gestures. A tap does not open a modal.
    gallery.querySelectorAll(".media-slide > button").forEach((button) => {
      const frame = document.createElement("div");
      frame.className = button.className;
      frame.append(...button.childNodes);
      button.replaceWith(frame);
    });
    slider.on("mounted move", selectThumbnail);
    slider.mount();
    // Images or fonts can change the gallery width while the page is first rendering.
    window.addEventListener("load", () => slider.refresh(), { once: true });

    // A mouse can drag the thumbnail strip at widths where six thumbnails overflow it.
    let drag;
    let skipClick = false;
    thumbnailStrip.addEventListener("pointerdown", (event) => {
      skipClick = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { x: event.clientX, scroll: thumbnailStrip.scrollLeft };
    });
    thumbnailStrip.addEventListener("pointermove", (event) => {
      if (!drag) return;
      const distance = event.clientX - drag.x;
      if (Math.abs(distance) < 4 && !skipClick) return;
      skipClick = true;
      thumbnailStrip.setPointerCapture(event.pointerId);
      thumbnailStrip.classList.add("pulling-thumbnails");
      thumbnailStrip.scrollLeft = drag.scroll - distance * 2;
    });
    const endDrag = () => {
      drag = undefined;
      thumbnailStrip.classList.remove("pulling-thumbnails");
    };
    thumbnailStrip.addEventListener("pointerup", endDrag);
    thumbnailStrip.addEventListener("pointercancel", endDrag);
    thumbnailStrip.addEventListener("pointerleave", endDrag);
    thumbnailStrip.addEventListener("click", (event) => {
      if (skipClick) {
        event.stopImmediatePropagation();
        skipClick = false;
      }
    }, true);
  }

  const revealLoadedImage = (image) => {
    if (!image.matches("img") || !image.naturalWidth) return;
    image.closest(".skeleton-image")?.classList.remove("animate-Xpulse", "skeleton-image");
    if (image.matches(".animate_transition_slide__image:not(.image-detail)")) {
      image.classList.add("active");
    }
  };
  main.addEventListener("load", (event) => revealLoadedImage(event.target), true);
  main.querySelectorAll("img").forEach(revealLoadedImage);
  const enterGallery = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("active");
      enterGallery.unobserve(target);
    });
  });
  gallery?.querySelectorAll(".image-detail").forEach((image) => enterGallery.observe(image));

  main.querySelectorAll("#product-accordion .accordion-header").forEach((header, index) => {
    const panel = header.nextElementSibling;
    const icon = header.querySelector(".accordion-icon");
    panel.id ||= `meal-detail-${index + 1}`;
    header.setAttribute("role", "button");
    header.tabIndex = 0;
    header.setAttribute("aria-controls", panel.id);
    header.setAttribute("aria-expanded", "false");
    icon.removeAttribute("tabindex");
    icon.removeAttribute("role");
    icon.removeAttribute("aria-label");
    icon.setAttribute("aria-hidden", "true");
    header.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      header.setAttribute("aria-expanded", String(open));
      icon.textContent = open ? "-" : "+";
    });
    header.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        header.click();
      }
    });
  });

  main.querySelectorAll(".faq-accordion__question").forEach((question) => {
    const panel = question.nextElementSibling;
    question.addEventListener("click", () => {
      const open = question.getAttribute("aria-expanded") !== "true";
      question.setAttribute("aria-expanded", String(open));
      panel.style.display = open ? "block" : "none";
      question.querySelector(".faq-accordion__icon").textContent = open ? "−" : "+";
    });
  });

  const ticker = main.querySelector(".pdp__news-ticker");
  if (ticker) {
    const startTicker = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      ticker.querySelectorAll(".el_animate").forEach((track) => track.classList.add("animate-scroll-banner"));
      startTicker.disconnect();
    }, { rootMargin: "200px" });
    startTicker.observe(ticker);
  }
})();
