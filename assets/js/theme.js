function getPreferredTheme() {
    try {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }
    } catch (error) {
        // Continue using the device preference if storage is unavailable.
    }

    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
    }

    return "light";
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const themeButton = document.getElementById("theme-toggle");

    if (themeButton) {
        themeButton.textContent = theme === "dark"
            ? "☀ Light mode"
            : "☾ Dark mode";
    }
}

// Apply the theme before the page is displayed.
setTheme(getPreferredTheme());

document.addEventListener("DOMContentLoaded", function () {
    const themeButton = document.getElementById("theme-toggle");

    themeButton.hidden = false;

    setTheme(getPreferredTheme());

    themeButton.addEventListener("click", function () {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        setTheme(newTheme);

        try {
            localStorage.setItem("theme", newTheme);
        } catch (error) {
            // The theme still works even without local storage.
        }
    });
});