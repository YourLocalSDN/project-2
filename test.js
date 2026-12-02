console.log("Hallo wereld!");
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