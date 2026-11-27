import assert from "node:assert";

export type Category = "child" | "teen" | "adult";
export type Genre = "novel" | "sci-fi" | "romance" | "thriller" | "non-fiction" | "picture book";
export type Status = "not started" | "in progress" | "finished";

export class Book {
	private title: string;
	private author: string;
	private genre: Genre;
	private year: number;
	private rating: number;
	private ageCategory: Category;
	private readStatus: Status;

	constructor(
		title: string,
		author: string,
		genre: Genre,
		year: number,
		rating: number,
		ageCategory: Category,
		readStatus: Status,
	) {
		assert(title.length > 0, "title must be included");
		assert(author.length > 0, "author must be included");
		assert(year >= 1 && year <= 2026, "year must be within range 1-2026");
		assert(rating >= 1 && rating <= 5, "rating must be between 1 and 5 inclusive");

		this.title = title;
		this.author = author;
		this.genre = genre;
		this.year = year;
		this.rating = rating;
		this.ageCategory = ageCategory;
		this.readStatus = readStatus;
	}

	updateStatus(newStatus: Status): Book {
		assert(this.readStatus !== "finished", "cannot change the status of a finished book");

		return new Book(
			(this.title = this.title),
			(this.author = this.author),
			(this.genre = this.genre),
			(this.year = this.year),
			(this.rating = this.rating),
			(this.ageCategory = this.ageCategory),
			(this.readStatus = newStatus),
		);
	}

	/*
    need a way to access title and author for checking duplicate books so will make get methods
    */
	getTitle(): string {
		return this.title;
	}

	getAuthor(): string {
		return this.author;
	}

	getYear(): number {
		return this.year;
	}

	getRating(): number {
		return this.rating;
	}

	getGenre(): Genre {
		return this.genre;
	}

	getAgeCategory(): Category {
		return this.ageCategory;
	}
	// add getStatus
	getStatus(): Status {
		return this.readStatus;
	}
}
