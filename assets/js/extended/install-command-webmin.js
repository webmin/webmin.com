/* jshint esversion: 6 */
// Webmin command for the shared install-command widget. This file loads before
// the shared script, which selects the builder from the widget's
// data-install-cmd attribute.
(function () {
    const script = "webmin-setup-repo.sh",
        url = "https://raw.githubusercontent.com/webmin/webmin/master/" + script;

    window.installCommandBuilders = window.installCommandBuilders || {};

    // Download the setup script, set up the repository, install the package
    const steps = function (opts) {
        return [
            (opts.tool === "wget" ? "wget -nv -O " + script : "curl -fsSLO") + " " + url,
            "sudo sh " + script,
            opts.os === "deb" ? "sudo apt-get install webmin --install-recommends" : "sudo dnf install webmin"
        ];
    };

    // Shown on three lines
    const build = function (opts) {
        return steps(opts).join("\n");
    };

    // Copied as one line: the setup script asks a question, and some terminals
    // would give it the next pasted line as the answer
    build.copyText = function (opts) {
        return steps(opts).join(" && ");
    };

    window.installCommandBuilders.webmin = build;
})();
