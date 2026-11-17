// import { describe, expect, test } from "vitest";
// import {
// 	addBook,
// 	Book,
// 	BookShelf,
// 	countGenre,
// 	duplicateBooks,
// 	makeBook,
// 	makeBookShelf,
// 	selectAge,
// 	updateStatus,
// } from "../src/phase1";

// const greenEggs: Book = {
// 	title: "Green Eggs and Ham",
// 	author: "Doctor Seuss",
// 	genre: "picture book",
// 	year: 1960,
// 	rating: 3,
// 	ageCategory: "child",
// 	readStatus: "not started",
// };

// const prideAndPrejudice: Book = {
// 	title: "Pride and Prejudice",
// 	author: "Jane Austen",
// 	genre: "romance",
// 	year: 1813,
// 	rating: 4,
// 	ageCategory: "adult",
// 	readStatus: "not started",
// };

// const anneOfAvonlea: Book = {
// 	title: "Anne of Avonlea",
// 	author: "Lucy Maud Montgomery",
// 	genre: "novel",
// 	year: 1909,
// 	rating: 4,
// 	ageCategory: "teen",
// 	readStatus: "not started",
// };

// const anneOfGreenGables: Book = {
// 	title: "Anne of Green Gables",
// 	author: "Lucy Maud Montgomery",
// 	genre: "novel",
// 	year: 1908,
// 	rating: 3,
// 	ageCategory: "teen",
// 	readStatus: "not started",
// };

// describe("makeBook", () => {
// 	test("make a valid book", () => {
// 		expect(makeBook("Green Eggs and Ham", "Doctor Seuss", "picture book", 1960, 3, "child", "not started")).toEqual({
// 			title: "Green Eggs and Ham",
// 			author: "Doctor Seuss",
// 			genre: "picture book",
// 			year: 1960,
// 			rating: 3,
// 			ageCategory: "child",
// 			readStatus: "not started",
// 		});
// 	});

// 	test("invalid book", () => {
// 		expect(() =>
// 			makeBook("Green Eggs and Ham", "Doctor Seuss", "picture book", 1960, 400, "child", "not started"),
// 		).toThrow();
// 	});

// 	test("check year edge cases", () => {
// 		expect(makeBook("London Falling", "Patrick Keefe", "thriller", 2026, 3, "adult", "not started")).toEqual({
// 			title: "London Falling",
// 			author: "Patrick Keefe",
// 			genre: "thriller",
// 			year: 2026,
// 			rating: 3,
// 			ageCategory: "adult",
// 			readStatus: "not started",
// 		});
// 	});

// 	test("invalid year", () => {
// 		expect(() =>
// 			makeBook("Green Eggs and Ham", "Doctor Seuss", "picture book", 3000, 4, "child", "not started"),
// 		).toThrow();
// 	});

// 	test("invalid rating", () => {
// 		expect(() =>
// 			makeBook("Green Eggs and Ham", "Doctor Seuss", "picture book", 1960, 0, "child", "not started"),
// 		).toThrow();
// 	});

// 	test("no author", () => {
// 		expect(() => makeBook("Green Eggs and Ham", "", "picture book", 1960, 0, "child", "not started")).toThrow();
// 	});

// 	test("no title", () => {
// 		expect(() => makeBook("", "Doctor Seuss", "picture book", 1960, 0, "child", "not started")).toThrow();
// 	});
// });

// describe("duplicateBooks", () => {
// 	test("check valid lists", () => {
// 		expect(duplicateBooks([greenEggs, anneOfAvonlea])).toEqual(false);
// 	});

// 	test("invalid lists", () => {
// 		expect(duplicateBooks([anneOfAvonlea, anneOfAvonlea])).toEqual(true);
// 	});

// 	test("check valid lists with same author", () => {
// 		expect(duplicateBooks([anneOfGreenGables, anneOfAvonlea])).toEqual(false);
// 	});

// 	test("empty array", () => {
// 		expect(duplicateBooks([])).toEqual(false);
// 	});
// });

// describe("makeBookshelf", () => {
// 	test("check valid bookshelf", () => {
// 		expect(makeBookShelf([greenEggs, anneOfAvonlea])).toEqual({ books: [greenEggs, anneOfAvonlea] });
// 	});

// 	test("invalid lists", () => {
// 		expect(() => makeBookShelf([anneOfAvonlea, anneOfAvonlea])).toThrow();
// 	});

// 	test("check valid bookshelf with no books", () => {
// 		expect(makeBookShelf([])).toEqual({ books: [] });
// 	});
// });

// describe("addBook", () => {
// 	test("make valid bookshelf with additional book", () => {
// 		expect(addBook({ books: [anneOfAvonlea, anneOfGreenGables] }, greenEggs)).toEqual({
// 			books: [anneOfAvonlea, anneOfGreenGables, greenEggs],
// 		});
// 	});

// 	test("throw error with duplicate book", () => {
// 		expect(() => addBook({ books: [anneOfAvonlea, anneOfGreenGables] }, anneOfAvonlea)).toThrow();
// 	});

// 	test("add book to empty bookshelf", () => {
// 		expect(addBook({ books: [] }, greenEggs)).toEqual({
// 			books: [greenEggs],
// 		});
// 	});

// 	test("show that creates new bookshelf by mutation", () => {
// 		const bookshelf: BookShelf = {
// 			books: [greenEggs],
// 		};
// 		addBook(bookshelf, anneOfAvonlea);

// 		expect(bookshelf).toEqual({
// 			books: [greenEggs],
// 		});
// 	});
// });

// describe("countGenre", () => {
// 	test("none in genre", () => {
// 		expect(countGenre({ books: [greenEggs, anneOfAvonlea] }, "romance")).toEqual(0);
// 	});

// 	test("one in genre", () => {
// 		expect(countGenre({ books: [greenEggs, anneOfAvonlea] }, "novel")).toEqual(1);
// 	});

// 	test("all in genre", () => {
// 		expect(countGenre({ books: [anneOfGreenGables, anneOfAvonlea] }, "novel")).toEqual(2);
// 	});

// 	test("empty bookshelf", () => {
// 		expect(countGenre({ books: [] }, "novel")).toEqual(0);
// 	});

// 	test("more than two", () => {
// 		expect(countGenre({ books: [prideAndPrejudice, anneOfAvonlea, anneOfGreenGables] }, "novel")).toEqual(2);
// 	});
// });

// describe("updateStatus", () => {
// 	test("different status", () => {
// 		expect(updateStatus(anneOfAvonlea, "in progress")).toEqual({
// 			title: "Anne of Avonlea",
// 			author: "Lucy Maud Montgomery",
// 			genre: "novel",
// 			year: 1909,
// 			rating: 4,
// 			ageCategory: "teen",
// 			readStatus: "in progress",
// 		});
// 	});
// 	test("same status", () => {
// 		expect(updateStatus(anneOfGreenGables, "not started")).toEqual({
// 			title: "Anne of Green Gables",
// 			author: "Lucy Maud Montgomery",
// 			genre: "novel",
// 			year: 1908,
// 			rating: 3,
// 			ageCategory: "teen",
// 			readStatus: "not started",
// 		});
// 	});
// 	test("invalid status change", () => {
// 		expect(() =>
// 			updateStatus(
// 				{
// 					title: "Anne of Avonlea",
// 					author: "Lucy Maud Montgomery",
// 					genre: "novel",
// 					year: 1909,
// 					rating: 4,
// 					ageCategory: "teen",
// 					readStatus: "finished",
// 				},
// 				"in progress",
// 			),
// 		).toThrow();
// 	});
// 	test("changes original book!!! does not make new book!!", () => {
// 		const book1: Book = {
// 			title: "1984",
// 			author: "George Orwell",
// 			genre: "thriller",
// 			year: 1949,
// 			rating: 5,
// 			ageCategory: "adult",
// 			readStatus: "not started",
// 		};
// 		updateStatus(book1, "in progress");
// 		expect(book1.readStatus).toEqual("in progress");
// 	});
// });

// describe("selectAge", () => {
// 	test("one book with right age", () => {
// 		expect(selectAge({ books: [anneOfAvonlea, anneOfGreenGables, greenEggs] }, "child")).toEqual({
// 			books: [greenEggs],
// 		});
// 	});

// 	test("no books with right age", () => {
// 		expect(selectAge({ books: [anneOfAvonlea, anneOfGreenGables, prideAndPrejudice] }, "child")).toEqual({
// 			books: [],
// 		});
// 	});

// 	test("all books with right age", () => {
// 		expect(selectAge({ books: [anneOfAvonlea, anneOfGreenGables] }, "teen")).toEqual({
// 			books: [anneOfAvonlea, anneOfGreenGables],
// 		});
// 	});
// });
