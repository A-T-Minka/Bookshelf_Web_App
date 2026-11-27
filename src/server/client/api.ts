import type { Result } from "@ubccpsc/210-toolkit/core";
import { isNumber } from "chart.js/helpers";

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

// crete interface to work with the JSON because it won't hold my book methods :(
export type Category = "child" | "teen" | "adult";
export type Genre = "novel" | "sci-fi" | "romance" | "thriller" | "non-fiction" | "picture book";
export type Status = "not started" | "in progress" | "finished";

export interface BookData {
	title: string;
	author: string;
	genre: Genre;
	year: number;
	rating: number;
	ageCategory: Category;
	readStatus: Status;
}

export function isCategory(x: unknown): x is Category {
	return x === "child" || x === "teen" || x === "adult";
}

export function isGenre(x: unknown): x is Genre {
	return (
		x === "novel" ||
		x === "sci-fi" ||
		x === "romance" ||
		x === "thriller" ||
		x === "non-fiction" ||
		x === "picture book"
	);
}

export function isStatus(x: unknown): x is Status {
	return x === "not started" || x === "in progress" || x === "finished";
}

// validate data beofre it is displayed (or exits the server)
function isBook(x: unknown): x is BookData {
	if (typeof x !== "object" || x === null) {
		return false;
	}
	const b = x as Record<string, unknown>;
	if (typeof b.title !== "string") {
		return false;
	}
	if (typeof b.author !== "string") {
		return false;
	}
	if (isGenre(b.genre) === false) {
		return false;
	}
	if (typeof b.year !== "number") {
		return false;
	}
	if (typeof b.rating !== "number") {
		return false;
	}
	if (isCategory(b.ageCategory) === false) {
		return false;
	}
	if (isStatus(b.readStatus) === false) {
		return false;
	}
	return true;
}

export function isBookshelf(x: unknown): x is BookData[] {
	if (Array.isArray(x) && x.every(isBook)) {
		return true;
	}
	return false;
}

async function bodyOf(response: Response): Promise<unknown> {
	try {
		return await response.json();
	} catch {
		return undefined;
	}
}

function failMessage(status: number, body: unknown): string {
	if (typeof body === "object" && body !== null && "error" in body && typeof body.error === "string") {
		return body.error;
	}
	return "the book service answered with the status: " + status;
}

// pass in the fetch, the url, optional parameter so can use stuff other than GET
async function sendJson(fetchLike: FetchLike, url: string, init?: RequestInit): Promise<Result<unknown, string>> {
	try {
		const response = await fetchLike(url, init);
		// get the body from the response wich fetches the data from the url (like a pipeline in R kinda)
		const body = await bodyOf(response);
		if (response.ok === false) {
			// TURN INTO RESULTTTTT TYPEEEEE
			return { ok: false, error: failMessage(response.status, body) };
		}
		return { ok: true, value: body };
	} catch (error) {
		return { ok: false, error: "couldn't rach book server:" + String(error) };
	}
}

// this should allow my user to GET THE BOOKSSSSS

export async function getBooks(fetchLike: FetchLike): Promise<Result<BookData[], string>> {
	const body = await sendJson(fetchLike, "books");
	if (body.ok === false) {
		return body;
	}
	if (isBookshelf(body.value) === false) {
		return { ok: false, error: "bad format" };
	}
	return { ok: true, value: body.value };
}

export async function addBook(fetchLike: FetchLike, book: BookData): Promise<Result<BookData[], string>> {
	const body = await sendJson(fetchLike, "add", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(book),
	});
	if (body.ok === false) {
		return body;
	}
	if (isBookshelf(body.value) === false) {
		return { ok: false, error: "bad format" };
	}
	return { ok: true, value: body.value };
}

export async function genreCount(fetchLike: FetchLike, genre: Genre): Promise<Result<Number, string>> {
	const body = await sendJson(fetchLike, "genre?genre=" + encodeURIComponent(genre));
	if (body.ok === false) {
		return body;
	}
	if (typeof body.value !== "number") {
		return { ok: false, error: "server produces non-number count" };
	}
	return { ok: true, value: Number(body.value) };
}

export async function selectAge(fetchLike: FetchLike, category: Category): Promise<Result<BookData[], string>> {
	const body = await sendJson(fetchLike, "age?ageCategory=" + encodeURIComponent(category));

	if (body.ok === false) {
		return body;
	}
	if (!isBookshelf(body.value)) {
		return { ok: false, error: "server produces non-list body" };
	}
	return { ok: true, value: body.value };
}

export async function removeBook(fetchLike: FetchLike, title: string): Promise<Result<BookData[], string>> {
	const body = await sendJson(fetchLike, "remove?title=" + encodeURIComponent(title), {
		method: "DELETE",
	});
	if (body.ok === false) {
		return body;
	}
	if (!Array.isArray(body.value)) {
		return { ok: false, error: "bad format" };
	}
	return { ok: true, value: body.value as BookData[] };
}

export async function updateStatus(
	fetchLike: FetchLike,
	title: string,
	author: string,
	status: Status,
): Promise<Result<BookData[], string>> {
	const body = await sendJson(fetchLike, "status", {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ title: title, author: author, readStatus: status }),
	});

	if (body.ok === false) {
		return body;
	}
	if (!isBookshelf(body.value)) {
		return { ok: false, error: "bad format" };
	}
	return { ok: true, value: body.value };
}

export async function averageGet(fetchLike: FetchLike): Promise<Result<number, string>> {
	const body = await sendJson(fetchLike, "average");
	if (body.ok === false) {
		return body;
	}
	if (typeof body.value !== "number") {
		return { ok: false, error: "body not a number value" };
	}
	return { ok: true, value: body.value };
}
