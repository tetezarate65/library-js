const myLibrary = [];

function Book(id, title, author, pages, read) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const id = crypto.randomUUID();
    const book = new Book(id, title, author, pages, read);
    myLibrary.push(book);
}


function printLibrary() {
    const libraryDiv = document.getElementById('library');
    libraryDiv.innerHTML = '';

    const table = document.createElement('table');
    table.classList.add('book-table');
    const thead = table.createTHead();

    const headerRow = thead.insertRow();
    ['Title', 'Author', 'Pages', 'Read', 'Remove'].forEach(headerText => {
        const th = document.createElement('th');
        th.textContent = headerText;
        headerRow.appendChild(th);
    });

    const tbody = table.createTBody();

    myLibrary.forEach(book => {
        const bookRow = tbody.insertRow();
        bookRow.classList.add('book');
        bookRow.setAttribute('data-id', book.id);
        Object.values(book).forEach((value, index) => {
            if (index === 0) return; // Skip ID
            const td = bookRow.insertCell();
            if (index === 4) { // Read status
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = value;
                checkbox.addEventListener('change', () => {
                    book.read = checkbox.checked;
                });
                td.appendChild(checkbox);
            }
            else {
                td.textContent = value;
            }
            bookRow.appendChild(td);
        });
        const td = bookRow.insertCell();
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => {
            const bookIndex = myLibrary.findIndex(b => b.id === book.id);
            if (bookIndex > -1) {
                myLibrary.splice(bookIndex, 1);
                printLibrary();
            }
        });
        td.appendChild(removeBtn);

    });
    libraryDiv.appendChild(table);
}

// Event handlers

document.getElementById('add-book-btn').addEventListener('click', (e) => {
    document.getElementById('book-display-dialog').style.display = 'block';
});

document.getElementById('cancel-btn').addEventListener('click', (e) => {
    document.getElementById('book-display-dialog').style.display = 'none';
});

document.getElementById('book-display-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;
    addBookToLibrary(title, author, pages, read);
    document.getElementById('book-display-dialog').style.display = 'none';
    e.target.reset();
    alert('Book added to library!');
});

document.getElementById('see-library-btn').addEventListener('click', (e) => {
    printLibrary();
});