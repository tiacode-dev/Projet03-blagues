let boutonBlague = document.getElementById("bouton-blague");
let zoneSetup = document.getElementById("setup");
let zonePunchline = document.getElementById("punchline");

function chargerBlague() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(function(reponse) {
            return reponse.json();
        })
        .then(function(donnees) {
            zoneSetup.textContent = donnees.setup;
            zonePunchline.textContent = donnees.punchline;
        });
}

boutonBlague.addEventListener("click", chargerBlague);