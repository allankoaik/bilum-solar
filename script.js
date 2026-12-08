// Bilum Solar (portfolio concept)

/* ---------- Navigation: inline when it fits, popover menu when it doesn't ---------- */
(() => {
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;

  let lastWidth = 0;

  const update = () => {
    const width = inner.clientWidth;
    const isWide = header.classList.contains("is-wide");
    // While collapsed, only re-measure when the header has grown (avoids layout thrash).
    if (!isWide && width <= lastWidth) { lastWidth = width; return; }
    lastWidth = width;

    const wasOpen = menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");
    const fits = inner.scrollWidth <= inner.clientWidth;

    if (!fits) {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen) menu.showPopover();
    }
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  const ro = new ResizeObserver(update);
  ro.observe(header);
  ro.observe(menu);

  // Close the mobile menu after choosing a link.
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") && menu.matches(":popover-open")) menu.hidePopover();
  });
})();

/* ---------- Quote form: validate on submit, announce result ---------- */
(() => {
  const form = document.getElementById("quote");
  if (!form) return;

  const boxes = [...form.querySelectorAll('input[name="needs"]')];
  const needsError = document.getElementById("needs-error");
  const needsSet = form.querySelector(".needs");
  const province = form.querySelector("#province");
  const provinceError = document.getElementById(province.dataset.error);
  const status = form.querySelector(".form-status");
  let attempted = false;

  province.setAttribute("aria-invalid", "false");

  const setDescribed = (el, id, on) => {
    const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((x) => x && x !== id);
    if (on) ids.push(id);
    ids.length ? el.setAttribute("aria-describedby", ids.join(" ")) : el.removeAttribute("aria-describedby");
  };

  const checkNeeds = () => {
    const ok = boxes.some((b) => b.checked);
    const show = attempted && !ok;
    needsError.hidden = !show;
    setDescribed(needsSet, "needs-error", show);
    return ok;
  };

  const checkProvince = (force = false) => {
    const ok = province.value !== "";
    const show = (attempted || force) && !ok;
    province.setAttribute("aria-invalid", String(show));
    setDescribed(province, provinceError.id, show);
    return ok;
  };

  boxes.forEach((b) => b.addEventListener("change", () => { status.textContent = ""; checkNeeds(); }));
  province.addEventListener("change", () => { status.textContent = ""; checkProvince(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    attempted = true;
    const needsOk = checkNeeds();
    const provinceOk = checkProvince();

    if (!needsOk) { boxes[0].focus(); return; }
    if (!provinceOk) { province.focus(); return; }

    const chosen = boxes.filter((b) => b.checked).map((b) => b.closest("label").textContent.trim().toLowerCase());
    status.textContent = `Thanks! In a real site we'd now contact you about ${chosen.join(", ")} in ${province.value}. This is a portfolio demo, so nothing was sent.`;
  });
})();
