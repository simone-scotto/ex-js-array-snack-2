
/* Crea una variabile booleana (areThereAvailableBooks) per verificare se c’è almeno un libro disponibile.
Crea un array (booksByPrice) con gli elementi di books ordinati in base al prezzo (crescente).
Ordina l’array booksByPricein base alla disponibilità (prima quelli disponibili), senza creare un nuovo array. */



async function fetchToJson (url) {
    const response = await fetch(url)
    // questo errore mi indica chiaramente se c è un fetch non andato a buon fine 
    if (!response.ok) {
    throw new Error(`Errore nella fetch: ${response.status}`);
  }
    const obj = await response.json()
    return obj
} 

async function getBooks (ids) {
    const promises = ids.map(id => fetchToJson(`http://localhost:3333/books/${id}`))
    return Promise.all(promises)
}

(async () => {
    const ids = [2, 13, 7, 21, 19];
    try {
        const book = await getBooks(ids)
        console.log(book)
    } catch (error) {
         console.error("Errore:", error.message)
    }
    console.log("Operazione completata!");
})() 


