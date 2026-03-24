const config = window.REGEN_SITE_CONFIG || {};
const integrations = config.integrations || {};
const trackingConfig = config.tracking || {};
const dataLayerName = trackingConfig.dataLayerName || "dataLayer";

document.documentElement.classList.add("js");

window[dataLayerName] = window[dataLayerName] || [];

const trackEvent = (eventName, payload = {}) => {
  const eventPayload = {
    event: eventName,
    page_path: window.location.pathname,
    ...payload,
  };

  window[dataLayerName].push(eventPayload);

  if (trackingConfig.debug) {
    console.info("[tracking]", eventPayload);
  }
};

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const modal = document.querySelector("#integration-modal");
const modalTitle = document.querySelector("#modal-title");
const modalEyebrow = document.querySelector("#modal-eyebrow");
const modalCopy = document.querySelector("#modal-copy");
const modalEmbed = document.querySelector("#modal-embed");
const modalPrimaryAction = document.querySelector("#modal-primary-action");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const buildModalContent = (type) => {
  const isSchedule = type === "schedule";
  const integration = isSchedule ? integrations.tebra || {} : integrations.stripe || {};
  const title = isSchedule ? "Schedule an appointment" : "Complete a secure payment";
  const eyebrow = isSchedule ? "Tebra access" : "Stripe access";
  const copy = isSchedule
    ? "Use the scheduler to choose the right appointment type and continue the booking process."
    : "Use the secure payment flow for invoices, deposits, memberships, or other billing steps.";
  const eventName = isSchedule
    ? "appointment_scheduler_opened"
    : "payment_checkout_opened";

  modalTitle.textContent = title;
  modalEyebrow.textContent = eyebrow;
  modalCopy.textContent = copy;
  modalEmbed.innerHTML = "";

  const mode = integration.mode || "hosted-link";
  const iframeUrl = integration.iframeUrl || "";
  const url = integration.url || "";

  if (mode === "iframe" && iframeUrl) {
    const iframe = document.createElement("iframe");
    iframe.src = iframeUrl;
    iframe.title = title;
    iframe.loading = "lazy";
    modalEmbed.appendChild(iframe);
    modalPrimaryAction.href = iframeUrl;
  } else if (url) {
    const placeholder = document.createElement("div");
    placeholder.className = "modal-placeholder";
    placeholder.textContent =
      "This flow is configured as a hosted link. Use the button below to continue in a new tab.";
    modalEmbed.appendChild(placeholder);
    modalPrimaryAction.href = url;
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "modal-placeholder";
    placeholder.textContent =
      "No integration URL is configured yet. Update site-config.js with the Tebra or Stripe destination.";
    modalEmbed.appendChild(placeholder);
    modalPrimaryAction.href = "#";
  }

  modalPrimaryAction.textContent =
    integration.buttonLabel || (isSchedule ? "Open scheduler" : "Open secure payment");

  trackEvent(eventName, {
    integration_mode: mode,
    integration_type: isSchedule ? "tebra" : "stripe",
  });
};

const openModal = (type) => {
  if (!modal) {
    return;
  }

  buildModalContent(type);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  if (!modal) {
    return;
  }

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

document.querySelectorAll("[data-action]").forEach((element) => {
  element.addEventListener("click", (event) => {
    const action = element.getAttribute("data-action");

    if (!action) {
      return;
    }

    event.preventDefault();

    if (action === "schedule") {
      trackEvent("appointment_cta_clicked", { cta_location: element.textContent.trim() });
      openModal("schedule");
      return;
    }

    if (action === "payment") {
      trackEvent("payment_cta_clicked", { cta_location: element.textContent.trim() });
      openModal("payment");
    }
  });
});

document.querySelectorAll('a[href^="tel:"]').forEach((element) => {
  element.addEventListener("click", () => {
    trackEvent("phone_click", { destination: element.getAttribute("href") });
  });
});

document.querySelectorAll('a[href^="mailto:"]').forEach((element) => {
  element.addEventListener("click", () => {
    trackEvent("email_click", { destination: element.getAttribute("href") });
  });
});

document.querySelectorAll('[data-form="lead"]').forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    trackEvent("form_submitted", {
      intent: formData.get("intent"),
      has_message: Boolean(formData.get("message")),
    });

    modalTitle.textContent = "Consultation request received";
    modalEyebrow.textContent = "Lead captured";
    modalCopy.textContent =
      "This form is ready to connect to your CRM, inbox, or backend handler. The submission event has been captured for analytics.";
    modalEmbed.innerHTML = '<div class="modal-placeholder">Connect this form to your email inbox, CRM, or backend endpoint to complete the production workflow.</div>';
    modalPrimaryAction.textContent = "Close";
    modalPrimaryAction.href = "#";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((element) => revealObserver.observe(element));
