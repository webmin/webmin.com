/* jshint esversion: 11 */
// The File Manager and the terminal of the glass drawing in the hero and of the
// example card on the homepage. The markup is in preview-files.html and
// preview-terminal.html. It takes the element that has one of each, and returns
// what the script of that element needs. Nothing is sent anywhere.
window.webminPreview = function (root) {
    const all = (selector, from = root) => [...from.querySelectorAll(selector)],
        one = (selector) => root.querySelector(selector),
        calm = matchMedia("(prefers-reduced-motion: reduce)"),
        announce = (text) => {
            one("[role=status]").textContent = text;
        },
        // Lights up a changed value, without a fade if motion is not wanted
        flash = (element, tone) => {
            element.animate([{ backgroundColor: tone, color: "#050a1e" }, {}],
                { duration: 900, easing: calm.matches ? "step-end" : "ease-in" });
        };

    // File Manager: a list of files, and one dialog at a time on top of it
    const manager = one(".wb-files"), path = manager.querySelector(".wb-path"),
        folder = path.textContent, list = manager.querySelector(".wb-list"),
        files = all("[data-file]", list), archive = list.querySelector(".wb-archive"),
        [editor, permissions, compress] = all("dialog", manager);
    let file, action = null;

    const pick = (row) => {
        file = row;
        files.forEach((other) => {
            other.querySelector("button").setAttribute("aria-pressed", other === row);
        });
        all("[data-picked]").forEach((name) => {
            name.textContent = row.dataset.file;
        });
    };
    files.forEach((row) => row.addEventListener("click", () => {
        pick(row);
        announce(row.dataset.file + " is selected");
    }));
    pick(files.find((row) => row.querySelector("[aria-pressed=true]")));

    // What a dialog shows when it opens
    const prepare = {
        edit() {
            path.textContent = `${folder}/${file.dataset.file}`;
            all("[data-text]", editor).forEach((text) => {
                text.hidden = text.dataset.text !== file.dataset.file;
            });
        },
        permissions() {
            octal.value = file.querySelector("[data-mode]").textContent;
            readOctal();
        },
        compress() {
            packing.reset();
            packing.archive.value = file.dataset.file;
            checkArchive();
        }
    };

    const shut = () => {
        if (!action) {
            return;
        }
        all("dialog[open]", manager)[0].close();
        action.setAttribute("aria-expanded", false);
        action = null;
        list.inert = false;
        path.textContent = folder;
    };
    const leave = () => {
        const button = action;
        shut();
        button.focus({ preventScroll: true });
    };
    all("[data-open]").forEach((button) => button.addEventListener("click", () => {
        if (button === action) {
            return;
        }
        shut();
        action = button;
        prepare[button.dataset.open]();
        button.setAttribute("aria-expanded", true);
        list.inert = true;
        const dialog = manager.querySelector(`[data-dialog=${button.dataset.open}]`);
        dialog.show(); // Moves the focus into it
        dialog.scrollIntoView({ block: "nearest" });
    }));
    all("[data-leave]").forEach((button) => button.addEventListener("click", leave));
    // The preview can be hidden in a narrow window with a dialog still open. If
    // both have one open, Escape closes the one with the focus.
    document.addEventListener("keydown", (e) => {
        const inside = e.target.closest("dialog[open]");
        if (e.key === "Escape" && action && root.offsetWidth && (!inside || root.contains(inside))) {
            leave();
        }
    });

    // Permissions: the checkboxes hold nine bits. A fourth digit can add three
    // more, which only the octal and the symbolic value show.
    const form = permissions.querySelector("form"), octal = form.octal,
        boxes = all("[type=checkbox]", form);
    let mode;

    const showMode = () => {
        const text = [..."rwxrwxrwx"].map((letter, i) => mode & (256 >> i) ? letter : "-");
        [[2048, 2, "s"], [1024, 5, "s"], [512, 8, "t"]].forEach(([bit, i, letter]) => {
            if (mode & bit) {
                text[i] = text[i] === "x" ? letter : letter.toUpperCase();
            }
        });
        form.symbolic.value = "-" + text.join("");
        boxes.forEach((box) => {
            box.checked = mode & box.value;
        });
    };
    const readOctal = () => {
        const valid = /^[0-7]{4}$/.test(octal.value);
        form.querySelector("[type=submit]").disabled = !valid;
        octal.setAttribute("aria-invalid", !valid);
        if (valid) {
            mode = parseInt(octal.value, 8);
            showMode();
        }
    };
    octal.addEventListener("input", () => {
        const at = octal.selectionStart, digits = (text) => text.replace(/[^0-7]/g, "");
        const caret = digits(octal.value.slice(0, at)).length;
        octal.value = digits(octal.value);
        octal.setSelectionRange(caret, caret);
        readOctal();
    });
    boxes.forEach((box) => box.addEventListener("change", () => {
        mode ^= box.value;
        octal.value = mode.toString(8).padStart(4, "0");
        readOctal();
    }));
    form.addEventListener("submit", () => {
        const cell = file.querySelector("[data-mode]");
        cell.textContent = octal.value;
        leave();
        flash(cell, "#4fd48b");
        announce(`${file.dataset.file} now has the permissions ${cell.textContent}`);
    });

    // Compress: there is one archive at a time, and only it can hold a moved file.
    // The field for that is missing if there is only one file to choose.
    const packing = compress.querySelector("form");

    const checkArchive = () => {
        const encrypt = packing.encrypt.checked, zip = packing.format.value === ".zip";
        compress.querySelector("[data-key=password]").hidden = !encrypt || !zip;
        compress.querySelector("[data-key=list]").hidden = !encrypt || zip;
        packing.querySelector("[type=submit]").disabled = !packing.archive.value.trim();
    };
    packing.addEventListener("input", checkArchive);
    packing.addEventListener("submit", () => {
        const format = packing.format, encrypt = packing.encrypt.checked,
            [fixed, share] = format.selectedOptions[0].dataset[encrypt ? "encrypted" : "plain"].split(" "),
            bytes = Math.round(+fixed + share * file.dataset.size),
            name = packing.archive.value.trim() + format.value +
                (encrypt && format.value !== ".zip" ? ".gpg" : ""),
            label = archive.querySelector("span");
        label.textContent = label.title = name;
        archive.querySelector("[data-bytes]").textContent = bytes < 1024 ? bytes + " B" : bytes / 1024 + " KB";
        archive.hidden = false;
        files.forEach((row) => {
            row.hidden = false;
        });
        let result = name + " is created";
        if (packing.move?.checked) {
            file.hidden = true;
            result += ` and ${file.dataset.file} is moved into it`;
            pick(files[(files.indexOf(file) + 1) % files.length]);
            result += `. ${file.dataset.file} is selected`;
        }
        leave();
        announce(result);
    });

    // Terminal: the field is transparent, and its text is drawn at the prompt
    const screen = one(".wb-screen"), log = one("[role=log]"), input = one(".wb-screen input"),
        [prompt, before, cursor, after] = input.parentNode.children,
        outputs = all("template"), buttons = all("[data-run]");
    let typing = 0;

    const draw = () => {
        const at = input.selectionStart ?? input.value.length;
        before.textContent = input.value.slice(0, at);
        cursor.textContent = input.value[at] || "\u00a0";
        after.textContent = input.value.slice(at + 1);
        screen.scrollTop = screen.scrollHeight;
    };

    // "uptime" has the time of the visitor and a slightly different load each time
    const refresh = (entry) => {
        const now = entry.querySelector("[data-now]"), load = entry.querySelector("[data-load]");
        if (now) {
            now.textContent = new Date().toTimeString().slice(0, 8);
        }
        if (load) {
            load.textContent = (0.05 + Math.random() * 0.12).toFixed(2);
        }
    };

    const run = () => {
        const command = input.value.trim().replace(/\s+/g, " "),
            entry = document.createElement("div");
        if (command === "clear") {
            log.replaceChildren();
        } else {
            entry.append(prompt.cloneNode(true), input.value);
            if (command) {
                const known = outputs.find((item) => item.dataset.command === command);
                entry.append((known || outputs.at(-1)).content.cloneNode(true));
                refresh(entry);
            }
            log.append(entry);
        }
        buttons.forEach((button) => button.classList.toggle("on", button.dataset.run === command));
        input.value = "";
        draw();
    };

    // A click on a command types it at the prompt first
    buttons.forEach((button) => button.addEventListener("click", () => {
        const command = button.dataset.run;
        let length = calm.matches ? command.length : 0;
        clearInterval(typing);
        const type = () => {
            input.value = command.slice(0, ++length);
            input.setSelectionRange(length, length);
            draw();
            if (length >= command.length) {
                clearInterval(typing);
                run();
            }
        };
        typing = setInterval(type, 24);
        type();
    }));

    input.addEventListener("keydown", (e) => {
        clearInterval(typing);
        if (e.key === "Enter" && !e.isComposing) {
            run();
        }
    });
    ["input", "keyup", "select", "click"].forEach((type) => input.addEventListener(type, draw));

    // A click anywhere on the screen goes to the prompt, but text can be selected
    screen.addEventListener("click", () => {
        if (getSelection().isCollapsed) {
            input.focus({ preventScroll: true });
        }
    });

    return { announce, flash, shut };
};
