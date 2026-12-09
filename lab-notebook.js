"use strict";

/* Notebook pages own their saved state and decide which sections are available. */
function initNotebookTabs(initialId, { onSelect, canSelect = () => true } = {}) {
  const tablist = document.querySelector('.tabs[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  function select(id, focus) {
    const selected = tabs.find(tab => tab.id === id);
    if (!selected || !canSelect(id)) return;

    for (const tab of tabs) {
      const active = tab === selected;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute("aria-selected", String(active));
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
    onSelect(id);

    if (focus) window.scrollTo(0, 0);
    if (focus === "panel") {
      const panel = document.getElementById(selected.getAttribute("aria-controls"));
      panel.focus({ preventScroll:true });
    } else if (focus === "tab") {
      selected.focus();
    }
  }

  for (const tab of tabs) tab.addEventListener("click", () => select(tab.id, "tab"));
  for (const button of document.querySelectorAll("[data-goto]")) {
    button.addEventListener("click", () => select(button.dataset.goto, "panel"));
  }

  tablist.addEventListener("keydown", event => {
    const available = tabs.filter(tab => canSelect(tab.id));
    const index = available.indexOf(event.target);
    if (index < 0) return;
    let next;
    switch (event.key) {
      case "ArrowLeft": next = (index+available.length-1)%available.length; break;
      case "ArrowRight": next = (index+1)%available.length; break;
      case "Home": next = 0; break;
      case "End": next = available.length-1; break;
      default: return;
    }
    event.preventDefault();
    select(available[next].id, "tab");
  });

  const initialTab = tabs.find(tab => tab.id === initialId && canSelect(tab.id));
  select((initialTab || tabs.find(tab => canSelect(tab.id))).id);
}

/* Wide tables can be scrolled with the keyboard. Tables that fit need no extra tab stop. */
if (typeof ResizeObserver === "function") {
  const tableRegions = document.querySelectorAll(".worksheet-table");
  const labels = new Map(Array.from(tableRegions, region => [region, region.getAttribute("aria-labelledby")]));
  const resizeObserver = new ResizeObserver(entries => {
    const regions = new Set(entries.map(({ target }) => labels.has(target) ? target : target.parentElement));
    for (const region of regions) {
      if (region.scrollWidth > region.clientWidth) {
        region.setAttribute("tabindex", "0");
        region.setAttribute("role", "region");
        region.setAttribute("aria-labelledby", labels.get(region));
      } else {
        region.removeAttribute("tabindex");
        region.removeAttribute("role");
        region.removeAttribute("aria-labelledby");
      }
    }
  });
  for (const region of tableRegions) {
    resizeObserver.observe(region);
    resizeObserver.observe(region.firstElementChild);
  }
}
