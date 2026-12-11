/**
 * Lorem Relay — permanent capability bus for the local demo site.
 * Pages call by capability name; config maps that name to local / http / model.
 */
(() => {
  const handlers = new Map();

  const getConfig = () =>
    window.LOREM_RELAY_CONFIG || { defaults: {}, capabilities: {} };

  const withTimeout = (promise, ms) => {
    if (!ms || ms <= 0) return promise;
    return new Promise((resolve, reject) => {
      const id = setTimeout(() => reject(new Error(`Relay timeout after ${ms}ms`)), ms);
      promise.then(
        (v) => {
          clearTimeout(id);
          resolve(v);
        },
        (e) => {
          clearTimeout(id);
          reject(e);
        }
      );
    });
  };

  const invokeLocal = async (entry, payload, signal) => {
    const name = entry.handler;
    const fn = handlers.get(name);
    if (typeof fn !== "function") {
      throw new Error(`Relay local handler not registered: ${name}`);
    }
    return fn(payload || {}, { signal, entry });
  };

  const invokeHttp = async (entry, payload, signal) => {
    let url = entry.url || "";
    if (!url) throw new Error("Relay http capability missing url");

    // Simple :id replacement from payload
    url = url.replace(/:([A-Za-z0-9_]+)/g, (_, key) =>
      encodeURIComponent(String((payload && payload[key]) ?? ""))
    );

    const method = (entry.method || "GET").toUpperCase();
    const headers = Object.assign(
      { Accept: "application/json" },
      entry.headers || {}
    );

    const init = { method, headers, signal };
    if (method !== "GET" && method !== "HEAD") {
      headers["Content-Type"] = headers["Content-Type"] || "application/json";
      init.body = JSON.stringify(payload || {});
    }

    const res = await fetch(url, init);
    const text = await res.text();
    let data = text;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      /* keep text */
    }
    if (!res.ok) {
      const err = new Error(`Relay http ${res.status} for ${entry.url}`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  };

  const invokeModel = async (entry, payload, signal) => {
    const config = getConfig();
    const endpoint = entry.endpoint || config.defaults.modelEndpoint;
    if (!endpoint) throw new Error("Relay model capability missing endpoint");

    const body = {
      model: entry.model || "unspecified",
      input: payload || {},
      capability: entry._name,
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: Object.assign(
        { Accept: "application/json", "Content-Type": "application/json" },
        entry.headers || {}
      ),
      body: JSON.stringify(body),
      signal,
    });

    const text = await res.text();
    let data = text;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      /* keep text */
    }
    if (!res.ok) {
      const err = new Error(`Relay model ${res.status} via ${endpoint}`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  };

  const invoke = async (capability, payload = {}, options = {}) => {
    const config = getConfig();
    const entry = config.capabilities && config.capabilities[capability];
    if (!entry) {
      throw new Error(`Unknown relay capability: ${capability}`);
    }

    const meta = Object.assign({}, entry, { _name: capability });
    const timeoutMs = options.timeoutMs ?? config.defaults.timeoutMs ?? 8000;
    const controller = new AbortController();
    if (options.signal) {
      options.signal.addEventListener("abort", () => controller.abort(), { once: true });
    }

    const run = async () => {
      switch (meta.type) {
        case "local":
          return invokeLocal(meta, payload, controller.signal);
        case "http":
          return invokeHttp(meta, payload, controller.signal);
        case "model":
          return invokeModel(meta, payload, controller.signal);
        default:
          throw new Error(`Unsupported relay type: ${meta.type}`);
      }
    };

    const started = performance.now();
    try {
      const result = await withTimeout(run(), timeoutMs);
      return {
        ok: true,
        capability,
        type: meta.type,
        result,
        ms: Math.round(performance.now() - started),
      };
    } catch (error) {
      return {
        ok: false,
        capability,
        type: meta.type,
        error: error && error.message ? error.message : String(error),
        ms: Math.round(performance.now() - started),
      };
    }
  };

  const register = (handlerName, fn) => {
    if (typeof handlerName !== "string" || !handlerName) {
      throw new Error("Relay register requires a handler name");
    }
    if (typeof fn !== "function") {
      throw new Error("Relay register requires a function");
    }
    handlers.set(handlerName, fn);
    return window.LoremRelay;
  };

  const list = () => {
    const caps = getConfig().capabilities || {};
    return Object.keys(caps).map((name) => ({
      name,
      type: caps[name].type,
      description: caps[name].description || "",
      registered:
        caps[name].type !== "local" || handlers.has(caps[name].handler),
    }));
  };

  const has = (capability) =>
    Boolean(getConfig().capabilities && getConfig().capabilities[capability]);

  // Built-in local handlers — swap capability type in config to http/model later
  register("localeResolve", (payload) => {
    const regions = [
      {
        id: "hr",
        label: "You’re viewing the Croatia site.",
        action: "Choose another region",
      },
      {
        id: "eu",
        label: "You’re viewing the European Union site.",
        action: "Choose another region",
      },
      {
        id: "uk",
        label: "You’re viewing the United Kingdom site.",
        action: "Choose another region",
      },
    ];
    const index = Number(payload.index || 0) % regions.length;
    return regions[index];
  });

  register("localeMenu", (payload) => {
    const locale = payload.locale || "hr";
    const section = payload.section || "home";
    const menus = {
      hr: {
        discover: [
          { href: "./index.html#life", title: "The floor", blurb: "Shared living, kitchen, then private rooms." },
          { href: "./index.html#stories", title: "Student days", blurb: "Tram to class, house by evening." },
          { href: "./product.html#accounts", title: "Room layout", blurb: "Six private rooms on about 150 m²." },
          { href: "./product.html#plans", title: "Stay options", blurb: "Term, semester, exchange." },
        ],
        solutions: [
          { href: "./help.html#direct", title: "Student interest", blurb: "Join the list for the first house." },
          { href: "./help.html#direct", title: "Universities", blurb: "MOUs and Erasmus fill channels." },
          { href: "./help.html#direct", title: "Investors", blurb: "Equity for purchase and adaptation." },
          { href: "./help.html#faq", title: "FAQs", blurb: "Zagreb-first student housing answers." },
        ],
        personal: [
          { href: "#accounts", title: "Private rooms", blurb: "Bed, desk, wardrobe, lock, daylight." },
          { href: "#spend", title: "Shared kitchen", blurb: "One kitchen and living room per floor." },
          { href: "#invest", title: "The team", blurb: "Capital, legal, delivery, operations." },
          { href: "#plans", title: "Stay options", blurb: "Term through partner fill." },
        ],
        business: [
          { href: "#safety", title: "Zagreb first", blurb: "Tram-served city near universities." },
          { href: "#safety", title: "Buy and adapt", blurb: "Prefer existing buildings over ground-up." },
          { href: "#plans", title: "Partner fill", blurb: "University and Erasmus channels." },
          { href: "./help.html", title: "Contact", blurb: "Ask about rooms or the raise." },
        ],
      },
      eu: {
        discover: [
          { href: "./index.html#life", title: "The floor", blurb: "Residential student life across the EU pitch." },
          { href: "./index.html#stories", title: "Student days", blurb: "Campus rhythm in Zagreb." },
          { href: "./product.html#accounts", title: "Room layout", blurb: "18 rooms / 450 m² GFA model." },
          { href: "./product.html#plans", title: "Stay options", blurb: "Exchange-friendly terms." },
        ],
        solutions: [
          { href: "./help.html#direct", title: "Erasmus partners", blurb: "Term-length clarity for exchange." },
          { href: "./help.html#direct", title: "Institutions", blurb: "Block allocation via MOU." },
          { href: "./help.html#direct", title: "Capital", blurb: "€1M raise for first house." },
          { href: "./help.html#faq", title: "FAQs", blurb: "Student months, not short-stay." },
        ],
        personal: [
          { href: "#accounts", title: "Private rooms", blurb: "Your door on a shared floor." },
          { href: "#spend", title: "Shared spaces", blurb: "Kitchen and living first." },
          { href: "#invest", title: "Chain plan", blurb: "Prove Zagreb, then branch." },
          { href: "#plans", title: "Stay options", blurb: "Compare term packages." },
        ],
        business: [
          { href: "#safety", title: "Locations", blurb: "Central Zagreb and Novi Zagreb." },
          { href: "#safety", title: "Adaptation", blurb: "Purchase path under €1M ask." },
          { href: "#plans", title: "Partner fill", blurb: "Universities first." },
          { href: "./help.html", title: "Support", blurb: "English-ready onboarding." },
        ],
      },
      uk: {
        discover: [
          { href: "./index.html#life", title: "The floor", blurb: "Shared living comes first." },
          { href: "./index.html#stories", title: "Student days", blurb: "City access and house life." },
          { href: "./product.html#accounts", title: "Room layout", blurb: "Six rooms, two baths, kitchen, living." },
          { href: "./product.html#plans", title: "Stay options", blurb: "Academic year framing." },
        ],
        solutions: [
          { href: "./help.html#direct", title: "Interest list", blurb: "Founding cohort signup." },
          { href: "./help.html#direct", title: "Universities", blurb: "ZSEM first, then others." },
          { href: "./help.html#direct", title: "Investors", blurb: "Project pack on request." },
          { href: "./help.html#faq", title: "FAQs", blurb: "What TELORA is building." },
        ],
        personal: [
          { href: "#accounts", title: "Private rooms", blurb: "A parent should see the bed." },
          { href: "#spend", title: "Floor kitchen", blurb: "Cook after class together." },
          { href: "#invest", title: "Team seats", blurb: "Small founding team." },
          { href: "#plans", title: "Stay options", blurb: "Term to partner fill." },
        ],
        business: [
          { href: "#safety", title: "Zagreb first", blurb: "Prove one adapted house." },
          { href: "#safety", title: "Buy and adapt", blurb: "Avoid ground-up overruns." },
          { href: "#plans", title: "Partner fill", blurb: "Institutional channels." },
          { href: "./help.html", title: "Contact", blurb: "Talk to founders." },
        ],
      },
    };

    const pack = menus[locale] || menus.hr;
    const highlight =
      section === "plans" || section === "connectivity"
        ? "personal"
        : section === "grow" || section === "steps" || section === "templates"
          ? "solutions"
          : section === "safety" || section === "business"
            ? "business"
            : null;

    return { locale, section, menus: pack, highlight };
  });

  register("heroCopy", (payload) => {
    const slides = [
      {
        title: "A floor made for student life",
        copy: "Private rooms, shared kitchen, shared living — a house that feels like home between lectures, not a dorm brochure.",
      },
      {
        title: "Study nights at the house table",
        copy: "The shared table becomes a study hall. Laptops out, headphones on, housemates nearby without a dorm corridor.",
      },
      {
        title: "Cook, meet, then close your door",
        copy: "One kitchen and living room per floor. Six private rooms with locks — residential student life in Zagreb.",
      },
    ];
    const index = Number(payload.index || 0) % slides.length;
    return Object.assign({ index, total: slides.length }, slides[index]);
  });

  register("planResolve", (payload) => {
    const plans = {
      standard: {
        id: "standard",
        name: "Term",
        price: "Academic year",
        perks: ["Private room", "Shared kitchen + living", "Student-month base"],
        cta: "Continue with Term",
        hint: "local",
      },
      plus: {
        id: "plus",
        name: "Semester",
        price: "One semester",
        perks: ["Private room", "Floor access", "Flexible move-in"],
        cta: "Continue with Semester",
        hint: "local",
      },
      premium: {
        id: "premium",
        name: "Exchange",
        price: "Erasmus term",
        perks: ["Furnished room", "Onboarding help", "University channel"],
        cta: "Continue with Exchange",
        hint: "regional",
      },
      metal: {
        id: "metal",
        name: "Early bird",
        price: "Pre-opening",
        perks: ["Interest list", "First-floor priority", "Founding cohort"],
        cta: "Continue with Early bird",
        hint: "regional",
      },
      ultra: {
        id: "ultra",
        name: "Partner fill",
        price: "University MOU",
        perks: ["Block allocation", "Named institution", "Ops coordination"],
        cta: "Continue with Partner fill",
        hint: "global",
      },
    };
    const id = String(payload.id || "standard").toLowerCase();
    return plans[id] || plans.standard;
  });

  register("solutionResolve", (payload) => {
    const map = {
      services: {
        id: "services",
        title: "Join as a student",
        body: "Private room interest for the first Zagreb house — academic year and semester stays.",
        cta: "Join the interest list",
      },
      sell: {
        id: "sell",
        title: "Partner as a university",
        body: "MOUs and block fill for Zagreb institutions and Erasmus placement.",
        cta: "Talk about fill",
      },
      create: {
        id: "create",
        title: "Invest or contribute property",
        body: "Equity for purchase and adaptation, or a property partner with an underused building.",
        cta: "Request the pack",
      },
    };
    return map[payload.id] || map.services;
  });

  register("faqAnswer", (payload) => {
    const answers = {
      create:
        "TELORA is Zagreb-first student housing: private rooms on shared floors. Prove one adapted house, then expand.",
      code: "Working floor: six private rooms, two baths, one kitchen, one living on about 150 m² — eighteen rooms across three floors.",
      edit: "Search geography: tram-served Zagreb near universities, including Novi Zagreb. Exact address open until a building is locked.",
      support:
        "Base case is eleven student months for the academic year. Short-stay is not part of the pitch or base NOI.",
    };
    return {
      id: payload.id,
      answer: answers[payload.id] || answers.create,
    };
  });

  register("formValidate", (payload) => {
    const errors = {};
    const fields = payload.fields || {};
    const step = Number(payload.step || 1);

    if (step === 1 || payload.requireName) {
      if (!String(fields.name || "").trim()) errors.name = "Name is required.";
    }
    if (step === 1 || payload.requireEmail) {
      const email = String(fields.email || "").trim();
      if (!email) errors.email = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Enter a valid email.";
      }
    }
    if (step === 2 || payload.requireTopic) {
      if (!String(fields.topic || "").trim()) errors.topic = "Pick a topic.";
    }
    if (step === 2 || payload.requireMessage) {
      const message = String(fields.message || "").trim();
      if (message.length < 12) {
        errors.message = "Message needs at least 12 characters.";
      }
    }
    return { valid: Object.keys(errors).length === 0, errors, step };
  });

  register("formSubmit", async (payload) => {
    await new Promise((r) => setTimeout(r, 400));
    return {
      reference: `TL-${String(Date.now()).slice(-6)}`,
      name: (payload.fields && payload.fields.name) || "friend",
      topic: (payload.fields && payload.fields.topic) || "general",
    };
  });

  window.LoremRelay = {
    invoke,
    call: invoke,
    register,
    list,
    has,
  };
})();
