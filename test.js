let titel = document.querySelector("#titel");


let knop = document.querySelector("#knop");
let tekst = document.querySelector("#tekst");

knop.addEventListener("click", function() {
    tekst.textContent = "Je hebt geklikt!";
    tekst.style.color = "red";
    knop.textContent = "Gelukt!";
    titel.textContent = "Welkom bij DOM!";
});
