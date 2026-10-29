import { describe, expect, test } from "vitest";
import { Book } from "../src/phase2_Book";
import { Bookshelf } from "../src/phase2_Bookshelf";
import { dispatch, type HttpRequest, type HttpResponse, type Route, respond } from "../src/server/framework/router";
import { routes } from "../src/server/routes";
import { AppService } from "../src/server/service";

const greenEggs: Book = new Book("Green Eggs and Ham", "Doctor Seuss", "picture book", 1960, 3, "child", "not started");

const prideAndPrejudice: Book = new Book(
	"Pride and Prejudice",
	"Jane Austen",
	"romance",
	1813,
	4,
	"adult",
	"not started",
);

const anneOfAvonlea: Book = new Book(
	"Anne of Avonlea",
	"Lucy Maud Montgomery",
	"novel",
	1909,
	4,
	"teen",
	"not started",
);

const anneOfGreenGables: Book = new Book(
	"Anne of Green Gables",
	"Lucy Maud Montgomery",
	"novel",
	1908,
	3,
	"teen",
	"not started",
);

// test the viewshelf thing which uses
describe("viewShelf", () => {
	test(" GET /books lets you view the shelf", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test.json",
		};

		const response = await dispatch(routes, service, "GET", "/books", undefined);
		expect(response.status).to.equal(200); //there is no other possible error code for this one
		expect(response.body).to.deep.equal([greenEggs, anneOfAvonlea]);
	});
});

describe("addBooktoShelf", () => {
	test(" POST /books lets you adda book to the shelf", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea]);
		const prideAndPrejudice: Book = new Book(
			"Pride and Prejudice",
			"Jane Austen",
			"romance",
			1813,
			4,
			"adult",
			"not started",
		);
		const service: AppService = {
			name: "test addbook",
			bookshelf: bookshelf,
			savePath: "test2.json",
		};

		const response = await dispatch(routes, service, "POST", "/add", prideAndPrejudice);
		expect(response.status).to.equal(201);
		expect(response.body).to.deep.equal([greenEggs, anneOfAvonlea, prideAndPrejudice]);
	});

	test(" POST /books throws if book is already on shelf", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea]);

		const service: AppService = {
			name: "test addbook",
			bookshelf: bookshelf,
			savePath: "test3.json",
		};

		const response = await dispatch(routes, service, "POST", "/add", greenEggs);
		expect(response.status).to.equal(409);
		expect(response.body).to.equal("already in shelf");
	});
});

describe("updateBookFromShelf", () => {
	test(" PUT /status lets you change the status of a book", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, prideAndPrejudice]);
		const service: AppService = {
			name: "test update book from shelf",
			bookshelf: bookshelf,
			savePath: "test4.json",
		};

		const response = await dispatch(routes, service, "PUT", "/status", {title: prideAndPrejudice.getTitle(), author: prideAndPrejudice.getAuthor(), readStatus: "in progress"});
		expect(response.status).to.equal(200); //there is no other possible error code for this one
		expect(prideAndPrejudice.getStatus()).to.equal("in progress");
	});

    test(" PUT /status lets you change the status of a book", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea]);
		const service: AppService = {
			name: "test update book from shelf",
			bookshelf: bookshelf,
			savePath: "test4.json",
		};

		const response = await dispatch(routes, service, "PUT", "/status", {title: prideAndPrejudice.getTitle(), author: prideAndPrejudice.getAuthor(), readStatus: "in progress"});
		expect(response.status).to.equal(404); //there is no other possible error code for this one
		expect(response.body).to.equal("book not found");
	});

        test(" PUT /status lets you change the status of a book", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, prideAndPrejudice]);
		const service: AppService = {
			name: "test update book from shelf",
			bookshelf: bookshelf,
			savePath: "test4.json",
		};

		const response = await dispatch(routes, service, "PUT", "/status", {title: prideAndPrejudice.getTitle(), author: 303, readStatus: "in progress"});
		expect(response.status).to.equal(400); //there is no other possible error code for this one
		expect(response.body).to.equal("body not valid");
	});
});