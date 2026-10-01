import { describe, expect, test } from "vitest";
import { Book, BookShelf, duplicateBooks, makeBook } from "../src/phase1";

const greenEggs: Book = {
	title: "Green Eggs and Ham",
	author: "Doctor Seuss",
	genre: "picture book",
	year: 1960,
	rating: 3,
	ageCategory: "child",
	readStatus: "not started",
};

const prideAndPrejudice: Book = {
	title: "Pride and Prejudice",
	author: "Jane Austen",
	genre: "romance",
	year: 1813,
	rating: 4,
	ageCategory: "adult",
	readStatus: "not started",
};

const anneOfAvonlea: Book = {
	title: "Anne of Avonlea",
	author: "Lucy Maud Montgomery",
	genre: "novel",
	year: 1909,
	rating: 4,
	ageCategory: "teen",
	readStatus: "not started",
};

describe("makeBook", () => {
	test("make a valid book", () => {
		expect(makeBook("Green Eggs and Ham", "Doctor Seuss", "picture book", 1960, 3, "child", "not started")).toEqual({
			title: "Green Eggs and Ham",
			author: "Doctor Seuss",
			genre: "picture book",
			year: 1960,
			rating: 3,
			ageCategory: "child",
			readStatus: "not started",
		});
	});

	test("invalid book", () => {
		expect(() =>
			makeBook("Green Eggs and Ham", "Doctor Seuss", "picture book", 1960, 400, "child", "not started"),
		).toThrow();
	});
});

describe("duplicateBooks", () => {
	test("check valid lists", () => {
		expect(duplicateBooks([greenEggs, anneOfAvonlea])).toEqual(false);
	});

	test("invalid lists", () => {
		expect(() => duplicateBooks([anneOfAvonlea, anneOfAvonlea])).toEqual(true);
	});
});
