import { describe, expect, test } from "vitest";
import { Book } from "../src/phase2_Book";
import { Bookshelf } from "../src/phase2_Bookshelf";
import { dispatch, type HttpRequest, type HttpResponse, type Route, respond } from "../src/server/framework/router";
import { readJsonFile } from "../src/server/persistence";
import { routes } from "../src/server/routes";
import { AppService, startService } from "../src/server/service";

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
		const reload = await startService(service.savePath);
		const reloadedBooks = reload.bookshelf.viewBookshelf();
		expect(reloadedBooks).to.deep.equal([greenEggs, anneOfAvonlea, prideAndPrejudice]);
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

		const response = await dispatch(routes, service, "PUT", "/status", {
			title: prideAndPrejudice.getTitle(),
			author: prideAndPrejudice.getAuthor(),
			readStatus: "in progress",
		});
		expect(response.status).to.equal(200);
		const booksAfter = service.bookshelf.viewBookshelf();
		expect(booksAfter.some((b) => b.getTitle() === "Pride and Prejudice")).to.equal(true);
		expect(prideAndPrejudice.getStatus()).to.equal("in progress");
		expect(service.bookshelf.viewBookshelf()[2].getStatus()).to.deep.equal("in progress"); //double check save
		const saved = await readJsonFile(service.savePath);
		console.log(saved);

		const reload = await startService(service.savePath);

		console.log("reload path:", reload.savePath);
		const reloadedBook = reload.bookshelf.viewBookshelf().find((b) => b.getTitle() === "Pride and Prejudice");
		expect(reloadedBook?.getStatus()).to.equal("in progress");
	});

	test(" PUT /status lets you change the status of a book", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea]);
		const service: AppService = {
			name: "test update book from shelf",
			bookshelf: bookshelf,
			savePath: "test5.json",
		};

		const response = await dispatch(routes, service, "PUT", "/status", {
			title: prideAndPrejudice.getTitle(),
			author: prideAndPrejudice.getAuthor(),
			readStatus: "in progress",
		});
		expect(response.status).to.equal(404); //there is no other possible error code for this one
		expect(response.body).to.equal("book not found");
	});

	test(" PUT /status lets you change the status of a book", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, prideAndPrejudice]);
		const service: AppService = {
			name: "test update book from shelf",
			bookshelf: bookshelf,
			savePath: "test6.json",
		};

		const response = await dispatch(routes, service, "PUT", "/status", {
			title: prideAndPrejudice.getTitle(),
			author: 303,
			readStatus: "in progress",
		});
		expect(response.status).to.equal(400); //there is no other possible error code for this one
		expect(response.body).to.equal("body not valid");
	});
});

describe("countGenre", () => {
	test(" GET /genre gives you number of books of genre", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test7.json",
		};

		const response = await dispatch(routes, service, "GET", "/genre?genre=novel", undefined);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal(2);
	});

	test(" GET /genre gives you 0 when no books of genre", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test8.json",
		};

		const response = await dispatch(routes, service, "GET", "/genre?genre=thriller", undefined);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal(0);
	});

	test(" GET /genre gives you error when invalid genre", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test9.json",
		};

		const response = await dispatch(routes, service, "GET", "/genre?genre=345", undefined);
		expect(response.status).to.equal(400);
		expect(response.body).to.deep.equal("not valid");
	});
});

describe("filterBooksByAge", () => {
	test(" GET /age gives you books of age category given age is teen", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test10.json",
		};

		const response = await dispatch(routes, service, "GET", "/age?ageCategory=teen", undefined);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal({ books: [anneOfAvonlea, anneOfGreenGables] });
	});

	test(" GET /age gives you books of age category given age is adult", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables, prideAndPrejudice]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test11.json",
		};

		const response = await dispatch(routes, service, "GET", "/age?ageCategory=adult", undefined);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal({ books: [prideAndPrejudice] });
	});

	test(" GET /age gives you books of age category given age is child", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test12.json",
		};

		const response = await dispatch(routes, service, "GET", "/age?ageCategory=child", undefined);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal({ books: [greenEggs] });
	});

	test(" GET /age gives you empty bookshelf if no books of age category found", async () => {
		const bookshelf = new Bookshelf([anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test13.json",
		};

		const response = await dispatch(routes, service, "GET", "/age?ageCategory=child", undefined);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal({ books: [] });
	});

	test(" GET /age gives you error if invalid age", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test14.json",
		};

		const response = await dispatch(routes, service, "GET", "/age?ageCategory=pickle", undefined);
		expect(response.status).to.equal(400);
		expect(response.body).to.deep.equal("not valid");
	});
});

describe("average rating", () => {
	test(" GET /average gives you the average rating", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test.json",
		};

		const response = await dispatch(routes, service, "GET", "/average", undefined);
		expect(response.status).to.equal(200); //there is no other possible code here because if no books it is zero
		expect(response.body).to.deep.equal(3.5);
	});

	test(" GET /average gives you 0 when no books", async () => {
		const bookshelf = new Bookshelf([]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test.json",
		};

		const response = await dispatch(routes, service, "GET", "/average", undefined);
		expect(response.status).to.equal(200); //there is no other possible code here because if no books it is zero
		expect(response.body).to.deep.equal(0);
	});
});

describe("delete books", () => {
	test(" DELETE /remove removes a book", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test7.json",
		};

		const response = await dispatch(
			routes,
			service,
			"DELETE",
			"/remove?title=Green%20Eggs%20and%20Ham",
			"Green Eggs and Ham",
		);
		expect(response.status).to.equal(200);
		expect(response.body).to.deep.equal({ books: [anneOfAvonlea, anneOfGreenGables] });
	});

	test(" DELETE /remove gives you a message if book not in shelf", async () => {
		const bookshelf = new Bookshelf([greenEggs, anneOfAvonlea, anneOfGreenGables]);
		const service: AppService = {
			name: "test viewshelf",
			bookshelf: bookshelf,
			savePath: "test7.json",
		};

		const response = await dispatch(
			routes,
			service,
			"DELETE",
			"/remove",
			"Green Eggs and Ham",
		);
		expect(response.status).to.equal(400);
		expect(response.body).to.deep.equal("missing the title in query");
	});
});
