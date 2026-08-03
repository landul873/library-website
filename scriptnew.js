const myLibrary = [];

class book{
    constructor(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus){
        this.bookId = crypto.randomUUID();
        this.bookTitle = bookTitle;
        this.bookAuthor = bookAuthor;
        this.numberOfPage = numberOfPage;
        this.numberOfBook = numberOfBook;
        this.readStatus = readStatus;
        }
    checkLength(value, len){
        if (value.length < len) {
        alert("the input is too short.");
        return;
        }
    }
    get bookTitle() {
        return this._bookTitle;
    }

    set bookTitle(value){
        let len = 1;
        this.checkLength(value, len);
        this._bookTitle = value;
    }
    get bookAuthor() {
        return this._bookAuthor;
    }

    set bookAuthor(value){
        let len = 1;
        this.checkLength(value, len);
        this._bookAuthor = value;
    }
}

const mainProgram = {
    init: function(){
        display.handleClick();
    },
    addBookToLibrary: function(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus){
        myLibrary.push(new book(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus));
        console.log(myLibrary);
        display.renderPages();
    },
    removeBook: function(){

    },
}

const display = {
     bookContainer : document.getElementById("book-list"),
     addBookButton : document.getElementById("add-book-button"),
     addBookDialog : document.getElementById("add-book-popup"),
     submitButton : document.getElementById("submit"),
     inputBookInfo : document.querySelectorAll(".addBookForm"),
     inputReadStatus : document.getElementById("read-status"),
     submitEvent : function(){
        event.preventDefault();
        console.log("submit event sudah berhasil dijalankan")
        let readStatus = this.inputReadStatus.checked ? "sudah dibaca" : "belum dibaca";
        let inputArr = [];
        this.inputBookInfo.forEach((input, index) => {inputArr[index] = input.value});
        mainProgram.addBookToLibrary(inputArr[0], inputArr[1], inputArr[2], inputArr[3], readStatus);
        this.addBookDialog.close();
     },
     renderPages : function(){
        //remove all book-card in book-container
        this.bookContainer.replaceChildren();

        myLibrary.forEach(element => {
            let bookElement = document.createElement("div");
            bookElement.classList = "book-card";

            // add book description to book-card
            let bookDescription = `Book Title: ${element.bookTitle}, Book Author: ${element.bookAuthor}, ReadStatus: ${element.readStatus}`;
            bookElement.innerText = bookDescription;

            let removeButton = document.createElement("button");
            removeButton.innerText = "HAPUS BUKU";
            removeButton.setAttribute("onclick", `removeBook(${element.bookId})`);
            let changeReadStatusButton = document.createElement("button");
            changeReadStatusButton.innerText = "GANTI STATUS DIBACA";
            changeReadStatusButton.setAttribute("onclick", `changeStatus(${element.bookId})`);

            // add remove and change read status button to book-card
            bookElement.appendChild(removeButton);
            bookElement.appendChild(changeReadStatusButton);
            
            //add book-card to container;
            this.bookContainer.appendChild(bookElement);
        })
     },
     handleClick : function(){
        this.addBookButton.addEventListener("click", function(){
            display.addBookDialog.showModal();
        })
        this.submitButton.addEventListener("click", function(){
            console.log("submit button sudah berhasil dijalankan");
            display.submitEvent();
        })
     }
}

mainProgram.init();