import { describe, expect, test } from "vitest";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { mkdtemp } from "node:fs/promises";
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { startService } from "../src/server/service";
import { rm } from "node:fs/promises";

//tests for the service

describe("serviceTests", () => {
    test("no JSON file meand it starts with an empty bookshelf", async () => {
        const directory = await mkdtemp(join(tmpdir(), "bookshelf-"));
        const path = join(directory, "bookshelf.json");

        try{
            const service = await startService(path);
            expect(service.bookshelf.viewBookshelf()).to.deep.equal([]);
        } finally {
            await rm(directory, {recursive: true, force: true})
            //rm removes directories so then I don't have a whole bunch of extra directories
        }
    })

     test("JSON file with bad book should give ERROR BECAUSE BOOK BAD", async () => {
        const directory = await mkdtemp(join(tmpdir(), "bookshelf-"));
        const path = join(directory, "bookshelf.json");

        try{
            const badBook = {
                title: "pickles",
                author: "purple pickle", 
                genre: "picture book", 
                year: 1999,
                rating: 400,
                ageCategory: "child",
                readStatus: "finished",
            };
            await writeFile(path, JSON.stringify([badBook]));
            await expect(startService(path)).rejects.toThrow();
        } finally {
            await rm(directory, {recursive: true, force: true})
            //rm removes directories so then I don't have a whole bunch of extra directories
        }
    })
})