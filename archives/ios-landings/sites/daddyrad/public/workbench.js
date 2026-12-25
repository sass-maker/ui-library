const controls = document.querySelector("[data-workbench-controls]");
const workbench = controls?.closest(".workbench");

if (controls && workbench) {
  const tabs = [...controls.querySelectorAll("button")];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let active;
  let entrance;

  function showCapture(index) {
    if (reducedMotion.matches) return;
    entrance = panels[index].querySelector(".scene-visual").animate(
      [{ opacity: 0.4, transform: "translateY(7px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 235, easing: "cubic-bezier(.23, 1, .32, 1)" },
    );
  }

  function activate(index, animate) {
    if (active === index) return;

    entrance?.cancel();
    active = index;
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });

    if (animate) showCapture(index);
    if (tabs[index].id === "tab-result") {
      try {
        window.appHealth?.track?.("demo_result_opened");
      } catch {
        // Telemetry must not interrupt keyboard focus or tab changes.
      }
    }
  }

  if (panels.every(Boolean)) {
    controls.setAttribute("role", "tablist");
    controls.setAttribute("aria-label", "Storage cleanup walkthrough");
    tabs.forEach((tab, index) => {
      tab.setAttribute("role", "tab");
      panels[index].setAttribute("role", "tabpanel");
      panels[index].setAttribute("aria-labelledby", tab.id);
      panels[index].tabIndex = 0;
      tab.addEventListener("click", (event) => activate(index, event.detail > 0));
      tab.addEventListener("keydown", (event) => {
        const next = {
          ArrowLeft: (index + tabs.length - 1) % tabs.length,
          ArrowRight: (index + 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        activate(next, false);
        tabs[next].focus();
      });
    });
    activate(0, false);
    controls.hidden = false;
    const reveal = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      reveal.disconnect();
      if (active === 0) showCapture(active);
    }, { threshold: 0.3 });
    reveal.observe(panels[0]);
  }
}
