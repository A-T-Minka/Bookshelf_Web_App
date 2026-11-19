import assert from "node:assert";
import { Book } from "./phase2_Book";

export type Category = "child" | "teen" | "adult";
export type Genre = "novel" | "sci-fi" | "romance" | "thriller" | "non-fiction" | "picture book";
export type Status = "not started" | "in progress" | "finished";

/*
Collection Invariant:
- No duplicate books in the bookshelf
- Two books are considered duplicates if they have both the same title and same author
*/

export class Bookshelf {
	private books: Book[];

	// makes copy of the books so that collection isn't changed by external changes to array
	constructor(books: Book[]) {
		assert(!this.duplicateBooks(books), "cannot have duplicate books in a bookshelf");
		this.books = [...books];
	}

	private duplicateBooks(books: Book[]): boolean {
		for (let x = 0; x < books.length; x = x + 1) {
			for (let y = x + 1; y < books.length; y = y + 1) {
				if (books[x].getTitle() === books[y].getTitle() && books[x].getAuthor() === books[y].getAuthor()) {
					return true;
				}
			}
		}
		return false;
	}

	addBook(book: Book): Bookshelf {
		const newBooks = [...this.books, book];
		assert(!this.duplicateBooks(newBooks), "already in shelf");

		return new Bookshelf(newBooks);
	}

	viewBookshelf(): Book[] {
		return [...this.books];
	}

	countGenre(genre: Genre): number {
		let n = 0;
		for (const book of this.books) {
			if (book.getGenre() === genre) {
				n = n + 1;
			}
		}
		return n;
	}

	selectAge(age: Category): Bookshelf {
		const ageBooks = this.books.filter((book: Book) => {
			return book.getAgeCategory() === age;
		});
		return new Bookshelf(ageBooks);
	}

	averageRating(): number {
		const ratings = this.books.map((b: Book) => b.getRating());
		if (ratings.length === 0) {
			return 0;
		}
		const sum = ratings.reduce((acc, rating) => acc + rating, 0);
		const average = sum / ratings.length;

		return average;
	}

	removeBook(title: string): Bookshelf {
		const titles = this.books.map((b) => {
			return b.getTitle();
		});
		const found = titles.find((titleOfBook) => titleOfBook === title);

		if (found === undefined) {
			return new Bookshelf(this.books);
		}
		const remaining = this.books.filter((b) => b.getTitle() !== title);
		return new Bookshelf(remaining);
	}
}
