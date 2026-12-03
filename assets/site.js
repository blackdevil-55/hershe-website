"use strict";
(() => {
  const menu = document.querySelector(".menu");
  const nav = document.querySelector("#nav") || document.querySelector("header nav");
  function setMenu(open) {
    if (!menu || !nav) return;
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  }
  if (menu && nav) {
    menu.setAttribute("aria-label", "Toggle main navigation");
    menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menu.focus();
      }
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("open") && !nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  // Use real, verified invite URLs only after the relevant groups are active.
  const communityLinks = {};
  document.querySelectorAll("[data-community]").forEach((placeholder) => {
    const url = communityLinks[placeholder.dataset.community];
    if (typeof url !== "string" || !/^https:\/\/(?:chat\.whatsapp\.com\/|www\.whatsapp\.com\/channel\/|whatsapp\.com\/channel\/)/i.test(url)) return;
    const link = document.createElement("a");
    link.href = url;
    link.className = "button";
    link.textContent = "Open WhatsApp";
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    placeholder.replaceWith(link);
  });

  document.querySelectorAll("form[data-kind]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const kind = form.dataset.kind === "newsletter" ? "newsletter" : "feedback";
      const data = [...new FormData(form).entries()]
        .filter(([, value]) => typeof value === "string")
        .map(([key, value]) => key + ": " + value)
        .join("\n");
      const blob = new Blob(["HerShe " + kind + " draft\nSaved on your device — NOT submitted to HerShe.\n\n" + data], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "hershe-" + kind + "-draft.txt";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const status = form.querySelector("output");
      if (status) {
        status.setAttribute("role", "status");
        status.textContent = "Draft saved to your device. Nothing was sent to HerShe.";
      }
      form.reset();
    });
  });
})();
