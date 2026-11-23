// structured on LAB 5 DOM helper

import { BookData, FetchLike } from "./api";

export function requireElement<T extends Element>(document: Document, selector: string): T {
    const findElement = document.querySelector(selector);
    if (findElement === null) {
        throw new Error("page doesn't have element matching: " + selector);
    }
    return findElement as T
}


