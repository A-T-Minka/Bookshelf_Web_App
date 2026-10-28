import { Book } from "../phase2_Book";
import { type HttpRequest, type HttpResponse, type Route, respond } from "./framework/router";
import type { AppService } from "./service";

/**
 * The route table mapping routes to handlers. Routes are tried in order
 * and the first match is used. Add a row for each of your endpoints.
 */
export const routes: Route<AppService>[] = [
	{ method: "GET", pattern: "/health", handler: getHealth },
	{ method: "GET", pattern: "/books", handler: viewShelf },
	{ method: "POST", pattern: "/add", handler: addBooktoShelf },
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

export function addBooktoShelf(request: HttpRequest, service: AppService): HttpResponse {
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
			typeof request.body.year !== "number" || !Number.isInteger(request.body.year) || 1 > request.body.year ||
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
			const updateShelf = service.bookshelf.addBook(newBook);
			return respond(201, updateShelf.viewBookshelf());
		} catch (error) {
			//check for duplicate books!!!!!!!!!
			if (error instanceof Error && error.message.includes("already in shelf")) {
				return respond(409, error.message);
			}
			return respond(400, "invalid request");
		}
	}
	return respond(400, "body not valid");
}
