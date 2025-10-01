
 //Fonctions de tableau
function minMax(tab) {
  //arr.lenght renvoie le nombre d'éléments dans le tableau. Et ===0 verifie si lenght est strictement egal a 0
  if (tab.length === 0) {
    return []; 
  }

  // initialisation et supposition
  let min = tab[0];// on considere le premier element  est le minimun du tableau
  let max = tab[0];// en meme temps il est aussi maximun du tableau

  // Parcourir le tableau avec la boucle for
  for (let i = 1; i < tab.length; i++) {
    if (tab[i] < min) {
      min = tab[i]; // pour trouver le plus petit nombre
    }
    if (tab[i] > max) {
      max = tab[i]; // pour trouver le plus grand nombre 
    }
  }

  return [min, max];
}
console.log(minMax([14, 71, 85, 37, 19])); 


//la somme de la table
var arr = [14, 71, 85, 37, 19]; 
let sum = 0; for (let i = 0; i < arr. length; i++) {
   sum += arr[i]; }
    console. log(sum); 

//filtrer les nombres 
function filtrerTableau(arr) {
    let nmbrImpair =[];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2  == 0) {
            nmbrImpair.push(arr[i]);
        }
    }
    return nmbrImpair;
}

    console.log(filtrerTableau([2, 4, 5, 6, 7]))










    

































































































































































































































































































































































































































































































 // Fonction pour trouver le maximum
function trouverMax(tableau) {
  let max = tableau[0]; // On suppose que le 1er élément est le plus grand au départ
  for (let i = 1; i < tableau.length; i++) { // On parcourt à partir du 2e élément
    if (tableau[i] > max) { // Si l'élément courant est plus grand que "max"
      max = tableau[i]; // Alors on met à jour "max"
    }
  }
  return max; // On retourne le maximum trouvé
}

// Fonction pour trouver le minimum
function trouverMin(tableau) {
  let min = tableau[0]; // On suppose que le 1er élément est le plus petit au départ
  for (let i = 1; i < tableau.length; i++) {
    if (tableau[i] < min) { // Si l'élément courant est plus petit que "min"
      min = tableau[i];
    }
  }
  return min;
}
let nombres = [5, 9, 2, 15, 3, 7];
console.log("Max :", trouverMax(nombres));
console.log("Min :", trouverMin(nombres)); 
















