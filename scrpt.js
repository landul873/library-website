const myLibrary = [];

function book(bookTitle, bookAuthor, numberOfPage, numberOfBook){
    this.bookId = crypto.randomUUID();
    this.bookTitle = bookTitle;
    this.bookAuthor = bookAuthor;
    this.numberOfPage = numberOfPage;
    this.numberOfBook = numberOfBook;
};



const addBookButton = document.getElementById("add-book-button");
const addBookDialog = document.getElementById("add-book-popup");
const submitButton = document.getElementById("submit");
const inputBookInfo = document.querySelectorAll(".addBookForm");

function addBookToLibrary(bookTitle, bookAuthor, numberOfPage, numberOfBook){
    let currentIndex = myLibrary.length;
    console.log(currentIndex);
    myLibrary[currentIndex] = new book(bookTitle, bookAuthor, numberOfPage, numberOfBook);
    console.log(myLibrary[currentIndex]);
};

addBookButton.addEventListener("click", function(){
    addBookDialog.showModal();    
});

submitButton.addEventListener("click", function(){
    let inputArr = [];
    inputBookInfo.forEach((input, index) => {inputArr[index] = input.value});
    addBookToLibrary(inputArr[0], inputArr[1], inputArr[2], inputArr[3])
    console.log(inputArr) 
    addBookDialog.close();
});


