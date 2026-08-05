let myLibrary = [];

class book{
    constructor(bookTitle, bookAuthor, numberOfPage, numberOfBook, readStatus){
        this.bookId = crypto.randomUUID();
        this.bookTitle = bookTitle;
        this.bookAuthor = bookAuthor;
        this.numberOfPage = numberOfPage;
        this.numberOfBook = numberOfBook;
        this.readStatus = readStatus;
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
    removeBook: function(id){
        myLibrary = myLibrary.filter(element => element.bookId !== id);
        display.renderPages();
    },
    changeStatus: function(id){
        let book = myLibrary.find(element => element.bookId === id);
        console.log(book);
        book.readStatus = book.readStatus === "belum dibaca" ? "sudah dibaca" : "belum dibaca";
        display.renderPages();
    },
    checkInput: function(inputArr){
        let isFilled;
        display.inputBookInfo.forEach((input, index) => {
            console.log(input.value);
            if (input.value === ""){
                isFilled = true;
            }
            inputArr[index] = input.value;
        });
        return isFilled;
    },
    viewBookInfo: function(id){
        let book = myLibrary.find(element => element.bookId === id);
        console.log(book);
        let bookArr = [book.bookTitle, book.bookAuthor, book.numberOfPage, book.numberOfBook, book.readStatus];
        display.renderDialog(bookArr,id);
    },
    changeBookInfo : function(id){
        let book = myLibrary.find(element => element.bookId === id);
        let bookArr = [book.bookTitle, book.bookAuthor, book.numberOfPage, book.numberOfBook, book.readStatus];
        display.viewBookDialog.close();
        display.addBookDialog.showModal();
        display.inputBookInfo.forEach((input,index) => {
            console.log(input.value);
            input.value = bookArr[index];
        });
        this.removeBook(id);
    },
}

const display = {
     bookContainer : document.getElementById("book-list"),
     addBookButton : document.getElementById("add-book-button"),
     addBookDialog : document.getElementById("add-book-popup"),
     viewBookDialog : document.getElementById("view-book-popup"),
     submitButton : document.getElementById("submit"),
     inputBookInfo : document.querySelectorAll(".addBookForm"),
     inputReadStatus : document.getElementById("read-status"),
     fieldSet : document.getElementById("read-status-fieldset"),
     submitEvent : function(){
        event.preventDefault();
        console.log("submit event sudah berhasil dijalankan")
        let readStatus = this.inputReadStatus.checked ? "sudah dibaca" : "belum dibaca";
        let inputArr = [];
        let isFilled = mainProgram.checkInput(inputArr);
        console.log(isFilled);
        if(isFilled){
            alert("ISIAN TIDAK BOLEH KOSONG!!");
            console.log("seleksi true");
            return;
        }
        console.log("default")
        mainProgram.addBookToLibrary(inputArr[0], inputArr[1], inputArr[2], inputArr[3], readStatus);
        this.addBookDialog.close();
     },
     renderDialog: function(Arr, id){
        this.viewBookDialog.replaceChildren();
        this.viewBookDialog.showModal();

        const container = document.createElement("div");
        let bookDescription1 = document.createElement("p");
        let bookDescription2 = document.createElement("p");
        let bookDescription3 = document.createElement("p");
        let bookDescription4 = document.createElement("p");
        let bookDescription5 = document.createElement("p");
        const backButton = document.createElement("button");
        const ChangeBookInfoButton = document.createElement("button")

        backButton.innerText = "KEMBALI";
        backButton.setAttribute("onclick", `display.viewBookDialog.close()`);
        ChangeBookInfoButton.innerText = "UBAH INFO BUKU";
        ChangeBookInfoButton.setAttribute("onclick", `mainProgram.changeBookInfo("${id}")`);
        bookDescription1.innerText = `Judul Buku: ${Arr[0]}`;
        bookDescription2.innerText = `Penulis Buku: ${Arr[1]}`;
        bookDescription3.innerText = `Jumlah halaman: ${Arr[2]}`;
        bookDescription4.innerText = `ISBN: ${Arr[3]}`;
        bookDescription5.innerText = `status: ${Arr[4]}`; 
        
        container.append(bookDescription1,bookDescription2,bookDescription3,bookDescription4,bookDescription5);
        this.viewBookDialog.appendChild(container);
        this.viewBookDialog.appendChild(ChangeBookInfoButton);
        this.viewBookDialog.appendChild(backButton);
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
            removeButton.setAttribute("onclick", `mainProgram.removeBook("${element.bookId}")`);
            let changeReadStatusButton = document.createElement("button");
            changeReadStatusButton.innerText = "GANTI STATUS DIBACA";
            changeReadStatusButton.setAttribute("onclick", `mainProgram.changeStatus("${element.bookId}")`);
            let viewBookInfoButton = document.createElement("button");
            viewBookInfoButton.innerText = "LIHAT INFO BUKU";
            viewBookInfoButton.setAttribute("onclick", `mainProgram.viewBookInfo("${element.bookId}")`);

            // add remove and change read status button to book-card
            bookElement.appendChild(removeButton);
            bookElement.appendChild(changeReadStatusButton);
            bookElement.appendChild(viewBookInfoButton);
            
            //add book-card to container;
            this.bookContainer.appendChild(bookElement);
        })
     },
     clearInput : function(){
        this.inputBookInfo.forEach(input => {
            console.log(input.value);
            input.value = "";
        });
        this.inputReadStatus.value = 'on';
     },
     handleClick : function(){
        this.addBookButton.addEventListener("click", function(){
            display.clearInput();
            display.addBookDialog.showModal();
        });
        this.submitButton.addEventListener("click", function(){
            console.log("submit button sudah berhasil dijalankan");
            display.submitEvent();
        });
     }
}

mainProgram.init();