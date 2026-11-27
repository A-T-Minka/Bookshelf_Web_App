import {
	addBook,
	averageGet,
	BookData,
	type FetchLike,
	genreCount,
	getBooks,
	isCategory,
	isGenre,
	isStatus,
	removeBook,
	selectAge,
	updateStatus,
} from "./api";
import { requireElement } from "./dom";

export class BookshelfPage {
	private readonly document: Document;
	private readonly fetchLike: FetchLike;

	public constructor(document: Document, fetchLike: FetchLike) {
		this.document = document;
		this.fetchLike = fetchLike;
	}

	public async start(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");
		requireElement<HTMLFormElement>(this.document, "#bookForm").addEventListener("submit", (event) => {
			event.preventDefault();
			void this.toAdd();
		});

		// for the countform!!!
		requireElement<HTMLFormElement>(this.document, "#countBooks").addEventListener("submit", (event) => {
			event.preventDefault();
			void this.toCount();
		});

		// for the ageFilter!!!
		requireElement<HTMLFormElement>(this.document, "#ageFilterForm").addEventListener("submit", (event) => {
			event.preventDefault();
			void this.toFilterAge();
		});

		requireElement<HTMLFormElement>(this.document, "#removeBook").addEventListener("submit", (event) => {
			event.preventDefault();
			void this.toRemove();
		});

		requireElement<HTMLFormElement>(this.document, "#updateStatusForm").addEventListener("submit", (event) => {
			event.preventDefault();
			void this.toUpdateStatus();
		});

		requireElement<HTMLButtonElement>(this.document, "#averageRatingButton").addEventListener("click", () => {
			void this.toAverage();
		});

		const response = await getBooks(this.fetchLike);

		// want to be able to tell what problem is
		if (response.ok === false) {
			message.textContent = "Error: " + response.error;
			return;
		}
		// will give me how many books I've loaded
		this.showTheBooks(response.value);
	}

	private showTheBooks(books: BookData[]): void {
		const container = requireElement<HTMLDivElement>(this.document, "#booksContainer");
		container.replaceChildren();
		for (const book of books) {
			const line = this.document.createElement("p");
			line.textContent =
				book.title +
				" written by " +
				book.author +
				" (" +
				book.year +
				"): " +
				book.genre +
				", " +
				" rating = " +
				book.rating +
				"/5,  " +
				book.ageCategory +
				", " +
				book.readStatus;
			container.appendChild(line);
		}
	}

	private async toAdd(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");
		const genre = requireElement<HTMLSelectElement>(this.document, "#bookGenre").value;
		const ageCategory = requireElement<HTMLSelectElement>(this.document, "#age").value;
		const readStatus = requireElement<HTMLSelectElement>(this.document, "#status").value;
		if (!isGenre(genre) || !isCategory(ageCategory) || !isStatus(readStatus)) {
			message.textContent = "Error: please choose a genre, age category, and status in order to proceed!";
			return;
		}
		const bookToAdd: BookData = {
			title: requireElement<HTMLInputElement>(this.document, "#title").value,
			author: requireElement<HTMLInputElement>(this.document, "#author").value,
			genre: genre,
			year: Number(requireElement<HTMLInputElement>(this.document, "#year").value),
			rating: Number(requireElement<HTMLInputElement>(this.document, "#rating").value),
			ageCategory: ageCategory,
			readStatus: readStatus,
		};
		const result = await addBook(this.fetchLike, bookToAdd);
		// KEEP checkign for errors!!
		if (result.ok === false) {
			message.textContent = "Error: " + result.error;
			return;
		}
		message.textContent = "Added: " + bookToAdd.title + "!";
		this.showTheBooks(result.value);
	}

	private async toCount(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");
		const genre = requireElement<HTMLSelectElement>(this.document, "#genreCountingForm").value;

		if (isGenre(genre) === false) {
			message.textContent = "Please pick a genre";
			return;
		}
		const genretoUse = genre;
		const result = await genreCount(this.fetchLike, genretoUse);

		if (result.ok === false) {
			message.textContent = "Error: " + result.error;
			return;
		}
		message.textContent = "You have " + result.value + " " + genre + " books!";
	}

	private async toFilterAge(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");
		const ageCategory = requireElement<HTMLSelectElement>(this.document, "#categorySelectingForm").value;

		if (isCategory(ageCategory) === false) {
			message.textContent = "Please pick a genre";
			return;
		}
		const categoryToUse = ageCategory;
		const result = await selectAge(this.fetchLike, categoryToUse);

		if (result.ok === false) {
			message.textContent = "Error: " + result.error;
			return;
		}
		message.textContent = "Showing books from category: " + categoryToUse + " !";
		this.showTheBooks(result.value);
	}

	private async toRemove(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");
		const title = requireElement<HTMLInputElement>(this.document, "#removeBookTitle").value;

		if (title.trim() === "") {
			message.textContent = "Please enter a title";
			return;
		}

		const result = await removeBook(this.fetchLike, title);

		if (result.ok === false) {
			message.textContent = "Error: " + result.error;
			return;
		}
		message.textContent = "Removed book: " + title + " !";
		this.showTheBooks(result.value);
	}

	private async toUpdateStatus(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");
		const title = requireElement<HTMLSelectElement>(this.document, "#statusTitle").value;
		const author = requireElement<HTMLSelectElement>(this.document, "#statusAuthor").value;
		const status = requireElement<HTMLSelectElement>(this.document, "#newStatusForm").value;

		if (title.trim() === "" || author.trim() === "") {
			message.textContent = "Please enter title and author";
			return;
		}

		if (isStatus(status) === false) {
			message.textContent = "Please select status";
			return;
		}

		const result = await updateStatus(this.fetchLike, title, author, status);

		if (result.ok === false) {
			message.textContent = "Error: " + result.error;
			return;
		}
		message.textContent = "Updated status for " + title + " !";
		this.showTheBooks(result.value);
	}

	private async toAverage(): Promise<void> {
		const message = requireElement<HTMLParagraphElement>(this.document, "#message");

		const result = await averageGet(this.fetchLike);

		if (result.ok === false) {
			message.textContent = "Error: " + result.error;
			return;
		}
		message.textContent = "The average rating of your shelf is: " + result.value + "/5!";
	}

	
}
