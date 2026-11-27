import { type FetchLike } from "./api";
import { BookshelfPage } from "./bookshelfPage";

// everything is basically structured on the format of the labs
export async function wire(document: Document, fetchLike: FetchLike): Promise<void> {
	const newPage = new BookshelfPage(document, fetchLike);
	await newPage.start();
}
