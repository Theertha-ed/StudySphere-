window.onload = function () {

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }

    let btn = document.getElementById("themeToggle");

    btn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            btn.innerText = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            btn.innerText = "🌙";
        }
    });
};