(() => {
  const relay = window.LoremRelay;
  if (!relay) {
    console.error("LoremRelay missing — load relay.config.js and relay.js before app.js");
    return;
  }

  // Shared event bus for cross-component updates
  const bus = {
    listeners: new Map(),
    on(event, fn) {
      if (!this.listeners.has(event)) this.listeners.set(event, new Set());
      this.listeners.get(event).add(fn);
      return () => this.listeners.get(event)?.delete(fn);
    },
    emit(event, detail) {
      this.listeners.get(event)?.forEach((fn) => fn(detail));
    },
  };
  window.LoremBus = bus;

  const state = {
    localeIndex: 0,
    localeId: "hr",
    section: "home",
    planId: "standard",
    solutionId: "services",
    heroIndex: 0,
  };

  const setRelayStatus = (text) => {
    document.querySelectorAll("[data-relay-status]").forEach((el) => {
      el.textContent = text;
    });
  };

  // ---------- 4) Scroll-triggered reveals ----------
  const initReveals = () => {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((n) => n.classList.add("is-revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    nodes.forEach((n) => io.observe(n));
  };

  // ---------- 2) Context mega menus + locale ----------
  const renderMegaMenus = async () => {
    const response = await relay.invoke("locale.menu", {
      locale: state.localeId,
      section: state.section,
    });
    if (!response.ok) {
      setRelayStatus(`relay error · ${response.error}`);
      return;
    }

    const { menus, highlight } = response.result;
    document.querySelectorAll("[data-mega]").forEach((panel) => {
      const key = panel.getAttribute("data-mega");
      const items = menus[key] || [];
      panel.innerHTML = items
        .map(
          (item) =>
            `<a href="${item.href}">${item.title}<span>${item.blurb}</span></a>`
        )
        .join("");
    });

    document.querySelectorAll("[data-nav-section]").forEach((li) => {
      const key = li.getAttribute("data-nav-section");
      li.classList.toggle("is-context", Boolean(highlight) && key === highlight);
    });

    setRelayStatus(
      `relay · locale.menu · ${response.type} · ${state.localeId} · ${response.ms}ms`
    );
  };

  const applyLocale = async () => {
    // Region pack for mega menus only; site language is TeloraI18n (HR/EN).
    const lang = (window.TeloraI18n && window.TeloraI18n.lang) || "hr";
    state.localeId = lang === "en" ? "uk" : "hr";
    bus.emit("locale:change", { locale: state.localeId, index: state.localeIndex });
    await renderMegaMenus();
  };

  const closeAllMenus = () => {
    document.querySelectorAll(".nav-links > li.is-open").forEach((li) => {
      li.classList.remove("is-open");
      li.querySelector("[data-mega-trigger]")?.setAttribute("aria-expanded", "false");
    });
  };

  const initMenus = () => {
    const header = document.getElementById("site-header");
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("menu-toggle");

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 8);

      const sections = [
        ...document.querySelectorAll("main section[id]"),
      ];
      let current = "home";
      const y = window.scrollY + 120;
      sections.forEach((section) => {
        if (section.offsetTop <= y) current = section.id;
      });
      if (state.section !== current) {
        state.section = current;
        bus.emit("section:change", { section: current });
        document.querySelectorAll("[data-nav-link]").forEach((link) => {
          link.classList.toggle(
            "is-active",
            link.getAttribute("data-nav-link") === current
          );
        });
        document.querySelectorAll("[data-nav-section]").forEach((li) => {
          const key = li.getAttribute("data-nav-section");
          const match =
            key === current ||
            (key === "solutions" && ["grow", "steps", "platform"].includes(current)) ||
            (key === "discover" && ["start", "templates"].includes(current)) ||
            (key === "personal" && ["accounts", "spend", "invest", "connectivity"].includes(current)) ||
            (key === "business" && ["safety"].includes(current)) ||
            (key === "plans" && current === "plans");
          li.classList.toggle("is-section-active", match);
        });
        renderMegaMenus();
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (nav && toggle) {
      toggle.addEventListener("click", () => {
        nav.classList.toggle("is-open");
        if (!nav.classList.contains("is-open")) closeAllMenus();
      });
    }

    document.querySelectorAll("[data-mega-trigger]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const li = btn.closest("li");
        if (!li) return;
        const willOpen = !li.classList.contains("is-open");
        closeAllMenus();
        if (willOpen) {
          li.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav-links")) closeAllMenus();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeAllMenus();
    });

    // Language toggle lives in i18n.js (HR / EN).
  };

  // ---------- 1) Dynamic state — tabs + hero ----------
  const initTabs = () => {
    document.querySelectorAll("[data-tab]").forEach((tab) => {
      tab.addEventListener("click", async () => {
        const group = tab.closest(".section") || document;
        const tabs = group.querySelectorAll("[data-tab]");
        tabs.forEach((t) =>
          t.setAttribute("aria-selected", t === tab ? "true" : "false")
        );
        tabs.forEach((t) => {
          const panel = document.getElementById(t.getAttribute("aria-controls"));
          if (!panel) return;
          panel.hidden = t !== tab;
        });

        const solution = tab.getAttribute("data-solution");
        if (solution) {
          state.solutionId = solution;
          bus.emit("solution:change", { id: solution });
        }

        const region = tab.getAttribute("data-region");
        if (region) {
          bus.emit("region:change", { id: region });
        }
      });
    });
  };

  const initHero = () => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const title = hero.querySelector("[data-hero-title]");
    const copy = hero.querySelector("[data-hero-copy]");
    const indexEl = hero.querySelector("[data-hero-index]");

    const paint = async () => {
      const response = await relay.invoke("copy.hero", { index: state.heroIndex });
      if (!response.ok) return;
      if (title) title.textContent = response.result.title;
      if (copy) copy.textContent = response.result.copy;
      if (indexEl) {
        indexEl.textContent = `${response.result.index + 1} / ${response.result.total}`;
      }
      setRelayStatus(
        `relay · copy.hero · ${response.type} · ${response.result.index + 1}/${response.result.total} · ${response.ms}ms`
      );
    };

    hero.querySelector("[data-hero-prev]")?.addEventListener("click", () => {
      state.heroIndex = (state.heroIndex - 1 + 3) % 3;
      paint();
    });
    hero.querySelector("[data-hero-next]")?.addEventListener("click", () => {
      state.heroIndex = (state.heroIndex + 1) % 3;
      paint();
    });
  };

  // ---------- 5) Components talking — plans + solution CTA ----------
  const paintPlan = async (planId) => {
    const response = await relay.invoke("plan.resolve", { id: planId });
    if (!response.ok) return;
    const plan = response.result;
    state.planId = plan.id;
    const i18n = window.TeloraI18n;
    if (i18n) {
      const map = {
        standard: ["rooms.plan.term", "rooms.plan.term.price", ["rooms.plan.term.1", "rooms.plan.term.2", "rooms.plan.term.3"], "rooms.cta.continue"],
        plus: ["rooms.plan.sem", "rooms.plan.sem.price", ["rooms.plan.sem.1", "rooms.plan.sem.2", "rooms.plan.sem.3"], "rooms.cta.continue"],
        premium: ["rooms.plan.ex", "rooms.plan.ex.price", ["rooms.plan.ex.1", "rooms.plan.ex.2", "rooms.plan.ex.3"], "rooms.cta.continue"],
        metal: ["rooms.plan.early", "rooms.plan.early.price", ["rooms.plan.early.1", "rooms.plan.early.2", "rooms.plan.early.3"], "rooms.cta.continue"],
        ultra: ["rooms.plan.partner", "rooms.plan.partner.price", ["rooms.plan.partner.1", "rooms.plan.partner.2", "rooms.plan.partner.3"], "rooms.cta.continue"],
      };
      const keys = map[plan.id];
      if (keys) {
        plan.name = i18n.t(keys[0]);
        plan.price = i18n.t(keys[1]);
        plan.perks = keys[2].map((k) => i18n.t(k));
        plan.cta = i18n.t(keys[0]).startsWith("N") || i18n.lang === "hr"
          ? (i18n.lang === "hr" ? `Nastavite s ${plan.name}` : `Continue with ${plan.name}`)
          : `Continue with ${plan.name}`;
        if (i18n.lang === "hr") plan.cta = `Nastavite s ${plan.name}`;
        else plan.cta = `Continue with ${plan.name}`;
      }
    }

    document.querySelectorAll("[data-plan]").forEach((el) => {
      el.classList.toggle(
        "is-active",
        el.getAttribute("data-plan-id") === plan.id
      );
    });

    const summary = document.querySelector("[data-plan-summary]");
    if (summary) {
      summary.querySelector("[data-plan-name]") &&
        (summary.querySelector("[data-plan-name]").textContent = plan.name);
      summary.querySelector("[data-plan-price]") &&
        (summary.querySelector("[data-plan-price]").textContent = plan.price);
      const perks = summary.querySelector("[data-plan-perks]");
      if (perks) {
        perks.innerHTML = plan.perks.map((p) => `<li>${p}</li>`).join("");
      }
    }

    const ctaBtn = document.querySelector("[data-plan-cta-button]");
    if (ctaBtn) ctaBtn.textContent = plan.cta;

    // Cross-component: Ultra highlights global connectivity tile + tab
    document.querySelectorAll("[data-ultra-tile]").forEach((tile) => {
      tile.classList.toggle("is-linked", plan.id === "ultra");
    });
    if (plan.hint) {
      const regionTab = document.querySelector(`[data-region="${plan.hint}"]`);
      if (regionTab && plan.id === "ultra") {
        regionTab.click();
      }
    }

    setRelayStatus(
      `relay · plan.resolve · ${response.type} · ${plan.id} · ${response.ms}ms`
    );
  };

  const initPlans = () => {
    const plans = document.querySelector("[data-plans]");
    if (!plans) return;

    plans.querySelectorAll("[data-plan]").forEach((plan) => {
      plan.addEventListener("click", () => {
        const id = plan.getAttribute("data-plan-id") || "standard";
        bus.emit("plan:change", { id });
      });
    });

    bus.on("plan:change", ({ id }) => paintPlan(id));
    paintPlan(state.planId);
  };

  const initSolutionCta = () => {
    const root = document.querySelector("[data-solution-cta]");
    if (!root) return;

    const paint = async (id) => {
      const response = await relay.invoke("solution.resolve", { id });
      if (!response.ok) return;
      const data = response.result;
      root.querySelector("[data-solution-title]") &&
        (root.querySelector("[data-solution-title]").textContent = data.title);
      root.querySelector("[data-solution-body]") &&
        (root.querySelector("[data-solution-body]").textContent = data.body);
      root.querySelector("[data-solution-button]") &&
        (root.querySelector("[data-solution-button]").textContent = data.cta);
      setRelayStatus(
        `relay · solution.resolve · ${response.type} · ${data.id} · ${response.ms}ms`
      );
    };

    bus.on("solution:change", ({ id }) => paint(id));
    paint(state.solutionId);
  };

  // ---------- 3) Form validate + success ----------
  const initContactForm = () => {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;

    let step = 1;
    const fields = () => ({
      name: form.querySelector('[data-field="name"]')?.value || "",
      email: form.querySelector('[data-field="email"]')?.value || "",
      topic: form.querySelector('[data-field="topic"]')?.value || "",
      message: form.querySelector('[data-field="message"]')?.value || "",
    });

    const clearErrors = () => {
      form.querySelectorAll("[data-error-for]").forEach((el) => {
        el.hidden = true;
        el.textContent = "";
      });
      form.querySelectorAll("[data-field]").forEach((el) => {
        el.classList.remove("is-invalid");
      });
    };

    const showErrors = (errors) => {
      clearErrors();
      Object.entries(errors || {}).forEach(([key, message]) => {
        const field = form.querySelector(`[data-field="${key}"]`);
        const err = form.querySelector(`[data-error-for="${key}"]`);
        if (field) field.classList.add("is-invalid");
        if (err) {
          err.hidden = false;
          err.textContent = message;
        }
      });
    };

    const showStep = (next) => {
      step = next;
      form.querySelectorAll("[data-form-step]").forEach((panel) => {
        const n = Number(panel.getAttribute("data-form-step"));
        const active = n === step;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
      form.querySelectorAll("[data-form-progress]").forEach((dot) => {
        const n = Number(dot.getAttribute("data-form-progress"));
        dot.classList.toggle("is-active", n === step);
        dot.classList.toggle("is-done", n < step);
      });
      form.querySelector("[data-form-success]")?.setAttribute("hidden", "");
      form.classList.remove("is-success");
    };

    const validateStep = async (n) => {
      const response = await relay.invoke("form.validate", {
        step: n,
        fields: fields(),
      });
      if (!response.ok) return false;
      if (!response.result.valid) {
        showErrors(response.result.errors);
        return false;
      }
      clearErrors();
      setRelayStatus(
        `relay · form.validate · ${response.type} · step ${n} · ${response.ms}ms`
      );
      return true;
    };

    form.querySelectorAll("[data-field]").forEach((input) => {
      input.addEventListener("blur", () => validateStep(step));
      input.addEventListener("input", () => {
        const key = input.getAttribute("data-field");
        const err = form.querySelector(`[data-error-for="${key}"]`);
        input.classList.remove("is-invalid");
        if (err) {
          err.hidden = true;
          err.textContent = "";
        }
      });
    });

    form.querySelector("[data-form-next]")?.addEventListener("click", async () => {
      if (await validateStep(1)) showStep(2);
    });

    form.querySelector("[data-form-back]")?.addEventListener("click", () => {
      clearErrors();
      showStep(1);
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!(await validateStep(2))) return;

      const submitBtn = form.querySelector("[data-form-submit]");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }

      const response = await relay.invoke("form.submit", { fields: fields() });
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      }
      if (!response.ok) {
        showErrors({ message: response.error || "Submit failed." });
        return;
      }

      form.querySelectorAll("[data-form-step]").forEach((panel) => {
        panel.hidden = true;
        panel.classList.remove("is-active");
      });
      const success = form.querySelector("[data-form-success]");
      const copy = form.querySelector("[data-form-success-copy]");
      if (copy) {
        copy.textContent = `Thanks, ${response.result.name}. Reference ${response.result.reference} for ${response.result.topic}.`;
      }
      if (success) success.hidden = false;
      form.classList.add("is-success");
      setRelayStatus(
        `relay · form.submit · ${response.type} · ${response.result.reference} · ${response.ms}ms`
      );
    });

    form.querySelector("[data-form-reset]")?.addEventListener("click", () => {
      form.reset();
      clearErrors();
      showStep(1);
    });

    showStep(1);
  };

  // Carousel (existing)
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector("[data-carousel-track]");
    const prev = carousel.querySelector("[data-carousel-prev]");
    const next = carousel.querySelector("[data-carousel-next]");
    if (!track) return;
    const scrollByCard = (dir) => {
      const card = track.querySelector(".template-card");
      const amount = card ? card.getBoundingClientRect().width + 16 : 280;
      track.scrollBy({ left: dir * amount, behavior: "smooth" });
    };
    prev?.addEventListener("click", () => scrollByCard(-1));
    next?.addEventListener("click", () => scrollByCard(1));
  });

  initReveals();
  initMenus();
  initTabs();
  initHero();
  initPlans();
  initSolutionCta();
  initContactForm();
  applyLocale();
  window.addEventListener("telora:lang", () => {
    applyLocale();
    if (state.planId) bus.emit("plan:change", { id: state.planId });
  });
})();
