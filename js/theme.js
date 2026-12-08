
(function () {
    document.documentElement.setAttribute("data-theme", "light");

    try {
        localStorage.setItem("portfolio-theme", "light");
    } catch (error) {
        // Continue even if local storage is unavailable.
    }
})();
