import { Bookshelf } from "../phase2_Bookshelf";
import { Book, Genre} from "../phase2_Book";
import { readJsonFile } from "./persistence";
import assert from "node:assert";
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
export async function startService(): Promise<AppService> {
	await Promise.resolve(); // in Phase 2, load saved state here
	return { name: "210-project", bookshelf: new Bookshelf([]), savePath: "data/bookshelf.json" };
}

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
		assert((typeof item.title === "string") && (item.title.length > 0), "malformed title");
		assert((typeof item.author === "string") && (item.author.length > 0), "malformed author");
		assert(item.genre ===  "novel" || 
			item.genre === "sci-fi" || 
			item.genre === "romance" ||
			item.genre === "thriller" ||
			item.genre === "non-fiction" ||
			item.genre === "picture book", "malformed genre");
		assert((typeof item.year === "number") && (1 <= item.year) && (item.year <= 2026), "malformed year");
		assert((typeof item.rating === "number") && (1 <= item.rating) && (item.rating <= 5), "malformed rating");
		assert(item.ageCategory === "child" || item.ageCategory === "teen" || item.ageCategory === "adult", "malformed ageCategory");
		assert(item.readStatus === "not started" || item.readStatus === "in progress" || item.readStatus === "finished", "malformed readStatus");
			const book = new Book(item.title, item.author, item.genre, item.year, item.rating, item.ageCategory, item.readStatus);

			books.push(book);
		} return new Bookshelf(books);
} 

/*
export type Category = "child" | "teen" | "adult";
export type Genre = "novel" | "sci-fi" | "romance" | "thriller" | "non-fiction" | "picture book";
export type Status = "not started" | "in progress" | "finished";
*/