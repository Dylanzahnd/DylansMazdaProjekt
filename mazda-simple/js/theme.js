// 1. Die Checkbox aus dem HTML auswählen.
const lightMode = document.querySelector("#light-mode");

// 2. Die gespeicherte Einstellung auf dieser Seite wiederherstellen.
lightMode.checked = localStorage.getItem("lightMode") === "true";

// 3. Bei jeder Änderung die neue Einstellung speichern.
lightMode.addEventListener("change", function () {
    localStorage.setItem("lightMode", lightMode.checked);
});

