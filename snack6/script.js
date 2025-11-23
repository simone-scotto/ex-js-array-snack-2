import { books } from "../books.js";



/* Crea una variabile booleana (areThereAvailableBooks) per verificare se c’è almeno un libro disponibile.
Crea un array (booksByPrice) con gli elementi di books ordinati in base al prezzo (crescente).
Ordina l’array booksByPrice in base alla disponibilità (prima quelli disponibili), senza creare un nuovo array. */

const areThereAvailableBooks = books.some(book => book.available)

const bookByPrice = books.sort((a, b) => {
    return parseInt(a.price) - parseInt(b.price)
})
console.log(bookByPrice);


 bookByPrice.sort((a, b) => {
    return b.available - a.available 
}) 
console.log(bookByPrice);

