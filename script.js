//role afficher pierre feuille ciseau
//parametre 
//return le resultat

//etape 1 choix du joueur
//etape 2 choix de l'ordinateur
//etape 3 compare
//etape 4 afficher gagnant

//etape 1
function choixdujoueur() {
    return prompt("que veux tu choisir")
}

//etape 2
function choixordi() {
    return Math.floor(Math.random() * 3)
}
function convertir(chiffre) {
    let choixordi
    if (chiffre === 0){
        let choixordi = "ciseau"
    } else if (chiffre === 1){
        let choixordi = "feuille"
    } else if (chiffre === 2){
        let choixordi = "pierre"
    }return choixordi
}
//etape 3
function comparer(choixdujoueur,choixordi){
    if(choixdujoueur === choixordi){
        return "egalite"
    }else if(choixdujoueur === "ciseau" && choixordi === "feuille"){
        return "tu as gagne"
    }else if(choixdujoueur === "feuille" && choixordi === "pierre"){
        return "tu as gagne"
    }else if(choixdujoueur === "pierre" && choixordi === "ciseau"){
        return "tu as gagne"
    }else return "tu as perdu"
}