import assert from "node:assert";
import { Book, Genre } from "../phase2_Book";
import { Bookshelf } from "../phase2_Bookshelf";
import { HttpRequest, HttpResponse } from "./framework/router";
import { readJsonFile, writeJsonFile } from "./persistence";
