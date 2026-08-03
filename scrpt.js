let myLibrary = [];
function book(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus){
    this.bookId = crypto.randomUUID();
    this.bookTitle = bookTitle;
    this.bookAuthor = bookAuthor;
    this.numberOfPage = numberOfPage;
    this.numberOfBook = numberOfBook;
    this.readStatus = readStatus;
};

function renderPages(){
    let htmlContent = "";
    myLibrary.forEach((element) => {
        htmlContent += `<div> ${element.bookTitle}, ${element.bookAuthor}, ${element.numberOfPage}, ${element.numberOfBook}, ${element.readStatus}`;
        htmlContent += `<button onclick="removeBook('${element.bookId}')">Hapus buku</button>`;
        htmlContent += `<button onclick="changeStatus('${element.bookId}')">Ganti status dibaca</button>`;
    })

    bookList.innerHTML = htmlContent;
} 

function changeStatus(id){
    let book = myLibrary.find(element => element.bookId === id);
    console.log(book);
    book.readStatus = book.readStatus === "belum dibaca" ? "sudah dibaca" : "belum dibaca";
    renderPages();
}

function removeBook(id){
   myLibrary = myLibrary.filter(element => element.bookId !== id);
   renderPages();
}

function addBookToLibrary(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus){
    let currentIndex = myLibrary.length;
    console.log(currentIndex);
    myLibrary[currentIndex] = new book(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus);
    renderPages();
};

const bookList = document.getElementById("book-list");
const addBookButton = document.getElementById("add-book-button");
const addBookDialog = document.getElementById("add-book-popup");
const submitButton = document.getElementById("submit");
const inputBookInfo = document.querySelectorAll(".addBookForm");
const inputReadStatus = document.getElementById("read-status");

addBookButton.addEventListener("click", function(){
    addBookDialog.showModal();    
});

submitButton.addEventListener("click", function(){
    event.preventDefault();
    let readStatus = inputReadStatus.checked ? "sudah dibaca" : "belum dibaca";
    let inputArr = [];
    inputBookInfo.forEach((input, index) => {inputArr[index] = input.value});
    addBookToLibrary(inputArr[0], inputArr[1], inputArr[2], inputArr[3], readStatus);
    addBookDialog.close();
});