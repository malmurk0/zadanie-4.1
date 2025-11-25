const book = {

    title: 'JavaScript dla początkujących',

    pages: 350

};



book.author = 'Jan Kowalski';

book.price = 49.99;

delete book.pages;

book.title = 'JavaScript dla zaawansowanych';

console.log(book);

/*
będzie miał takie właściwości
  title: 'JavaScript dla zaawansowanych',
  author: 'Jan Kowalski',
  price: 49.99
Możemy modyfikować poprzez funkcję kropkową

Tak instrukcja :  book = { title: 'Nowa książka' }; spowoduję błąd ponieważ mamy już zdeklarowaną funkcję book a dokładniej book.title i nie możemy też zmodyfikować tego bo nie została też użyta funkcja kropkowa
 */