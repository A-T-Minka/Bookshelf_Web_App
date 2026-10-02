import assert from "node:assert";

export type Book = {
	title: string;
	author: string;
	genre: Genre;
	year: number;
	rating: number;
	ageCategory: Category;
	readStatus: Status;
};

export type Category = "child" | "teen" | "adult";
export type Genre = "novel" | "sci-fi" | "romance" | "thriller" | "non-fiction" | "picture book";
export type Status = undefined | "not started" | "in progress" | "finished";

export type BookShelf = { books: Book[] };

export function makeBook(
	title: string,
	author: string,
	genre: Genre,
	year: number,
	rating: number,
	ageCategory: Category,
	readStatus: Status,
): Book {
	assert(title.length && author.length > 0);
	assert(year >= 1 && year <= 2026);
	assert(rating >= 1 && rating <= 5);

	return {
		title: title,
		author: author,
		genre: genre,
		year: year,
		rating: rating,
		ageCategory: ageCategory,
		readStatus: readStatus,
	};
};

export function duplicateBooks(books: Book[]): boolean {
	for (let x = 0; x < books.length; x = x + 1) {
		for (let y = x + 1; y < books.length; y = y + 1) {
			if (books[x].title === books[y].title && books[x].author === books[y].author) {
				return true;
			}
		}
	}
	return false;
};

export function makeBookShelf(books: Book[]): BookShelf {
	assert(!duplicateBooks(books));

	return {
		books: books,
	};
};


// ADD AN ADDBOOK FUNCTION TO MAKE SURE INVARIANT IS PRESERVED
export function addBook(bookshelf: BookShelf, book: Book): BookShelf {
    assert(!duplicateBooks([...bookshelf.books, book]));

    return { books: [...bookshelf.books, book]};
}


export function countGenre(bookshelf: BookShelf, genre: Genre): number {
    // trust that bookshelf is made through makeBookshelf
	let n = 0;

	for (const book of bookshelf.books) {
		if (book.genre === genre) {
			n = n + 1;
		}
	}
	return n;
}

export function updateStatus(book: Book, newStatus: Status): Book {
    assert(book.readStatus !== "finished");
    
    book.readStatus = newStatus;
	return book;
};

export function selectAge(bookshelf: BookShelf, age: Category): BookShelf {
    const ageBooks = bookshelf.books.filter((book: Book) => {
        return book.ageCategory === age;
    });
    return {
        books: ageBooks
    };
};
