function factorielle(n) {
  for (let i=2; i < n-1; i++) {
    if(n % i === 0){
      return false

    }   
  }
  
      return true

}
console.log(factorielle(7))



function fibonacci(n) {             // On crée une fonction "fibonacci" qui prend un nombre n
  let suite = [0, 1];               // On démarre toujours avec [0, 1]
  
  for (let i = 2; i < n; i++) {     // On commence à l’indice 2 (car 0 et 1 sont déjà là)
    suite.push(suite[i - 1] + suite[i - 2]); // Chaque nouveau nombre = somme des 2 précédents
  }
  return suite;                     // On retourne la suite complète
}

console.log(fibonacci(3)); 
 






 
  