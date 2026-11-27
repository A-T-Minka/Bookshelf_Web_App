import { error } from "node:console";
import { Book } from "../phase2_Book";
import { Bookshelf } from "../phase2_Bookshelf";
import { type HttpRequest, type HttpResponse, type Route, respond } from "./framework/router";
import type { AppService } from "./service";
import { saveBookshelf } from "./service";
/**
 * The route table mapping routes to handlers. Routes are tried in order
 * and the first match is used. Add a row for each of your endpoints.
 */
export const routes: Route<AppService>[] = [
	{ method: "GET", pattern: "/health", handler: getHealth },
	{ method: "GET", pattern: "/books", handler: viewShelf },
	{ method: "POST", pattern: "/add", handler: addBooktoShelf },
	{ method: "PUT", pattern: "/status", handler: updateBookFromShelf },
	{ method: "GET", pattern: "/genre", handler: countBooksByGenre },
	{ method: "GET", pattern: "/age", handler: filterByAge },
	{ method: "GET", pattern: "/average", handler: averageRate },
	{ method: "DELETE", pattern: "/remove", handler: bookRemoval },
];

/**
 * An example handler: GET /health reports the service name. Replace it with
 * your own handlers. A handler checks the request, calls the model in
 * `service`, and returns a response.
 */
export function getHealth(_request: HttpRequest, service: AppService): HttpResponse {
	return respond(200, { ok: true, service: service.name });
}

// view bookshelf can't throw I THINK??? so return a straight response??
export function viewShelf(request: HttpRequest, service: AppService): HttpResponse {
	const books = service.bookshelf.viewBookshelf();
	return respond(200, books);
}

export async function addBooktoShelf(request: HttpRequest, service: AppService): Promise<HttpResponse> {
	//verifies types and then runs the rewuest
	if (typeof request.body === "object" && request.body !== null) {
		if (
			!("title" in request.body) ||
			typeof request.body.title !== "string" ||
			!("author" in request.body) ||
			typeof request.body.author !== "string"
		) {
			return respond(400, "body not valid");
		}
		if (
			!("genre" in request.body) ||
			(request.body.genre !== "novel" &&
				request.body.genre !== "sci-fi" &&
				request.body.genre !== "romance" &&
				request.body.genre !== "thriller" &&
				request.body.genre !== "non-fiction" &&
				request.body.genre !== "picture book")
		) {
			return respond(400, "body not valid");
		}
		if (
			!("year" in request.body) ||
			typeof request.body.year !== "number" ||
			!Number.isInteger(request.body.year) ||
			1 > request.body.year ||
			request.body.year > 2026
		) {
			return respond(400, "body not valid");
		}
		if (
			!("rating" in request.body) ||
			typeof request.body.rating !== "number" ||
			1 > request.body.rating ||
			request.body.rating > 5
		) {
			return respond(400, "body not valid");
		}
		if (
			!("ageCategory" in request.body) ||
			(request.body.ageCategory !== "child" &&
				request.body.ageCategory !== "teen" &&
				request.body.ageCategory !== "adult")
		) {
			return respond(400, "body not valid");
		}
		if (
			!("readStatus" in request.body) ||
			(request.body.readStatus !== "not started" &&
				request.body.readStatus !== "in progress" &&
				request.body.readStatus !== "finished")
		) {
			return respond(400, "body not valid");
		}
		let updateShelf: Bookshelf;
		try {
			const newBook = new Book(
				request.body.title,
				request.body.author,
				request.body.genre,
				request.body.year,
				request.body.rating,
				request.body.ageCategory,
				request.body.readStatus,
			);
			updateShelf = service.bookshelf.addBook(newBook);
			// service.bookshelf = updateShelf;
			// await saveBookshelf(service);
			// return respond(201, updateShelf.viewBookshelf());
		} catch (error) {
			//check for duplicate books!!!!!!!!!
			if (error instanceof Error && error.message.includes("already in shelf")) {
				return respond(409, error.message);
			}
			return respond(400, "invalid request");
		}
		service.bookshelf = updateShelf;
		try {
			await saveBookshelf(service);
		} catch {
			return respond(500, "could not save");
		}
		return respond(201, updateShelf.viewBookshelf());
	}
	return respond(400, "body not valid");
}

export async function updateBookFromShelf(request: HttpRequest, service: AppService): Promise<HttpResponse> {
	const getShelf = service.bookshelf.viewBookshelf();
	if (typeof request.body === "object" && request.body !== null) {
		// check types
		if (
			!("title" in request.body) ||
			typeof request.body.title !== "string" ||
			!("author" in request.body) ||
			typeof request.body.author !== "string" ||
			!("readStatus" in request.body) ||
			typeof request.body.readStatus !== "string" ||
			(request.body.readStatus !== "not started" &&
				request.body.readStatus !== "in progress" &&
				request.body.readStatus !== "finished")
		) {
			return respond(400, { error: "body not valid" }); //bad types
		}
		for (let x = 0; x < getShelf.length; x = x + 1) {
			if (getShelf[x].getTitle() === request.body.title && getShelf[x].getAuthor() === request.body.author) {
				let updated: Book;
				try {
					updated = getShelf[x].updateStatus(request.body.readStatus);
				} catch {
					return respond(400, { error: "status update didn't work" });
				}
				try {
					await saveBookshelf(service);
				} catch {
					return respond(500, { error: "could not save" });
				}
				return respond(200, service.bookshelf.viewBookshelf());
			}
		}
		return respond(404, { error: "book not found" }); //book is not in shelf
	}
	return respond(400, { error: "book not valid" }); //needed one more error
}

export function countBooksByGenre(request: HttpRequest, service: AppService): HttpResponse {
	const genre = request.query.genre;
	if (
		!("genre" in request.query) ||
		(genre !== "novel" &&
			genre !== "sci-fi" &&
			genre !== "romance" &&
			genre !== "thriller" &&
			genre !== "non-fiction" &&
			genre !== "picture book")
	) {
		return respond(400, { error: "not valid" });
	}
	const counted = service.bookshelf.countGenre(genre);
	return respond(200, counted);
}

export function filterByAge(request: HttpRequest, service: AppService): HttpResponse {
	const age = request.query.ageCategory;
	if (!("ageCategory" in request.query) || (age !== "child" && age !== "teen" && age !== "adult")) {
		return respond(400, { error: "not valid" });
	}
	const counted = service.bookshelf.selectAge(age);
	return respond(200, counted.viewBookshelf());
}

export function averageRate(request: HttpRequest, service: AppService): HttpResponse {
	const average = service.bookshelf.averageRating();
	return respond(200, average);
}

export async function bookRemoval(request: HttpRequest, service: AppService): Promise<HttpResponse> {
	const title = request.query.title;
	if (title === undefined) {
		return respond(400, { error: "missing the title in query" });
	}
	const update = service.bookshelf.removeBook(title);
	service.bookshelf = update;
	try {
		await saveBookshelf(service);
	} catch {
		return respond(500, { error: "didn't save" });
	}
	return respond(200, update.viewBookshelf());
}
