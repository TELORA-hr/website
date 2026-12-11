/**
 * Lorem Relay config — swap assets by editing one entry.
 * Types: "local" | "http" | "model"
 */
window.LOREM_RELAY_CONFIG = {
  defaults: {
    timeoutMs: 8000,
    modelEndpoint: "/relay/model",
  },
  capabilities: {
    "locale.resolve": {
      type: "local",
      handler: "localeResolve",
      description: "Locale banner label + button text",
    },
    "locale.menu": {
      type: "local",
      handler: "localeMenu",
      description: "Mega-menu link copy for active locale",
    },
    "copy.hero": {
      type: "local",
      handler: "heroCopy",
      description: "Hero title/body variants",
    },
    "plan.resolve": {
      type: "local",
      handler: "planResolve",
      description: "Plan details for summary + CTA sync",
    },
    "solution.resolve": {
      type: "local",
      handler: "solutionResolve",
      description: "Growth-tab CTA copy on home",
    },
    "content.faq": {
      type: "local",
      handler: "faqAnswer",
      description: "FAQ answer by id",
    },
    "form.validate": {
      type: "local",
      handler: "formValidate",
      description: "Inline form validation",
    },
    "form.submit": {
      type: "local",
      handler: "formSubmit",
      description: "Fake submit with delay for success transition",
    },
  },
};
