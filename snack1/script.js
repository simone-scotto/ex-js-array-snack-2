import { books } from "../books.js";

/* Snack 1 - Filtra e Modifica
Crea una funzione che somma due numeri.
Crea un array (longBooks) con i libri che hanno più di 300 pagine;
Creare un array (longBooksTitles) che contiene solo i titoli dei libri contenuti in longBooks.
Stampa in console ogni titolo nella console. */



function somma (a, b) {
    return a + b
}

const longBooks = books.filter (book => {
    return book.pages > 300
})

console.log(longBooks);

const longBooksTitle = longBooks.map(book => {
    return book.title
})

console.log(longBooksTitle);


longBooksTitle.forEach(title => console.log(title));
