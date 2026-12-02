const hour = new Date().getHours();

let message;

if (hour >= 5 && hour < 12) {
    message = "Good morning!";
} 
else if (hour >= 12 && hour < 18) {
    message = "Good afternoon!";
} 
else if (hour >= 18 && hour < 22) {
    message = "Good evening!";
} 
else {
    message = "Good night!";
}

document.getElementById("welcomeMessage").textContent = message;


const themeToggle = document.getElementById("themeToggle");

let currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
} else {
    themeToggle.textContent = "🌙 Dark Mode";
}

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }

});