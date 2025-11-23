import { books } from "../books.js";


/* Snack 2 - Il primo libro scontato
Creare un array (availableBooks) che contiene tutti i libri disponibili.
Crea un array (discountedBooks) con gli availableBooks, ciascuno con il prezzo scontato del 20% (mantieni lo stesso formato e arrotonda al centesimo)
Salva in una variabile (fullPricedBook) il primo elemento di discountedBooks che ha un prezzo intero (senza centesimi). */

const availableBooks = books.filter(book => {
    return book.available === true
})

console.log(availableBooks);

const discountedBooks = availableBooks.map(book => { 
    const discountedPrice = (parseInt(book.price) * 0.8 ).toFixed(2) 
        return {
            ...book,
            price: `${discountedPrice} €`
        } 
    })
    console.log(discountedBooks);

const fullPricedBook = discountedBooks.find(book => {
    return Number.isInteger(parseInt(book.price))
})

console.log(fullPricedBook);

 
