import assert from "node:assert";
import { Book, Genre } from "../phase2_Book";
import { Bookshelf } from "../phase2_Bookshelf";
import { HttpRequest, HttpResponse } from "./framework/router";
import { readJsonFile, writeJsonFile } from "./persistence";
/**
 * The state your handlers work on. Every handler receives this state.
 *
 * Currently, just a name. In Phase 2, you can make it contain any model
 * elements you need to share across your system.
 */
export type AppService = {
	name: string;
	bookshelf: Bookshelf;
	savePath: string;
};

/**
 * Builds the service the server runs with. `start.ts` calls it
 * when the server is started. In Phase 2, load saved state from
 * disk here. Tests build their own AppService to control their state.
 *
 * @returns the service handlers will be given
 */
export async function startService(savePath = "data/bookshelf.json"): Promise<AppService> {
	//const savedPath = "data/bookshelf.json";
	const saved = await readJsonFile(savePath);
	console.log("data read:", saved);
	// reasJSON returns ok if undefined or valid, if not the load the error
	if (!saved.ok) {
		throw new Error(saved.error);
	}
	let bookshelf: Bookshelf;
	if (saved.value === undefined) {
		bookshelf = new Bookshelf([]);
	} else {
		bookshelf = loadBookshelf(saved.value);
	}

	return { name: "210-project", bookshelf: bookshelf, savePath: savePath };
}

// Project guidelines:
// "Your loader checks that the value has the shape you saved, then rebuilds the model from it through your constructors and operations.
// A file that would break the invariant should be refused with an error outcome."

// this should check if the data is in the right format etc and go from JSON to bookshelf
function loadBookshelf(data: unknown): Bookshelf {
	assert(Array.isArray(data), "must be an array");
	const books: Book[] = [];
	for (const item of data) {
		//check to make sure value is present always throw if not
		assert(typeof item === "object" && item !== null, "invalid, not book");

		assert("title" in item, "missing title");
		assert("author" in item, "missing author");
		assert("genre" in item, "missing genre");
		assert("year" in item, "missing year");
		assert("rating" in item, "missing rating");
		assert("ageCategory" in item, "missing ageCategory");
		assert("readStatus" in item, "missing readStatus");

		//check datatypes now always throw if incorrect
		assert(typeof item.title === "string" && item.title.length > 0, "malformed title");
		assert(typeof item.author === "string" && item.author.length > 0, "malformed author");
		assert(
			item.genre === "novel" ||
				item.genre === "sci-fi" ||
				item.genre === "romance" ||
				item.genre === "thriller" ||
				item.genre === "non-fiction" ||
				item.genre === "picture book",
			"malformed genre",
		);
		assert(
			typeof item.year === "number" && Number.isInteger(item.year) && 1 <= item.year && item.year <= 2026,
			"malformed year",
		);
		assert(typeof item.rating === "number" && 1 <= item.rating && item.rating <= 5, "malformed rating");
		assert(
			item.ageCategory === "child" || item.ageCategory === "teen" || item.ageCategory === "adult",
			"malformed ageCategory",
		);
		assert(
			item.readStatus === "not started" || item.readStatus === "in progress" || item.readStatus === "finished",
			"malformed readStatus",
		);
		const book = new Book(
			item.title,
			item.author,
			item.genre,
			item.year,
			item.rating,
			item.ageCategory,
			item.readStatus,
		);

		books.push(book);
	}
	return new Bookshelf(books);
}

/*
export type Category = "child" | "teen" | "adult";
export type Genre = "novel" | "sci-fi" | "romance" | "thriller" | "non-fiction" | "picture book";
export type Status = "not started" | "in progress" | "finished";
*/

// bookshelf to plain data

function bookshelfToPlainData(bookshelf: Bookshelf) {
	const shelf = bookshelf.viewBookshelf();
	return shelf.map((book) => ({
		title: book.getTitle(),
		author: book.getAuthor(),
		genre: book.getGenre(),
		year: book.getYear(),
		rating: book.getRating(),
		ageCategory: book.getAgeCategory(),
		readStatus: book.getStatus(),
	}));
}

export async function saveBookshelf(service: AppService): Promise<void> {
	const result = await writeJsonFile(service.savePath, bookshelfToPlainData(service.bookshelf));
	if (!result.ok) {
		throw new Error(result.error);
	}
}
