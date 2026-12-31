/* jshint esversion: 11 */
// The example card on the homepage: three tabs that work on one configuration
// file. The page has the starting state. This script switches the tabs, compares
// each setting with its line in the file, and brings the new values to the File
// Manager and the terminal, which run in preview.js. Nothing is sent anywhere.
(function () {
    const card = document.querySelector(".wb-config");
    if (!card) {
        return;
    }
    const all = (selector, from = card) => [...from.querySelectorAll(selector)],
        one = (selector) => card.querySelector(selector),
        { announce, shut } = window.webminPreview(card);

    // Tabs: the arrow keys move between them, and the Tab key leaves them
    const tabs = all("[role=tab]");

    const show = (tab) => {
        shut();
        tabs.forEach((other) => {
            other.setAttribute("aria-selected", other === tab);
            other.tabIndex = other === tab ? 0 : -1;
            document.getElementById(other.getAttribute("aria-controls")).hidden = other !== tab;
        });
        // Safari gives the focus back to the button of a dialog that just closed
        tab.focus({ preventScroll: true });
    };
    tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => show(tab));
        tab.addEventListener("keydown", (e) => {
            const to = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: -1 }[e.key];
            if (to !== undefined) {
                e.preventDefault();
                show(tabs.at(to % tabs.length));
            }
        });
    });

    // Settings
    const controls = all(".wb-config-settings [data-line]"), lines = all(".wb-config-file > *"),
        file = one("[data-file]"), outputs = [card, ...all("template").map((item) => item.content)];

    const update = () => {
        let changed = 0;
        controls.forEach((control) => {
            const number = control.dataset.line, line = lines[number - 1],
                value = control.matches("select") || control.checked ? control.value : control.dataset.off,
                differs = value !== line.dataset.value;
            line.toggleAttribute("data-changed", differs);
            line.querySelector("b").textContent = value;
            changed += differs ? 1 : 0;
            // The value follows the first word in the editor
            one(`.wb-code li:nth-child(${number}) b`).nextSibling.data = " " + value;
            outputs.flatMap((output) => all(`pre > [data-line="${number}"]`, output)).forEach((place) => {
                place.textContent = value;
            });
        });
        one("[data-count=changed]").textContent = changed;
        one("[data-count=kept]").textContent = lines.length - changed;
        // Every line of the new file ends with a line break
        file.dataset.size = lines.reduce((size, line) => size + all("span", line).at(-1).textContent.length + 1, 0);
        file.cells[1].textContent = file.dataset.size + " B";
        return `${changed} ${changed === 1 ? "line" : "lines"} changed, ${lines.length - changed} kept`;
    };

    one(".wb-config-settings").addEventListener("change", () => announce(update()));

    // After a reload, some browsers bring back the settings from before
    update();

    // A new archive is one more file in the list
    const archive = one(".wb-archive"), count = one("[data-files]"), before = +count.textContent;
    one("[data-dialog=compress] form").addEventListener("submit", () => {
        count.textContent = before + (archive.hidden ? 0 : 1);
    });
})();
