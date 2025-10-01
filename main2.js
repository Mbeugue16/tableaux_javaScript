//Fonctions de manipulation de chaînes 
function inverserChaine(chaine){
    return chaine.split('').reverse().join('')
}
var machaine = "bonjour la classe.";
var chaineInversee = inverserChaine(machaine)
console.log(chaineInversee);

/*chaine.split('') : La méthode split('') divise la chaîne en un tableau de caractères individuels. 
 exemple, "Bonjour la classe".split('') donnerait ["B", "o", "n", "j", "o", "u", "r", "l", "a", "c", 
"l", "a", "s", "s", "e"].
.reverse() : La méthode reverse() est ensuite appliquée au tableau, inversant l'ordre de ses éléments. 
Le tableau deviendrait alors ["e","s","s","a","l","c", "a", "l",r", "u", "o", "j", "n", "o", "B"].
.join('') : join('') rassemble tous les éléments du tableau inversé en une seule chaîne de caractères,
 sans aucun séparateur entre eux. Le résultat final est "essalc al ruojnob"*/

 //le nombre de caracteres
var nombreDeCaracteres = machaine.length; // nombreDeCaracteres sera 

console.log(nombreDeCaracteres); // Affiche sur la console
/*function Chaine_count(str){
  let nbr_chaine =0;
  let i = 0;
  white(str[i]!= undefined){
    nbr_chaine++; 
    console.log("indice",i, "chaine:", str[i])
    i++;
  }
    console.log("indice",i, "chaine:", str[i])
    return [i,nbre_chaine];
} 
    console.log()
    */ 

//Fonctions mathématiques :

// mettre en majusculer chaque 1er mot
function capitaliserPremierMot(chaine) {
  // Sépare la chaîne en un tableau de mots
  const mots = chaine.split(' ');
  // Met en majuscule la première lettre de chaque mot
  const motsCapitalises = mots.map(mot => {
    if (mot.length === 0) {
      return ''; // Gère les mots vides 
    }
    return mot.charAt(0).toUpperCase() + mot.slice(1);
  });

  // Rejoint les mots pour former la chaîne finale
  return motsCapitalises.join(' ');
}

const maChaine = "bienvenue dans notre premier cours javascript";
const resultat = capitaliserPremierMot(maChaine);
console.log(resultat); 
/*chaine.split(' ') : Cette méthode divise la chaîne originale en un tableau de sous-chaînes en utilisant l'espace 
comme séparateur. Chaque mot devient un élément de ce tableau.
mots.map(mot => ...) : La méthode map() itère sur chaque mot du tableau mots. Pour chaque mot :
mot.charAt(0).toUpperCase() : charAt(0) récupère le premier caractère du mot, et toUpperCase() le convertit en majuscule.
mot.slice(1) : slice(1) extrait le reste de la chaîne, à partir du deuxième caractère, donc les lettres restantes.
Ces deux parties sont ensuite concaténées pour former le mot capitalisé.
motsCapitalises.join(' ') : Enfin, join(' ') rassemble tous les mots capitalisés du tableau motsCapitalises en une seule
 chaîne, en insérant un espace entre eux */

 //voila une autre facon de mettre en majuscule les premieres lettre de cet mot
 /*function capitalizesFirstLetter(str){
    let newSentence = "";
    for (let index = 0; index < countCharacters(str); index++) {
        if (index == 0 || (str[index-1]==" " && str[index])) {
           newSentence += str[index].toUpperCase();
        } else {
            newSentence += str[index];
        }
    }
    return newSentence;
}
console.log(capitalizesFirstLetter("hello ")); */
 

















