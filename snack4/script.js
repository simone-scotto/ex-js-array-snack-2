import { books } from "../books.js";

/* Snack 4 - Calcola l’età media
Creare un array (ages) che contiene le età degli autori dei libri.
Calcola la somma delle età (agesSum) usando reduce.
Stampa in console l’età media degli autori dei libri. */

const ages = books.map(book => book.author.age)

console.log(ages);

const ageSum = ages.reduce((acc, num) => {
    return acc + num
})

console.log("La somma dell'età di tutti gli autori è di", ageSum, "anni");

function ageMedia (totalAge, numberAuthors) {
    return totalAge / numberAuthors
}

console.log("La media dell'età degli autori è di", ageMedia(ageSum, ages.length), "anni");
