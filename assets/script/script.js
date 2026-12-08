// menu mobile
const boutonMenu = document.getElementById("boutonMenu");
const menu = document.getElementById("menu");
console.log(menu)
console.log(boutonMenu)


if (boutonMenu && menu) {
    boutonMenu.addEventListener("click", function () {
        menu.classList.toggle("est-ouvert");
        boutonMenu.classList.toggle("est-ouvert");
        //boutonMenu.setAttribute("aria-expanded", menu.classList.contains("est-ouvert"));
    });
}

// effet éventail des sept étapes
const boutonEventail = document.querySelector("#eventailBouton");
const eventail = document.querySelector("#eventail");

if (boutonEventail && eventail) {
    boutonEventail.addEventListener("click", function () {
        eventail.classList.toggle("est-ouvert");
        if (eventail.classList.contains("est-ouvert")) {
            boutonEventail.textContent = "Replier les étapes";
        } else {
            boutonEventail.textContent = "Cliquer pour déplier les étapes";
        }
    });
}

// animation simple de texte
const texteAnime = document.querySelector(".machine");

if (texteAnime) {
    // on récupère directement le texte écrit dans le HTML
    const texteComplet = texteAnime.textContent;
    texteAnime.textContent = "";
    let positionTexte = 0;

    function ecrireTexte() {
        if (positionTexte < texteComplet.length) {
            texteAnime.textContent += texteComplet.charAt(positionTexte);
            positionTexte++;
            setTimeout(ecrireTexte, 55);
        }
    }
    ecrireTexte();
}

// validation des critères sur la page
/*const criteres = document.querySelectorAll(".critere");
const compteur = document.querySelector(".criteres__compteur strong");
const messageBravo = document.querySelector(".criteres__bravo");

criteres.forEach(function (critere) {
    critere.addEventListener("click", function () {
        const valide = critere.getAttribute("aria-pressed") === "true";
        critere.setAttribute("aria-pressed", !valide);

        // on compte les boutons .critere qui ont aria-pressed="true"
         nombreValide = document.querySelectorAll('.critere[aria-pressed="true"]').length;

        if (compteur) {
            compteur.textContent = nombreValide + " / " + criteres.length;
        }
        if (messageBravo) {
            messageBravo.hidden = nombreValide !== criteres.length;
        }
    });
});*/

const criteres = document.querySelectorAll(".critere");
const compteur = document.querySelector(".criteres__compteur strong");
const messageBravo = document.querySelector(".criteres__bravo");

criteres.forEach(function (critere) {
    critere.addEventListener("click", function () {
        // bascule la classe "critere--actif"
        critere.classList.toggle("critere--actif");

        // on compte les boutons qui ont la classe
        const nombreValide = document.querySelectorAll(".critere.critere--actif").length;

        if (compteur) {
            compteur.textContent = nombreValide + " / " + criteres.length;
        }
        if (messageBravo) {
            messageBravo.hidden = nombreValide !== criteres.length;
        }
    });
});

// changer la nav qunad on scrole 

const header = document.querySelector(".nav");

document.addEventListener("scroll",()=>{
    const top = document.documentElement.scrollTop;
    if(top > 0){
        header.classList.add("est-actif");
    }else{
        header.classList.remove("est-actif");
    }
})