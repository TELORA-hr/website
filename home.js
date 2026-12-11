(() => {
  if (!document.body.classList.contains("page-home")) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const i18n = window.TeloraI18n;

  const slides = [...document.querySelectorAll("[data-hero-slide]")];
  const titleEl = document.querySelector("[data-hero-title]");
  const copyEl = document.querySelector("[data-hero-copy]");
  const indexEl = document.querySelector("[data-hero-index]");
  let heroIndex = 0;

  const heroKeys = [
    { title: "home.hero.1.title", copy: "home.hero.1.copy" },
    { title: "home.hero.2.title", copy: "home.hero.2.copy" },
    { title: "home.hero.3.title", copy: "home.hero.3.copy" },
  ];

  const paintHero = (index) => {
    if (!slides.length) return;
    heroIndex = (index + slides.length) % slides.length;
    slides.forEach((el, i) => {
      const on = i === heroIndex;
      el.classList.toggle("is-active", on);
      el.hidden = !on;
    });
    const keys = heroKeys[heroIndex];
    if (i18n && keys) {
      if (titleEl) titleEl.textContent = i18n.t(keys.title);
      if (copyEl) copyEl.textContent = i18n.t(keys.copy);
    }
    if (indexEl) indexEl.textContent = `${heroIndex + 1} / ${slides.length}`;
  };

  document.querySelector("[data-hero-prev]")?.addEventListener("click", () =>
    paintHero(heroIndex - 1)
  );
  document.querySelector("[data-hero-next]")?.addEventListener("click", () =>
    paintHero(heroIndex + 1)
  );
  paintHero(0);

  if (!reduce) {
    setInterval(() => paintHero(heroIndex + 1), 7000);
  }

  const parallax = document.querySelector("[data-parallax]");
  if (parallax && !reduce) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY, 600);
        parallax.style.transform = `translateY(${y * 0.18}px)`;
      },
      { passive: true }
    );
  }

  const story = document.querySelector("[data-scroll-story]");
  if (story) {
    const steps = [...story.querySelectorAll("[data-story-step]")];
    const images = [...story.querySelectorAll("[data-story-image]")];
    const eyebrow = story.querySelector("[data-story-eyebrow]");
    const title = story.querySelector("[data-story-title]");
    const body = story.querySelector("[data-story-body]");
    let current = -1;

    const stepText = (i) => {
      if (!i18n) return { eyebrow: "", title: "", body: "" };
      return {
        eyebrow: i18n.t(`home.story.${i}.eyebrow`),
        title: i18n.t(`home.story.${i}.title`),
        body: i18n.t(`home.story.${i}.body`),
      };
    };

    const applyStep = (i, force) => {
      if (i === current && !force) return;
      current = i;
      const step = steps[i];
      if (!step) return;
      const text = stepText(i);
      if (eyebrow) eyebrow.textContent = text.eyebrow;
      if (title) {
        title.style.opacity = "0";
        title.style.transform = "translateY(10px)";
        requestAnimationFrame(() => {
          title.textContent = text.title;
          title.style.opacity = "1";
          title.style.transform = "none";
        });
      }
      if (body) body.textContent = text.body;
      const imgIndex = Number(step.dataset.image || i);
      images.forEach((img, n) => img.classList.toggle("is-active", n === imgIndex));
    };

    const onScroll = () => {
      const stickyTop = story.offsetTop;
      const progress = window.scrollY - stickyTop;
      const stepHeight = window.innerHeight * 0.85;
      const i = Math.min(
        steps.length - 1,
        Math.max(0, Math.floor(progress / stepHeight))
      );
      applyStep(i);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    applyStep(0, true);

    window.addEventListener("telora:lang", () => {
      applyStep(Math.max(0, current), true);
      paintHero(heroIndex);
    });
  } else {
    window.addEventListener("telora:lang", () => paintHero(heroIndex));
  }

  // Chapter / mosaic reveals
  const revealEls = [...document.querySelectorAll("[data-reveal-panel]")];
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        });
      },
      { threshold: 0.18 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Slide stage controls
  const rail = document.querySelector("[data-stage-rail]");
  document.querySelector("[data-stage-prev]")?.addEventListener("click", () => {
    rail?.scrollBy({ left: -rail.clientWidth * 0.8, behavior: "smooth" });
  });
  document.querySelector("[data-stage-next]")?.addEventListener("click", () => {
    rail?.scrollBy({ left: rail.clientWidth * 0.8, behavior: "smooth" });
  });
})();
