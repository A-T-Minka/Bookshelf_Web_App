import { describe, expect, test } from "vitest";
import { makeBook } from "../src/phase1";

describe("makeBook", () => {

    test("make a valid book", () => {
        expect (makeBook (
            "Green Eggs and Ham",
             "Doctor Seuss",
             "picture book",
             1960,
             3,
             "child",
             "not started",
            )
).toEqual ({ title: "Green Eggs and Ham",
             author: "Doctor Seuss",
             genre: "picture book",
             year: 1960,
             rating: 3,
             ageCategory: "child",
             readStatus: "not started",
            });
    });

    test("invalid book", () => {
        expect (() => makeBook(
            "Green Eggs and Ham",
             "Doctor Seuss",
             "picture book",
             1960,
             400,
             "child",
             "not started",
            )
).toThrow ();
    });
});