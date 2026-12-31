/* jshint esversion: 11 */
// The drawing in the hero of the homepage. All views are in the page already.
// This script switches between them and connects the controls to the lines they
// change. The terminal and the File Manager run in preview.js. Nothing is sent
// anywhere.
(function () {
    const root = document.querySelector(".wb-glass");
    if (!root) {
        return;
    }
    const all = (selector) => [...root.querySelectorAll(selector)],
        one = (selector) => root.querySelector(selector),
        { announce, flash, shut } = window.webminPreview(root);

    // Views
    const views = all("[data-view]"), pills = all("[data-show]"), screen = one(".wb-screen");
    pills.forEach((pill) => pill.addEventListener("click", () => {
        shut();
        pills.forEach((other) => other.setAttribute("aria-pressed", other === pill));
        views.forEach((view) => {
            view.hidden = view.dataset.view !== pill.dataset.show;
        });
        screen.scrollTop = screen.scrollHeight;
    }));

    // Settings: a control writes its value into the line, and has a wire to
    // that line as long as there is a value
    one(".wb-front").addEventListener("change", (e) => {
        const control = e.target, front = control.closest("[data-view]"),
            back = one(`.wb-back [data-view=${front.dataset.view}]`),
            value = back.querySelector(`[data-value=${control.name}]`),
            wire = front.querySelector(`[data-wire=${control.name}]`),
            tone = getComputedStyle(front).getPropertyValue("--tone");
        value.textContent = control.type === "checkbox" ?
            control.dataset[control.checked ? "checked" : "unchecked"] : control.value;
        wire.setAttribute("display", value.textContent ? "inline" : "none");
        flash(value, tone);
        announce(value.closest("li").textContent);
    });
})();
